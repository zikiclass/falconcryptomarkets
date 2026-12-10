"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Star, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

const assets = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    type: "Crypto",
    price: "30,000.00",
    color: "#f7931a",
    initials: "₿",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    type: "Crypto",
    price: "30,000.00",
    color: "#627eea",
    initials: "Ξ",
  },
  {
    name: "Apple",
    symbol: "AAPL",
    type: "Stocks",
    price: "175.00",
    color: "#aaaaaa",
    initials: "A",
  },
  {
    name: "Tesla",
    symbol: "TSLA",
    type: "Stocks",
    price: "250.00",
    color: "#e82127",
    initials: "T",
  },
  {
    name: "Litecoin",
    symbol: "LTC",
    type: "Crypto",
    price: "150.00",
    color: "#345d9d",
    initials: "Ł",
  },
  {
    name: "Ripple",
    symbol: "XRP",
    type: "Crypto",
    price: "0.50",
    color: "#346aa9",
    initials: "X",
  },
  {
    name: "S&P 500 ETF Trust",
    symbol: "SPY",
    type: "ETFs",
    price: "450.00",
    color: "#4d9b77",
    initials: "S",
  },
  {
    name: "Amazon",
    symbol: "AMZN",
    type: "Stocks",
    price: "140.00",
    color: "#f3a847",
    initials: "a",
  },
  {
    name: "Cardano",
    symbol: "ADA",
    type: "Crypto",
    price: "1.20",
    color: "#3468d4",
    initials: "A",
  },
  {
    name: "Nvidia",
    symbol: "NVDA",
    type: "Stocks",
    price: "500.00",
    color: "#76b900",
    initials: "N",
  },
  {
    name: "QQQ Trust Series 1",
    symbol: "QQQ",
    type: "ETFs",
    price: "380.00",
    color: "#4385c5",
    initials: "Q",
  },
  {
    name: "Total Stock Market ETF",
    symbol: "VTI",
    type: "ETFs",
    price: "240.00",
    color: "#4d9b77",
    initials: "V",
  },
  {
    name: "Stellar",
    symbol: "XLM",
    type: "Crypto",
    price: "0.30",
    color: "#777777",
    initials: "X",
  },
  {
    name: "Netflix",
    symbol: "NFLX",
    type: "Stocks",
    price: "450.00",
    color: "#e50914",
    initials: "N",
  },
  {
    name: "Solana",
    symbol: "SOL",
    type: "Crypto",
    price: "40.00",
    color: "#8b5cf6",
    initials: "S",
  },
  {
    name: "Information Technology ETF",
    symbol: "VGT",
    type: "ETFs",
    price: "420.00",
    color: "#4385c5",
    initials: "V",
  },
];

const filters = ["All", "Crypto", "Stocks", "ETFs"];

export default function MarketsTable() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const matchesFilter =
        activeFilter === "All" || asset.type === activeFilter;

      const matchesSearch =
        asset.name.toLowerCase().includes(search.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const toggleFavorite = (symbol: string) => {
    setFavorites((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol],
    );
  };

  return (
    <section className="relative overflow-hidden bg-background px-5 pb-24 text-foreground transition-colors duration-300 sm:px-8 md:pb-32">
      {/* Purple background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-96 -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Trading opportunities
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Supported Markets
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Get access to all the markets listed below and many more using our
            powerful trading platform.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-5 py-2.5 text-xs font-medium transition ${
                  activeFilter === filter
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-border bg-surface px-4 transition-colors lg:max-w-[300px]">
            <Search size={16} className="shrink-0 text-muted" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search markets..."
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
            />
          </div>
        </div>

        {/* Demo data notice */}
        <p className="mb-4 text-xs text-muted">
          Illustrative prices only. Connect a live market-data provider before
          displaying real-time prices.
        </p>

        {/* Market table */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-secondary text-[11px] uppercase tracking-wider text-muted">
                  <th className="w-12 px-5 py-5">Watch</th>
                  <th className="px-5 py-5">Asset</th>
                  <th className="px-5 py-5">Symbol</th>
                  <th className="px-5 py-5">Type</th>
                  <th className="px-5 py-5">Current price (USD)</th>
                  <th className="px-5 py-5 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredAssets.map((asset) => {
                  const isFavorite = favorites.includes(asset.symbol);

                  return (
                    <tr
                      key={asset.symbol}
                      className="border-b border-border transition-colors hover:bg-surface-secondary"
                    >
                      <td className="px-5 py-5">
                        <button
                          type="button"
                          aria-label={
                            isFavorite
                              ? `Remove ${asset.name} from watchlist`
                              : `Add ${asset.name} to watchlist`
                          }
                          onClick={() => toggleFavorite(asset.symbol)}
                          className="text-muted transition hover:text-yellow-400"
                        >
                          <Star
                            size={17}
                            fill={isFavorite ? "currentColor" : "none"}
                            className={isFavorite ? "text-yellow-400" : ""}
                          />
                        </button>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                            style={{
                              backgroundColor: `${asset.color}22`,
                              color: asset.color,
                            }}
                          >
                            {asset.initials}
                          </div>

                          <span className="whitespace-nowrap text-sm font-medium text-foreground">
                            {asset.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-5 text-sm font-medium text-muted">
                        {asset.symbol}
                      </td>

                      <td className="px-5 py-5">
                        <span className="rounded-md border border-border bg-surface-secondary px-3 py-1.5 text-xs text-muted">
                          {asset.type}
                        </span>
                      </td>

                      <td className="px-5 py-5 text-sm font-medium tabular-nums text-foreground">
                        ${asset.price}
                      </td>

                      <td className="px-5 py-5 text-right">
                        <Link
                          href={site.links.login}
                          className="inline-flex items-center gap-2 rounded-md bg-accent/10 px-4 py-2.5 text-xs font-semibold text-accent transition hover:bg-accent hover:text-accent-foreground"
                        >
                          Trade
                          <ArrowUpRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}

                {filteredAssets.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-16 text-center text-sm text-muted"
                    >
                      No markets found. Try another search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* See all markets */}
        <div className="mt-8 flex justify-center">
          <Link
            href={site.links.login}
            className="group inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-accent hover:bg-accent/10 hover:text-accent"
          >
            See all markets
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
