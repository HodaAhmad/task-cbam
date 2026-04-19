// fetches raw EU ETS daily price data from the Oil Price API using /historical endpoint with raw intervals
//from jan 1 2026 to today

const API_KEY = process.env.NEXT_PUBLIC_OIL_PRICE_API_KEY!;

export type PriceEntry = {
  date: string; // ISO date format "2026-01-15"
  price: number;
};

type ApiPriceItem = {
  price: number;
  created_at: string;
  type: string;
};

export async function fetchEtsRawData(): Promise<PriceEntry[]> {
  const allPrices: ApiPriceItem[] = [];
  let page = 1;

  //paginate through results until we have the full data
  while (true) {
    const res = await fetch(
      `https://api.oilpriceapi.com/v1/prices/historical?by_code=EU_CARBON_EUR&interval=raw&per_page=100&page=${page}&start_date=2026-01-01`,
      {
        headers: {
          Authorization: `Token ${API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);

    const json = await res.json();
    const prices: ApiPriceItem[] = json.data?.prices ?? [];
    allPrices.push(...prices);

    if (prices.length < 100) break;
    page++;
  }

  //closing price = last available price entry of each trading day and excl weekends

  const dayMap = new Map<string, number>();

  for (const item of allPrices) {
    const date = item.created_at.split("T")[0];
    const day = new Date(date).getDay();
    const isWeekday = day !== 0 && day !== 6;
    if (isWeekday) dayMap.set(date, item.price);
  }

  return Array.from(dayMap.entries())
    .map(([date, price]) => ({ date, price }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
