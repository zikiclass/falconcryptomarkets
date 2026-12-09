"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, BriefcaseBusiness } from "lucide-react";
import { site } from "@/lib/site";

const stocks = [
  { name: "Apple", symbol: "AAPL", initials: "A", color: "bg-gray-700" },
  { name: "Amazon", symbol: "AMZN", initials: "a", color: "bg-orange-600" },
  { name: "Netflix", symbol: "NFLX", initials: "N", color: "bg-red-600" },
  { name: "Adobe", symbol: "ADBE", initials: "A", color: "bg-red-700" },
  { name: "Alibaba", symbol: "BABA", initials: "A", color: "bg-orange-500" },
  { name: "Caterpillar", symbol: "CAT", initials: "C", color: "bg-yellow-600" },
  { name: "Tesla", symbol: "TSLA", initials: "T", color: "bg-red-600" },
  { name: "Microsoft", symbol: "MSFT", initials: "M", color: "bg-blue-600" },
  {
    name: "Meta Platforms",
    symbol: "META",
    initials: "M",
    color: "bg-blue-700",
  },
  { name: "NVIDIA", symbol: "NVDA", initials: "N", color: "bg-green-700" },
  { name: "Oracle", symbol: "ORCL", initials: "O", color: "bg-red-700" },
  { name: "PayPal", symbol: "PYPL", initials: "P", color: "bg-blue-600" },
  { name: "Boeing", symbol: "BA", initials: "B", color: "bg-sky-700" },
  { name: "Cisco", symbol: "CSCO", initials: "C", color: "bg-blue-700" },
  { name: "Disney", symbol: "DIS", initials: "D", color: "bg-indigo-700" },
  { name: "Coca-Cola", symbol: "KO", initials: "C", color: "bg-red-600" },
  { name: "Nike", symbol: "NKE", initials: "N", color: "bg-gray-800" },
  { name: "Visa", symbol: "V", initials: "V", color: "bg-blue-800" },
  { name: "Walmart", symbol: "WMT", initials: "W", color: "bg-blue-600" },
  { name: "Toyota Motor", symbol: "TM", initials: "T", color: "bg-red-700" },
  { name: "Chevron", symbol: "CVX", initials: "C", color: "bg-blue-700" },
  { name: "Merck", symbol: "MRK", initials: "M", color: "bg-green-700" },
  { name: "PepsiCo", symbol: "PEP", initials: "P", color: "bg-blue-700" },
  { name: "Costco", symbol: "COST", initials: "C", color: "bg-red-700" },
];

const etfs = [
  {
    name: "SPDR S&P 500 ETF",
    symbol: "SPY",
    initials: "S",
    color: "bg-blue-700",
  },
  {
    name: "Invesco QQQ Trust",
    symbol: "QQQ",
    initials: "Q",
    color: "bg-indigo-700",
  },
  {
    name: "Vanguard Total Stock Market",
    symbol: "VTI",
    initials: "V",
    color: "bg-red-700",
  },
  {
    name: "Vanguard S&P 500 ETF",
    symbol: "VOO",
    initials: "V",
    color: "bg-red-800",
  },
  {
    name: "iShares Core S&P 500",
    symbol: "IVV",
    initials: "I",
    color: "bg-blue-800",
  },
  {
    name: "Vanguard Growth ETF",
    symbol: "VUG",
    initials: "V",
    color: "bg-red-700",
  },
];

export default function StocksShowcase() {
  const [activeTab, setActiveTab] = useState<"stocks" | "etfs">("stocks");
  const [search, setSearch] = useState("");

  const assets = activeTab === "stocks" ? stocks : etfs;

  const filteredAssets = assets.filter((asset) =>
    `${asset.name} ${asset.symbol}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <section className="bg-[#faf9fc] px-6 py-24 text-[#111] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-purple-600">
              Discover available assets
            </span>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Build your stock portfolio.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500">
              Explore companies and exchange-traded funds from different sectors
              and industries.
            </p>
          </div>

          <Link
            href={site.links.login}
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition hover:text-purple-500"
          >
            See all markets
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Tabs and search */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-b border-gray-200 pb-5 sm:flex-row sm:items-center">
          <div className="flex gap-7">
            <button
              type="button"
              onClick={() => setActiveTab("stocks")}
              className={`border-b-2 pb-3 text-sm font-semibold transition ${
                activeTab === "stocks"
                  ? "border-purple-600 text-purple-700"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              Stocks
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("etfs")}
              className={`border-b-2 pb-3 text-sm font-semibold transition ${
                activeTab === "etfs"
                  ? "border-purple-600 text-purple-700"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              ETFs
            </button>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stocks or symbols..."
              className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
            />
          </div>
        </div>

        {/* Assets grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAssets.map((asset) => (
            <div
              key={asset.symbol}
              className="group flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-900/5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${asset.color} text-sm font-bold text-white`}
                >
                  {asset.initials}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">
                    {asset.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">{asset.symbol}</p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-300 transition group-hover:text-purple-600"
              />
            </div>
          ))}
        </div>

        {filteredAssets.length === 0 && (
          <div className="py-16 text-center">
            <BriefcaseBusiness size={32} className="mx-auto text-gray-300" />

            <h3 className="mt-4 font-semibold">No assets found</h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another company name or ticker symbol.
            </p>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-gray-400">
          Asset names are illustrative listings. Actual availability depends on
          the instruments enabled on your trading platform.
        </p>
      </div>
    </section>
  );
}
