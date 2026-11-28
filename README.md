# SA Wine Explorer — Checkers & Woolworths Value Finder

A static React + Vite web application and automated Playwright scraper that maps **South African wine prices vs. combined Vivino & Platter's scores** across **Checkers** (LiquorShop, Sixty60 & Odd Bins) and **Woolworths** (WCellar, Signature & House Wines).

## Features
- **Price vs. Quality Scatter Plot:** Spot high *Bang-for-Buck* gems above the expected SA retail price-quality curve.
- **Unified Catalog:** Bottled (750ml), Boxed (2L–5L with 750ml normalization toggle), and De-alcoholised (`<0.5%` ABV) wines.
- **Smart Promo Math:** Toggle single-bottle Xtra Savings vs. 2+ Multi-Buy deals (e.g., *Buy Any 2 Save 25%* or *3 for R200*).
- **Zero-Cost Hosting:** Deploys automatically to **GitHub Pages** via GitHub Actions.

---

## Local Development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages in 3 Minutes

1. Create a new **Public** repository on GitHub (e.g., `sa-wine-explorer`).
2. Inside this unzipped folder, push the files to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SA Wine Explorer"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sa-wine-explorer.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**, and under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and click **Run workflow** (or push any commit) to publish your live link at `https://YOUR_USERNAME.github.io/sa-wine-explorer/`.

## Running the Live Scraper Locally (South Africa)

To pull fresh Checkers & Woolworths prices from your local SA connection:

```bash
pip install -r scraper/requirements.txt
playwright install chromium
python scraper/scrape_wines.py
git add public/wines.json scraper/scores_cache.json
git commit -m "chore: refresh Checkers & Woolworths wine prices"
git push
```
