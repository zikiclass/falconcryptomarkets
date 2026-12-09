"use client";
import { useEffect, useState } from "react";
import { sampleMarkets, type Market } from "@/lib/site";

const fmt = (m: Market) =>
  m.price.toLocaleString("en-US", { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals });

export default function MarketBoard({ limit }: { limit?: number }) {
  const [rows, setRows] = useState<Market[]>(sampleMarkets);
  const [flash, setFlash] = useState<Record<string, "up" | "down">>({});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const next: Record<string, "up" | "down"> = {};
      setRows((prev) =>
        prev.map((m) => {
          if (m.symbol === "USDT") return m;
          const step = (Math.random() - 0.5) * 0.002;
          next[m.symbol] = step >= 0 ? "up" : "down";
          return { ...m, price: m.price * (1 + step), change: m.change + step * 100 };
        })
      );
      setFlash(next);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const shown = limit ? rows.slice(0, limit) : rows;

  return (
    <div className="rounded-lg border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 text-sm">
        <span className="font-medium">Markets</span>
        <span className="text-xs text-mute">Sample data, not live prices</span>
      </div>
      <table className="w-full text-sm">
        <caption className="sr-only">Sample market prices in USD with 24 hour change</caption>
        <thead>
          <tr className="text-left text-xs text-mute">
            <th scope="col" className="px-5 py-2 font-normal">Asset</th>
            <th scope="col" className="px-5 py-2 text-right font-normal">Price (USD)</th>
            <th scope="col" className="px-5 py-2 text-right font-normal">24h change</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((m) => (
            <tr key={m.symbol} className="border-t border-line">
              <th scope="row" className="px-5 py-3 text-left font-medium">
                {m.symbol} <span className="ml-1 font-normal text-mute">{m.name}</span>
              </th>
              <td className={`tabular px-5 py-3 text-right transition-colors duration-700 ${flash[m.symbol] === "up" ? "text-up" : flash[m.symbol] === "down" ? "text-down" : ""}`}>
                {fmt(m)}
              </td>
              <td className={`tabular px-5 py-3 text-right ${m.change > 0 ? "text-up" : m.change < 0 ? "text-down" : "text-mute"}`}>
                {m.change > 0 ? "+" : ""}{m.change.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
