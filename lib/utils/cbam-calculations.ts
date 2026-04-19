// calculates quarterly CBAM certificate prices from raw daily ETS prices
// weekly averages are calculated first with weeks split at quarter boundaries so each partial week contributes only to its own quarter

import type { PriceEntry } from "@/lib/api/ets-prices";

function getQuarter(date: Date): number {
  return Math.floor(date.getMonth() / 3) + 1;
}

// ISO week key used to group days into weeks
function getISOWeek(date: Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  const weekNum =
    1 +
    Math.round(
      ((d.getTime() - week1.getTime()) / 86400000 -
        3 +
        ((week1.getDay() + 6) % 7)) /
        7,
    );
  return `${d.getFullYear()}-${weekNum}`;
}

function average(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function calcQuarterlyPrices(
  entries: PriceEntry[],
): Record<number, number | null> {
  const weekQuarterMap = new Map<string, number[]>();

  for (const { date, price } of entries) {
    const d = new Date(date);
    // Composite key splits boundary weeks per quarter
    const key = `${getISOWeek(d)}-${getQuarter(d)}`;
    if (!weekQuarterMap.has(key)) weekQuarterMap.set(key, []);
    weekQuarterMap.get(key)!.push(price);
  }

  const quarterWeekAvgs: Record<number, number[]> = {
    1: [],
    2: [],
    3: [],
    4: [],
  };

  for (const [key, prices] of weekQuarterMap.entries()) {
    const q = parseInt(key.split("-").at(-1)!);
    quarterWeekAvgs[q].push(average(prices));
  }

  // Returns null for quarters with no data or future quarters
  const result: Record<number, number | null> = {};
  for (let q = 1; q <= 4; q++) {
    const avgs = quarterWeekAvgs[q];
    result[q] = avgs.length > 0 ? average(avgs) : null;
  }

  return result;
}
