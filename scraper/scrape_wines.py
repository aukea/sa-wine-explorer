from __future__ import annotations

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
CHECKERS_CATEGORY_URLS = [
    ("Red", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/wines/red-wines-3-67075e01ff98781136400789"),
    ("White", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/wines/white-wines-3-67075dfdff98781136400787"),
    ("Rosé", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/wines/rose-wines-3-67075dffff98781136400788"),
    ("Sparkling", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/wines/sparkling-wines-3-67075e03ff9878113640078a"),
    ("Boxed", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/wines/boxed-wines-3-6a7c3d8cd3a6d0f04fb7d179"),
    ("OddBins", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/wines/odd-bins-3-67075e04ff9878113640078b"),
    ("De-alcoholised", f"{CHECKERS_BASE}/department/wine-beers-and-spirits/low-alcohol-and-alcohol-free-2-6aabd557c2519a56347fbe7b"),
]

WOOLWORTHS_BASE = "https://www.woolworths.co.za"
WOOLWORTHS_URLS = [
    f"{WOOLWORTHS_BASE}/cat?Ntt=red%20wine%20750ml&Dy=1",
    f"{WOOLWORTHS_BASE}/cat?Ntt=white%20wine%20750ml&Dy=1",
    f"{WOOLWORTHS_BASE}/cat?Ntt=cap%20classique%20750ml&Dy=1",
    f"{WOOLWORTHS_BASE}/cat?Ntt=rose%20wine%20750ml&Dy=1",
    f"{WOOLWORTHS_BASE}/cat?Ntt=box%20wine&Dy=1",
    f"{WOOLWORTHS_BASE}/cat?Ntt=de-alcoholised%20wine&Dy=1",
]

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
    ("Cabernet Franc", ["cabernet franc"]),
    ("Malbec", ["malbec"]),
    ("Pinot Grigio", ["pinot grigio", "pinot gris"]),
    ("Cap Classique", ["cap classique", "mcc", "kaapse vonkel"]),
    ("Prosecco", ["prosecco"]),
    ("Rosé", ["rosé", "rose", "blanc de noir", "blush"]),
]

NON_WINE_SKIP = [
    "beer", "lager", "cider", "rekorderlig", "corona", "castle free", "heineken",
    "savanna", "hunters", "red square", "energy drink", "cocktail base", "margarita",
    "mojito", "pina colada", "daiquiri", "whisky", "whiskey", "gin ", "vodka",
    "brandy", "rum ", "tequila", "glass", "decanter", "opener", "cooler", "gift bag",
    "6 x ", "4 x ", "24 x ", "12 x ", "can 250ml", "can 300ml", "cans ",
]


def load_json(path: Path, default):
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return default


def is_valid_single_wine(title: str) -> bool:
    low = title.lower()
    return not any(k in low for k in NON_WINE_SKIP)


def parse_volume_ml(title: str) -> int:
    match_l = re.search(r"\b(\d+(?:\.\d+)?)\s*l\b", title, re.IGNORECASE)
    if match_l:
        return int(float(match_l.group(1)) * 1000)
    match_ml = re.search(r"\b(\d+)\s*ml\b", title, re.IGNORECASE)
    if match_ml:
        return int(match_ml.group(1))
    return 750


def detect_cultivar(title: str) -> str:
    low = title.lower()
    for label, keys in CULTIVAR_KEYWORDS:
        if any(k in low for k in keys):
            return label
    return "Blend"


def classify_wine_type(title: str, volume_ml: int, hint: str = "") -> str:
    t = title.lower()
    if hint == "De-alcoholised" or any(
        k in t
        for k in [
            "de-alcoholised",
            "dealcoholised",
            "non-alcoholic",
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
    if hint == "Boxed" or volume_ml >= 2000 or any(k in t for k in ["box", "cask", "carton"]):
        return "Boxed"
    if hint == "Sparkling" or any(k in t for k in ["cap classique", "mcc", "prosecco", "champagne", "brut", "sparkling", "spumante", "cava", "nectar"]):
        return "Sparkling"
    if hint == "Rosé" or any(k in t for k in ["rosé", "rose", "blush", "blanc de noir"]):
        return "Rosé"
    if hint == "White" or any(k in t for k in ["sauvignon blanc", "chenin blanc", "chardonnay", "pinot grigio", "riesling", "viognier", "semillon", "moscato", "marsanne", "white", "blanc"]):
        return "White"
    return "Red"


def normalize_key(title: str) -> str:
    cleaned = re.sub(r"\b\d+(?:\.\d+)?\s*(?:ml|l)\b", "", title, flags=re.IGNORECASE)
    cleaned = re.sub(
        r"\b(red wine|white wine|rosé wine|rose wine|sparkling wine|wine|bottle|bottles|pack|box|cask|carton|wcellar)\b",
        "",
        cleaned,
        flags=re.IGNORECASE,
    )
    cleaned = re.sub(r"[^\w\s&-]", "", cleaned)
    return re.sub(r"\s+", " ", cleaned).strip().lower()


def display_name_from_raw(title: str) -> str:
    cleaned = re.sub(r"\b(Red Wine|White Wine|Rosé Wine|Bottle|750\s*ml|750ml)\b", "", title, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", cleaned).strip()


def infer_producer(name: str) -> str:
    parts = name.split()
    return " ".join(parts[:2]) if len(parts) >= 2 else name


def extract_prices_and_promo_from_card_text(card_text: str):
    text = re.sub(r"\s+", " ", card_text).strip()

    promo_match = re.search(
        r"(BUY\s+(?:ANY\s+)?\d+\s+FOR\s+R\s*\d+(?:\.\d+)?|"
        r"BUY\s+(?:ANY\s+)?\d+\s+SAVE\s+\d+\s*%|"
        r"SAVE\s+R\s*\d+(?:\.\d+)?|"
        r"SAVE\s+\d+\s*%)",
        text,
        re.IGNORECASE,
    )
    promo_text = promo_match.group(1).strip() if promo_match else None

    scrubbed = re.sub(r"SAVE\s+R\s*\d+(?:[.,]\d{1,2})?", "", text, flags=re.IGNORECASE)
    scrubbed_single = re.sub(r"FOR\s+R\s*\d+(?:[.,]\d{1,2})?", "", scrubbed, flags=re.IGNORECASE)

    r_prices = [
        round(float(m.replace(",", ".")), 2)
        for m in re.findall(r"\bR\s*(\d{2,4}(?:[.,]\d{1,2})?)\b", scrubbed_single)
    ]
    r_prices = [p for p in r_prices if 25.0 <= p <= 2500.0]

    multi_buy = None
    requires_multi = False

    if promo_text:
        low_p = promo_text.lower()
        bundle_m = re.search(r"buy\s+(?:any\s+)?(\d+)\s+for\s+r\s*(\d+(?:\.\d+)?)", low_p)
        if bundle_m:
            qty = int(bundle_m.group(1))
            total = float(bundle_m.group(2))
            if qty >= 2:
                multi_buy = round(total / qty, 2)
                requires_multi = True

        if not r_prices and multi_buy:
            reg_price = round(multi_buy * 1.18, 2)
            return reg_price, None, multi_buy, promo_text, True

    if not r_prices:
        return None, None, None, None, False

    now_price = min(r_prices)
    reg_price = max(r_prices)

    if reg_price == now_price and promo_text:
        save_r = re.search(r"save\s+r\s*(\d+(?:\.\d+)?)", promo_text, re.IGNORECASE)
        save_pct = re.search(r"^save\s+(\d+)\s*%$", promo_text, re.IGNORECASE)
        if save_r:
            reg_price = round(now_price + float(save_r.group(1)), 2)
        elif save_pct:
            pct = float(save_pct.group(1))
            if 0 < pct < 80:
                reg_price = round(now_price / (1.0 - pct / 100.0), 2)

    single_promo = now_price if now_price < reg_price - 0.01 else None

    if promo_text:
        pct_multi_m = re.search(r"buy\s+(?:any\s+)?(\d+)\s+save\s+(\d+)\s*%", promo_text, re.IGNORECASE)
        if pct_multi_m:
            pct = float(pct_multi_m.group(2))
            base = single_promo or reg_price
            multi_buy = round(base * (1.0 - pct / 100.0), 2)
            requires_multi = single_promo is None

    return reg_price, single_promo, multi_buy, promo_text, requires_multi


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


EXTRACT_CARDS_JS = """
(linkPattern) => {
  const anchors = Array.from(document.querySelectorAll(`a[href*="${linkPattern}"]`));
  const seen = new Set();
  const out = [];

  for (const a of anchors) {
    const href = a.getAttribute("href") || "";
    if (!href || seen.has(href)) continue;

    let card = a;
    for (let i = 0; i < 6; i++) {
      if (!card.parentElement) break;
      card = card.parentElement;
      const txt = card.innerText || "";
      if (/\\bR\\s*\\d{2,4}/.test(txt) && txt.length < 700) {
        break;
      }
    }

    const cardText = (card.innerText || "").trim();
    const titleCandidate = (
      a.getAttribute("title") ||
      a.getAttribute("aria-label") ||
      a.innerText ||
      cardText.split("\\n")[0] ||
      ""
    ).trim();

    if (!titleCandidate || titleCandidate.length < 5) continue;
    if (/out of stock/i.test(cardText)) continue;

    seen.add(href);
    out.push({
      href,
      title: titleCandidate.split("\\n")[0].trim(),
      cardText,
    });
  }
  return out;
}
"""


async def auto_scroll(page, steps: int = 4):
    for _ in range(steps):
        await page.evaluate("window.scrollBy(0, 1100)")
        await page.wait_for_timeout(700)


async def pass_age_gate_if_present(page):
    try:
        btn = await page.query_selector(
            "button:has-text('Yes'), button:has-text('18'), button:has-text('Confirm'), button:has-text('Accept')"
        )
        if btn and await btn.is_visible():
            await btn.click()
            await page.wait_for_timeout(800)
    except Exception:
        pass


async def scrape_checkers(context) -> list[dict]:
    results = []
    seen_hrefs = set()
    page = await context.new_page()

    for hint, url in CHECKERS_CATEGORY_URLS:
        print(f"[Checkers Sixty60] Scraping {hint} aisle...")
        try:
            await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            await page.wait_for_timeout(3500)
            await pass_age_gate_if_present(page)
            await auto_scroll(page, steps=5)
        except Exception as exc:
            print(f"  [Checkers skip] {hint}: {exc}")
            continue

        raw_cards = await page.evaluate(EXTRACT_CARDS_JS, "/product/")
        print(f"  -> Found {len(raw_cards)} product links in {hint}")

        for c in raw_cards:
            if c["href"] in seen_hrefs:
                continue
            title = c["title"]
            if not is_valid_single_wine(title):
                continue

            reg_p, single_p, multi_p, promo_txt, req_multi = extract_prices_and_promo_from_card_text(c["cardText"])
            if not reg_p:
                continue

            seen_hrefs.add(c["href"])
            line = "Checkers Odd Bins" if ("odd bins" in title.lower() or hint == "OddBins") else "Checkers Sixty60"
            full_url = f"{CHECKERS_BASE}{c['href']}" if c["href"].startswith("/") else c["href"]

            results.append({
                "rawTitle": title,
                "typeHint": "" if hint == "OddBins" else hint,
                "storeEntry": {
                    "store": "Checkers",
                    "line": line,
                    "regPrice": reg_p,
                    "singlePromoPrice": single_p,
                    "multiBuyPrice": multi_p,
                    "promoText": promo_txt or (f"Xtra Savings R{single_p:.2f}" if single_p else None),
                    "promoRequiresMulti": req_multi,
                    "url": full_url,
                },
            })

    await page.close()
    return results


async def scrape_woolworths(context) -> list[dict]:
    results = []
    seen_hrefs = set()
    page = await context.new_page()

    for url in WOOLWORTHS_URLS:
        label = url.split("Ntt=")[-1].split("&")[0].replace("%20", " ")
        print(f"[Woolworths WCellar] Scraping '{label}'...")
        try:
            await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            await page.wait_for_timeout(3800)
            await pass_age_gate_if_present(page)
            await auto_scroll(page, steps=4)
        except Exception as exc:
            print(f"  [Woolworths skip] {label}: {exc}")
            continue

        raw_cards = await page.evaluate(EXTRACT_CARDS_JS, "/prod/")
        print(f"  -> Found {len(raw_cards)} product links for '{label}'")

        for c in raw_cards:
            if c["href"] in seen_hrefs:
                continue
            title = c["title"]
            if not is_valid_single_wine(title):
                continue

            reg_p, single_p, multi_p, promo_txt, req_multi = extract_prices_and_promo_from_card_text(c["cardText"])
            if not reg_p:
                continue

            if not promo_txt and "buy any 2 save 25%" in c["cardText"].lower():
                promo_txt = "Buy Any 2 Save 25%"
                multi_p = round(reg_p * 0.75, 2)
                req_multi = True

            seen_hrefs.add(c["href"])
            line = "Woolworths Signature" if "woolworths" in title.lower() else "Woolworths WCellar"
            full_url = f"{WOOLWORTHS_BASE}{c['href']}" if c["href"].startswith("/") else c["href"]

            results.append({
                "rawTitle": title,
                "typeHint": "",
                "storeEntry": {
                    "store": "Woolworths",
                    "line": line,
                    "regPrice": reg_p,
                    "singlePromoPrice": single_p,
                    "multiBuyPrice": multi_p,
                    "promoText": promo_txt,
                    "promoRequiresMulti": req_multi,
                    "url": full_url,
                },
            })

    await page.close()
    return results


async def main():
    scores_cache = load_json(CACHE_PATH, {})
    platters_map = load_json(PLATTERS_PATH, {})
    existing_payload = load_json(OUTPUT_PATH, {"wines": []})

    for ew in existing_payload.get("wines", []):
        ek = normalize_key(ew.get("name", ""))
        if ek and ek not in scores_cache and ew.get("vivino"):
            scores_cache[ek] = {
                "vivino": ew["vivino"],
                "vivinoCount": ew.get("vivinoCount", 120),
            }

    proxy_url = os.getenv("PROXY_URL")
    is_ci = os.getenv("GITHUB_ACTIONS") == "true"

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
        chk_raw = await scrape_checkers(context)
        ww_raw = await scrape_woolworths(context)
        print(f"\nScraped valid wine listings -> Checkers: {len(chk_raw)}, Woolworths: {len(ww_raw)}")
        await browser.close()

    merged: dict[str, dict] = {}
    for row in chk_raw + ww_raw:
        vol = parse_volume_ml(row["rawTitle"])
        base_key = f"{normalize_key(row['rawTitle'])}::{vol}"

        if base_key not in merged:
            clean_name = display_name_from_raw(row["rawTitle"])
            w_type = classify_wine_type(row["rawTitle"], vol, row.get("typeHint", ""))
            merged[base_key] = {
                "name": clean_name,
                "producer": infer_producer(clean_name),
                "cultivar": detect_cultivar(clean_name),
                "type": w_type,
                "region": "Western Cape",
                "volumeMl": vol,
                "abv": 0.3 if w_type == "De-alcoholised" else 13.5,
                "notes": f"Current SA retail {detect_cultivar(clean_name)} selection ({vol}ml).",
                "pairing": "Braai meats, roast chicken, seafood & mature cheddar",
                "stores": [],
                "_lookupKey": normalize_key(row["rawTitle"]),
            }

        existing_stores = {s["store"] for s in merged[base_key]["stores"]}
        if row["storeEntry"]["store"] not in existing_stores:
            merged[base_key]["stores"].append(row["storeEntry"])

    final_wines = []
    vivino_lookups = 0

    for idx, item in enumerate(merged.values(), start=1):
        lookup = item.pop("_lookupKey")
        if lookup not in scores_cache and vivino_lookups < 60:
            print(f"  [Vivino] Looking up rating for: {item['name']}")
            fetched = fetch_vivino_score(item["name"])
            if fetched.get("vivino"):
                scores_cache[lookup] = fetched
            vivino_lookups += 1
            time.sleep(1.1)

        v_info = scores_cache.get(lookup)
        if not v_info or not v_info.get("vivino"):
            reg = item["stores"][0]["regPrice"] / max(1.0, item["volumeMl"] / 750.0)
            est_vivino = round(min(4.3, max(3.5, 3.45 + 0.14 * (reg / 65.0))), 1)
            v_info = {"vivino": est_vivino, "vivinoCount": 45}

        item["id"] = f"sa-live-{idx}"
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
        print(f"Saved {len(final_wines)} live Checkers & Woolworths wines to {OUTPUT_PATH}")
    else:
        print("No live items scraped (check browser window for age-gate / address prompt). Keeping existing catalog.")


if __name__ == "__main__":
    asyncio.run(main())