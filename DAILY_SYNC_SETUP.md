# Setting Up Live Daily Flight Prices with SerpApi (€0 Per Visitor)

ÉireFare reads its daily prices from a single static JSON file (`/data/daily-deals.json`). Visitors never trigger live API calls—meaning unlimited traffic to your personal domain costs **€0 in API usage**.

To populate that file automatically with real Google Flights fares using **SerpApi** (while staying inside SerpApi's free tier of 250 searches/month):

## How the Smart Rotation Works
- Each daily run is **hard-capped at 8 API calls** (`8 calls/day × 30 days = 240 calls/month`).
- Before fetching, the script reads the existing `public/data/daily-deals.json` and selects only the **8 routes with missing live fares, expiring travel dates, or the oldest `lastUpdated` timestamps**.
- Newly fetched Google Flights fares and exact outbound/return ISO dates are merged back into `public/data/daily-deals.json`, while previously saved live fares for all other routes remain intact.

## 1. Get a Free SerpApi Key
1. Create a free account at [serpapi.com](https://serpapi.com/) (includes **250 free searches/month**).
2. Copy your private **API Key** from your SerpApi dashboard.

## 2. Add `SERPAPI_API_KEY` to Your GitHub Repository
In your GitHub repository, go to **Settings → Secrets and variables → Actions**:
- Add a **Repository Secret**:
  - `SERPAPI_API_KEY` = your SerpApi private API key
- Optional **Repository Variable**:
  - `SERPAPI_CABINS` = `economy` (default — rotates all 27 routes across Dublin, Cork, and Shannon every ~3–4 days; set to `economy,business` or `all` if you want additional cabins included in the 8-route daily rotation)

## 3. Run or Schedule the Daily Refresh
- The included workflow (`.github/workflows/daily-flight-refresh.yml`) runs automatically every morning at **06:00 UTC** (`0 6 * * *`), updates `public/data/daily-deals.json`, and commits it back to your repo.
- You can also trigger an immediate refresh under **Actions → Daily Irish Flight Fare Refresh → Run workflow** (running it 4 times on day one fills all 27 economy routes immediately using 32 searches), or run locally with:
  ```bash
  npm run fetch-deals
  ```
- Host the repository on **Cloudflare Pages**, **Netlify**, **Vercel**, or **GitHub Pages** (`npm run build`, output directory `dist`) for automatic free redeploys whenever the daily snapshot updates.
