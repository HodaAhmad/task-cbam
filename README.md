# CBAM Estimator

A Next.js application for estimating CBAM prices based on EU ETS market data.

## CBAM Price Widget

A sidebar widget that displays quarterly CBAM certificate prices for Q1–Q4 2026, fetched dynamically from the Oil Price API.

### Technical Approach

The widget fetches raw EU ETS spot prices (`EU_CARBON_EUR`) and calculates quarterly CBAM certificate prices using the following logic:

1. **Daily closing price** — defined as the last available spot price entry of each trading day
2. **Weekly averages** — calculated from the daily closing prices of each week
3. **Quarter boundary splitting** — weeks spanning two quarters are split at the boundary, so each partial week contributes only to its respective quarter
4. **Quarterly averages** — calculated from the weekly averages per quarter

Each quarter is displayed as one of three states:
- **Determined** — past quarter, price will not change
- **Live Forecast** — current quarter, based on all available data up to yesterday
- **Not Available Yet** — future quarter, no data yet

### API Endpoint Choice

The `/v1/prices/historical` endpoint with `interval=raw` and `by_code=EU_CARBON_EUR` was used. This is the only endpoint that supports a `start_date` parameter, allowing us to retrieve data from January 1, 2026 onward with full raw data (individual spot price points, not pre-aggregated values).

### Pagination & Rate Limits

The endpoint returns a maximum of 100 entries per page. The full dataset from Jan 1 2026 to today requires approximately 4 pages (~376 raw entries). All pages are fetched sequentially on page load. This is the minimum number of requests needed to retrieve the complete dataset and stays well within API rate limits.

### Assumptions

- The closing price of a trading day is defined as the last available price entry for that day
- Weekends are excluded as non-trading days
- The widget covers Q1–Q4 2026 only, as specified in the task

### How to Run

1. Clone the repository
2. Install dependencies:
```bash
   npm install
```
3. Create a `.env` file in the root with your API key:
4. Start the development server:
```bash
   npm dev
```
5. Open [http://localhost:3000](http://localhost:3000)
