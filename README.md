# SA Wine Explorer — Checkers & Woolworths Value Finder (v2)

A static React + Vite web application and automated Playwright scraper that maps **South African wine prices vs. combined Vivino & Platter's scores** across **Checkers** (LiquorShop, Sixty60 & Odd Bins) and **Woolworths** (WCellar, Signature & House Wines).

## What's Included in v2
- **Dynamic OLS Average Trendline:** Logarithmic regression fitted directly through the active scatter plot cohort (`50.0` Bang-for-Buck = market average at that price; `>50` outperforms, `<50` underperforms).
- **Cache-Busted Live Data Loader:** Automatically fetches fresh `wines.json` without browser caching issues.
- **Stealth Mac + Cloud Scraper (`scraper/scrape_wines.py`):** Launches visible Chromium locally on macOS in South Africa to bypass US cloud geo-blocks, and supports `PROXY_URL` secrets for 100% cloud runs.
- **Verified Two-Job GitHub Pages Workflow (`.github/workflows/sync-and-deploy.yml`):** Runs cleanly on `ubuntu-24.04` without `package-lock.json` or artifact race-condition errors.

---

## Refreshing Live Prices From Your Mac (South Africa — $0 Free)

Because Checkers and Woolworths block US cloud data-center IPs, running the scraper from your Mac in South Africa pulls live prices directly:

### One-Time Mac Setup
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r scraper/requirements.txt
playwright install chromium
```

### Anytime You Want Fresh Prices
```bash
git pull
source .venv/bin/activate
python scraper/scrape_wines.py
git add public/wines.json scraper/scores_cache.json
git commit -m "chore: refresh Checkers & Woolworths wine prices"
git push
```

## Optional: 100% Hands-Off Cloud Scraping
Add a South African residential proxy URL (`http://USER:PASS@HOST:PORT`) in your GitHub repository under **Settings → Secrets and variables → Actions** named **`PROXY_URL`**. The Monday & Thursday 06:00 SAST schedule will then scrape through a South African IP automatically.
