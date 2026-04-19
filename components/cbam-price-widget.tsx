"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { fetchEtsRawData } from "@/lib/api/ets-prices";
import { calcQuarterlyPrices } from "@/lib/utils/cbam-calculations";

type QuarterStatus = "determined" | "live" | "unavailable";

function getQuarterStatus(quarter: number): QuarterStatus {
  const now = new Date();
  const currentQuarter = Math.floor(now.getMonth() / 3) + 1;

  if (quarter < currentQuarter) return "determined";
  if (quarter === currentQuarter) return "live";
  return "unavailable";
}

function StatusBadge({ status }: { status: QuarterStatus }) {
  if (status === "determined") {
    return (
      <span className="flex items-center justify-center px-1.5 py-1 rounded-full border border-blue-200 bg-blue-50 text-xs font-medium text-blue-500">
        Determined
      </span>
    );
  }
  if (status === "live") {
    return (
      <span className="flex items-center justify-center gap-1.5 px-1.5 py-1 rounded-full border border-red-200 bg-red-50 text-xs font-medium text-red-500">
        <span className="size-2 rounded-full bg-red-500 inline-block" />
        Live Forecast
      </span>
    );
  }
  return (
    <span className="flex items-center justify-center px-1.5 py-1 rounded-full border border-border bg-muted text-xs text-muted-foreground font-medium">
      Not Available Yet
    </span>
  );
}
export function CbamPriceWidget() {
  const [quarterPrices, setQuarterPrices] = useState<
    Record<number, number | null>
  >({});
  const [activeQuarter, setActiveQuarter] = useState(() => {
    return Math.floor(new Date().getMonth() / 3) + 1;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const entries = await fetchEtsRawData();
        //console.log("Total trading days fetched:", entries.length);
        //console.log("First entry:", entries[0]);
        //console.log("Last entry:", entries.at(-1));
        const prices = calcQuarterlyPrices(entries);
        //console.log("Quarterly prices:", prices);
        setQuarterPrices(prices);
      } catch (e) {
        console.error("Error:", e);
        setError("Failed to load prices");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const status = getQuarterStatus(activeQuarter);
  const price = quarterPrices[activeQuarter];

  return (
    <div className="group-data-[collapsible=icon]:hidden px-3 py-3 mx-2 mb-2 rounded-xl bg-blue-50/50 space-y-3.5 border border-sidebar-border">
      {/* Header */}
      <div className="flex items-center justify-center mb-2 gap-2">
        <span className="text-xs text-gray-400 font-semibold">
          Q{activeQuarter} – 2026
        </span>
        <Tooltip>
          <TooltipTrigger asChild>
            <Info className="size-3.5 text-gray-400 font-medium cursor-pointer hover:text-foreground transition-colors" />
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-48 text-xs">
            CBAM certificate price calculated as a quarterly average of weekly
            EU ETS spot price averages.
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Price row */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveQuarter((q) => Math.max(1, q - 1))}
          disabled={activeQuarter === 1}
          className="flex items-center justify-center size-7 rounded-full bg-muted border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="size-4 cursor-pointer" />
        </button>

        <span className="text-3xl font-bold tracking-tight">
          {loading
            ? "..."
            : error
              ? "—"
              : price != null
                ? `${price.toFixed(2)} €`
                : "--- €"}
        </span>

        <button
          onClick={() => setActiveQuarter((q) => Math.min(4, q + 1))}
          disabled={activeQuarter === 4}
          className="flex items-center justify-center size-7 rounded-full bg-muted border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="size-4 cursor-pointer" />
        </button>
      </div>

      {/* Status */}
      <div className="flex justify-center">
        {loading ? (
          <span className="text-xs text-muted-foreground font-medium">
            Loading...
          </span>
        ) : (
          <StatusBadge status={status} />
        )}
      </div>

      {/* Quarter dots */}
      <div className="flex justify-center gap-3 mt-2">
        {[1, 2, 3, 4].map((q) => (
          <button
            key={q}
            onClick={() => setActiveQuarter(q)}
            className={`size-1.5 rounded-full transition-colors cursor-pointer ${
              q === activeQuarter ? "bg-foreground" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
