import asyncio
import json
import os
import re
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote_plus

import requests
from bs4 import BeautifulSoup
from playwright.async_api import async_playwright

BASE_DIR = Path(__file__).resolve().parent
CACHE_PATH = BASE_DIR / "scores_cache.json"
PLATTERS_PATH = BASE_DIR / "platters_overrides.json"
OUTPUT_PATH = BASE_DIR.parent / "public" / "wines.json"

CHECKERS_BASE = "https://www.checkers.co.za"
CHECKERS_SEARCH = (
    f"{CHECKERS_BASE}/search?"
    "q=wine%3AsearchRelevance%3AbrowseAllStoresFacetOff%3AbrowseAllStoresFacetOff&page={page}"
)

WOOLWORTHS_BASE = "https://www.woolworths.co.za"
WOOLWORTHS_SEARCH = f"{WOOLWORTHS_BASE}/cat?Ntt=wine&Dy=1&No={{offset}}"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-ZA,en;q=0.9",
}

CULTIVAR_KEYWORDS = [
    ("Sauvignon Blanc", ["sauvignon blanc"]),
    ("Chenin Blanc", ["chenin blanc", "steen"]),
    ("Chardonnay", ["chardonnay"]),
    ("Cabernet Sauvignon", ["cabernet sauvignon"]),
    ("Pinotage", ["pinotage"]),
    ("Shiraz / Syrah", ["shiraz", "syrah"]),
    ("Merlot", ["merlot"]),
    ("Pinot Noir", ["pinot noir"]),
    ("Pinot Grigio", ["pinot grigio", "pinot gris"]),
    ("Cap Classique", ["cap classique", "mcc"]),
    ("Prosecco", ["prosecco"]),
    ("Rosé", ["rosé", "rose", "blanc de noir", "blush"]),
]


def load_json(path: Path, default):
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return default


def parse_volume_ml(title: str) -> int:
    match_l = re.search(r"(\d+(?:\.\d+)?)\s*l\b", title, re.IGNORECASE)
    if match_l:
        return int(float(match_l.group(1)) * 1000)
    match_ml = re.search(r"(\d+)\s*ml\b", title, re.IGNORECASE)
    if match_ml:
        return int(match_ml.group(1))
    return 750


def detect_cultivar(title: str) -> str:
    low = title.lower()
    for label, keys in CULTIVAR_KEYWORDS:
        if any(k in low for k in keys):
            return label
    return "Blend"


def classify_wine_type(title: str, volume_ml: int) -> str:
    t = title.lower()
    if any(
        k in t
        for k in [
            "de-alcoholised",
            "dealcoholised",
            "alcohol free",
            "alcohol-free",
            "0.0%",
            "almost zero",
            "lautus",
            "natura",
            "zero alcohol",
        ]
    ):
        return "De-alcoholised"
    if volume_ml >= 1000 and any(k in t for k in ["box", "cask", "bag", "3l", "5l", "2l", "1l", "3 l", "5 l"]):
        return "Boxed"
    if volume_ml >= 2000:
        return "Boxed"
    if any(k in t for k in ["cap classique", "mcc", "prosecco", "champagne", "brut", "sparkling", "spumante", "nectar"]):
        return "Sparkling"
    if any(k in t for k in ["rosé", "rose", "blush", "blanc de noir"]):
        return "Rosé"
    if any(k in t for k in ["sauvignon blanc", "chenin blanc", "chardonnay", "pinot grigio", "riesling", "viognier", "semillon", "moscato", "white", "blanc"]):
        return "White"
    return "Red"


def normalize_key(title: str) -> str:
    cleaned = re.sub(r"\b\d+(?:\.\d+)?\s*(?:ml|l)\b", "", title, flags=re.IGNORECASE)
    cleaned = re.sub(r"\b(wine|bottle|pack|box|cask|wcellar)\b", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"[^\w\s&-]", "", cleaned)
    return re.sub(r"\s+", " ", cleaned).strip().lower()


def display_name_from_raw(title: str) -> str:
    cleaned = re.sub(r"\b750\s*ml\b", "", title, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", cleaned).strip()


def infer_producer(name: str) -> str:
    parts = name.split()
    return " ".join(parts[:2]) if len(parts) >= 2 else name


def parse_price(text: str) -> float | None:
    if not text:
        return None
    m = re.search(r"\d+(?:[.,]\d{1,2})?", text.replace(" ", ""))
    if not m:
        return None
    return round(float(m.group(0).replace(",", ".")), 2)


def parse_promo_structure(reg_price: float, now_price: float, promo_text: str):
    single_promo = round(now_price, 2) if now_price < reg_price else None
    multi_buy = None
    requires_multi = False

    if promo_text:
        low = promo_text.lower()
        pct_match = re.search(r"buy\s+(?:any\s+)?(\d+).*?save\s+(\d+)\s*%", low)
        bundle_match = re.search(r"(\d+)\s+for\s+r\s*(\d+(?:\.\d+)?)", low)

        if pct_match:
            pct = float(pct_match.group(2))
            base = single_promo or reg_price
            multi_buy = round(base * (1.0 - pct / 100.0), 2)
            requires_multi = single_promo is None
        elif bundle_match:
            qty = int(bundle_match.group(1))
            total = float(bundle_match.group(2))
            if qty >= 2:
                multi_buy = round(total / qty, 2)
                requires_multi = single_promo is None

    return single_promo, multi_buy, requires_multi


def fetch_vivino_score(wine_name: str) -> dict:
    url = f"https://www.vivino.com/search/wines?q={quote_plus(wine_name)}"
    try:
        resp = requests.get(url, headers=HEADERS, timeout=12)
        if resp.status_code == 200:
            soup = BeautifulSoup(resp.text, "html.parser")
            avg_el = soup.select_one(".average__number")
            cnt_el = soup.select_one(".average__stars .text-micro")
            if avg_el:
                rating = float(avg_el.get_text(strip=True).replace(",", "."))
                count = int(re.sub(r"[^\d]", "", cnt_el.get_text(strip=True))) if cnt_el else 65
                return {"vivino": round(rating, 1), "vivinoCount": max(count, 25)}
    except Exception as exc:
        print(f"  [Vivino warning] {wine_name}: {exc}")
    return {"vivino": None, "vivinoCount": 0}


async def scrape_checkers(context, max_pages: int = 6) -> list[dict]:
    results = []
    page = await context.new_page()
    await page.route("**/*.{png,jpg,jpeg,webp,gif,svg,woff,woff2}", lambda r: r.abort())

    for p_idx in range(max_pages):
        url = CHECKERS_SEARCH.format(page=p_idx)
        print(f"[Checkers] Scraping page {p_idx + 1}/{max_pages}...")
        try:
            await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            await page.wait_for_timeout(3000)
        except Exception as exc:
            print(f"  [Checkers skip] {exc}")
            break

        cards = await page.query_selector_all(".item-product, [data-product-code]")
        if not cards:
            break

        for card in cards:
            title_el = await card.query_selector(".item-product__name, h3 a")
            now_el = await card.query_selector(".special-price__price, .now")
            was_el = await card.query_selector(".before, .item-product__valid")
            promo_el = await card.query_selector(".item-product__message, .badge, .xtra-savings")
            link_el = await card.query_selector("a[href*='/p/']")

            if not title_el or not now_el:
                continue

            raw_title = (await title_el.inner_text()).strip()
            now_price = parse_price(await now_el.inner_text())
            was_price = parse_price(await was_el.inner_text()) if was_el else None
            promo_text = (await promo_el.inner_text()).strip() if promo_el else None
            href = await link_el.get_attribute("href") if link_el else ""

            if not now_price:
                continue

            reg_price = was_price if (was_price and was_price > now_price) else now_price
            single_promo, multi_buy, req_multi = parse_promo_structure(reg_price, now_price, promo_text or "")

            line = "Checkers Odd Bins" if "odd bins" in raw_title.lower() else "Checkers LiquorShop"
            full_url = f"{CHECKERS_BASE}{href}" if href.startswith("/") else (href or CHECKERS_BASE)

            results.append({
                "rawTitle": raw_title,
                "storeEntry": {
                    "store": "Checkers",
                    "line": line,
                    "regPrice": reg_price,
                    "singlePromoPrice": single_promo,
                    "multiBuyPrice": multi_buy,
                    "promoText": promo_text or (f"Xtra Savings R{single_promo:.2f}" if single_promo else None),
                    "promoRequiresMulti": req_multi,
                    "url": full_url,
                },
            })

    await page.close()
    return results


async def scrape_woolworths(context, max_pages: int = 6) -> list[dict]:
    results = []
    page = await context.new_page()
    await page.route("**/*.{png,jpg,jpeg,webp,gif,svg,woff,woff2}", lambda r: r.abort())

    for p_idx in range(max_pages):
        offset = p_idx * 24
        url = WOOLWORTHS_SEARCH.format(offset=offset)
        print(f"[Woolworths] Scraping page {p_idx + 1}/{max_pages}...")
        try:
            await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            await page.wait_for_timeout(3200)
        except Exception as exc:
            print(f"  [Woolworths skip] {exc}")
            break

        cards = await page.query_selector_all(".product-list__item, article[class*='product'], .product-card")
        if not cards:
            break

        for card in cards:
            title_el = await card.query_selector(".range--title, .product-card__name, h2, h3")
            price_el = await card.query_selector(".price, .product__price, [class*='price']")
            promo_el = await card.query_selector(".product__special, .badge, [class*='promo']")
            link_el = await card.query_selector("a[href*='/prod/']")

            if not title_el or not price_el:
                continue

            raw_title = (await title_el.inner_text()).strip()
            if any(skip in raw_title.lower() for skip in ["glass", "decanter", "opener", "cooler", "bag", "gift bag", "gin"]):
                continue

            price_raw = (await price_el.inner_text()).strip()
            all_nums = [float(x.replace(",", ".")) for x in re.findall(r"\d+(?:[.,]\d{1,2})?", price_raw.replace(" ", ""))]
            if not all_nums:
                continue

            reg_price = round(max(all_nums), 2)
            now_price = round(min(all_nums), 2)
            promo_text = (await promo_el.inner_text()).strip() if promo_el else None
            href = await link_el.get_attribute("href") if link_el else ""

            single_promo, multi_buy, req_multi = parse_promo_structure(reg_price, now_price, promo_text or "")
            line = "Woolworths Signature" if "woolworths" in raw_title.lower() else "Woolworths WCellar"
            full_url = f"{WOOLWORTHS_BASE}{href}" if href.startswith("/") else (href or WOOLWORTHS_BASE)

            results.append({
                "rawTitle": raw_title,
                "storeEntry": {
                    "store": "Woolworths",
                    "line": line,
                    "regPrice": reg_price,
                    "singlePromoPrice": single_promo,
                    "multiBuyPrice": multi_buy,
                    "promoText": promo_text,
                    "promoRequiresMulti": req_multi,
                    "url": full_url,
                },
            })

    await page.close()
    return results


async def main():
    scores_cache = load_json(CACHE_PATH, {})
    platters_map = load_json(PLATTERS_PATH, {})

    proxy_url = os.getenv("PROXY_URL")
    is_ci = os.getenv("GITHUB_ACTIONS") == "true"

    # Open a real visible browser locally on Mac so Cloudflare/Akamai let SA residential traffic straight through
    launch_kwargs = {
        "headless": is_ci,
        "args": ["--disable-blink-features=AutomationControlled"],
    }
    if proxy_url:
        launch_kwargs["proxy"] = {"server": proxy_url}

    async with async_playwright() as p:
        browser = await p.chromium.launch(**launch_kwargs)
        context = await browser.new_context(
            user_agent=HEADERS["User-Agent"],
            locale="en-ZA",
            timezone_id="Africa/Johannesburg",
            viewport={"width": 1366, "height": 850},
        )
        await context.add_init_script(
            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})"
        )
        chk_raw = await scrape_checkers(context, max_pages=6)
        ww_raw = await scrape_woolworths(context, max_pages=6)
        print(f"Scraped raw cards -> Checkers: {len(chk_raw)}, Woolworths: {len(ww_raw)}")
        await browser.close()

    merged: dict[str, dict] = {}
    for row in chk_raw + ww_raw:
        vol = parse_volume_ml(row["rawTitle"])
        base_key = f"{normalize_key(row['rawTitle'])}::{vol}"

        if base_key not in merged:
            clean_name = display_name_from_raw(row["rawTitle"])
            w_type = classify_wine_type(row["rawTitle"], vol)
            merged[base_key] = {
                "name": clean_name,
                "producer": infer_producer(clean_name),
                "cultivar": detect_cultivar(clean_name),
                "type": w_type,
                "region": "Western Cape",
                "volumeMl": vol,
                "abv": 0.3 if w_type == "De-alcoholised" else 13.5,
                "notes": f"Fresh {detect_cultivar(clean_name)} selection available at SA retail.",
                "pairing": "Braai meats, roast chicken, cheddar & borrel platters",
                "stores": [],
                "_lookupKey": normalize_key(row["rawTitle"]),
            }

        existing_stores = {s["store"] for s in merged[base_key]["stores"]}
        if row["storeEntry"]["store"] not in existing_stores:
            merged[base_key]["stores"].append(row["storeEntry"])

    final_wines = []
    for idx, item in enumerate(merged.values(), start=1):
        lookup = item.pop("_lookupKey")
        if lookup not in scores_cache:
            print(f"  [Vivino] Looking up rating for: {item['name']}")
            scores_cache[lookup] = fetch_vivino_score(item["name"])
            time.sleep(1.6)

        v_info = scores_cache[lookup]
        if not v_info.get("vivino"):
            continue

        item["id"] = f"sa-wine-{idx}"
        item["vivino"] = v_info["vivino"]
        item["vivinoCount"] = v_info.get("vivinoCount", 50)
        item["platters"] = platters_map.get(lookup)
        final_wines.append(item)

    CACHE_PATH.write_text(json.dumps(scores_cache, indent=2), encoding="utf-8")
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    if final_wines:
        payload = {
            "updatedAt": datetime.now(timezone.utc).isoformat(),
            "count": len(final_wines),
            "wines": final_wines,
        }
        OUTPUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
        print(f"Saved {len(final_wines)} unified Checkers & Woolworths wines to {OUTPUT_PATH}")
    else:
        print("No live items scraped (check retail firewall / proxy). Keeping existing catalog.")


if __name__ == "__main__":
    asyncio.run(main())
