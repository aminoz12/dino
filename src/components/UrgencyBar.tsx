"use client";

import { useEffect, useMemo, useState } from "react";
import { product } from "@/lib/data";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function UrgencyBar() {
  const end = useMemo(() => {
    const d = new Date();
    d.setHours(23, 59, 59, 999);
    return d.getTime();
  }, []);

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = now === null ? 0 : Math.max(0, end - now);
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  const isLowStock = product.stockRemaining <= 60;

  return (
    <div className="border-b border-orange-200/70 bg-gradient-to-r from-orange-50 via-orange-100 to-amber-50 px-4 py-2.5 text-center text-xs font-semibold text-orange-900 sm:text-sm">
      <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
        <span className="rounded-full border border-orange-200/70 bg-white/90 px-3 py-1 shadow-sm">
          Flash offer ends in{" "}
          <span className="tabular-nums font-black text-orange-600">
            {now === null ? "--h --m --s" : `${pad(h)}h ${pad(m)}m ${pad(s)}s`}
          </span>
        </span>
        <span className="hidden text-orange-700/70 sm:inline">•</span>
        <span className="rounded-full bg-gradient-to-r from-slate-900 to-slate-800 px-3 py-1 font-black uppercase tracking-wide text-white shadow-md shadow-slate-900/20">
          {isLowStock ? "Almost gone" : "Trending now"}
        </span>
        <span className="font-bold">
          Only <strong className="text-orange-600 tabular-nums">{product.stockRemaining}</strong> left at
          this drop price
        </span>
      </span>
    </div>
  );
}
