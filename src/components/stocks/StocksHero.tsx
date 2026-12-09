import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  TrendingUp,
} from "lucide-react";
import { site } from "@/lib/site";

export default function StocksHero() {
  return (
    <section className="relative overflow-hidden bg-[#08070d] text-white">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/20 blur-[130px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-28 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-36">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-medium text-purple-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
            STOCKS & ETF TRADING
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Trade shares on
            <span className="block bg-gradient-to-r from-purple-400 to-violet-200 bg-clip-text text-transparent">
              your terms.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
            Explore global companies and exchange-traded funds through a modern
            trading experience. Discover familiar brands, follow market
            movements and manage your investments from one intuitive platform.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={site.links.register}
              className="group inline-flex items-center gap-3 rounded-full bg-[#7132f5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#6024df]"
            >
              Get started
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/markets"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-purple-400/60 hover:bg-white/5"
            >
              Explore markets
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/50">
            <span>Explore global companies</span>
            <span>Discover ETFs</span>
            <span>Follow market movements</span>
          </div>
        </div>

        {/* Stock market illustration */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-10 rounded-full bg-purple-600/20 blur-[90px]" />

          <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.02] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs text-white/40">GLOBAL MARKETS</p>
                <h3 className="mt-1 text-lg font-semibold">Stocks & ETFs</h3>
              </div>

              <div className="rounded-xl bg-purple-500/15 p-3 text-purple-300">
                <ChartNoAxesCombined size={24} />
              </div>
            </div>

            <div className="mt-7 space-y-4">
              {[
                {
                  name: "Apple Inc.",
                  symbol: "AAPL",
                  initials: "A",
                  color: "bg-gray-600",
                },
                {
                  name: "Microsoft",
                  symbol: "MSFT",
                  initials: "M",
                  color: "bg-blue-600",
                },
                {
                  name: "NVIDIA",
                  symbol: "NVDA",
                  initials: "N",
                  color: "bg-green-700",
                },
                {
                  name: "Amazon",
                  symbol: "AMZN",
                  initials: "A",
                  color: "bg-orange-600",
                },
              ].map((stock) => (
                <div
                  key={stock.symbol}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${stock.color} text-sm font-bold`}
                    >
                      {stock.initials}
                    </div>

                    <div>
                      <p className="text-sm font-semibold">{stock.name}</p>
                      <p className="mt-1 text-xs text-white/40">
                        {stock.symbol}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight size={18} className="text-purple-400" />
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/40">MARKET ACTIVITY</p>
                  <p className="mt-1 text-sm font-semibold">
                    Stock market overview
                  </p>
                </div>
                <TrendingUp className="text-purple-400" size={22} />
              </div>

              <svg
                viewBox="0 0 400 110"
                className="mt-5 w-full"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="stocksGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".35" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 85 L40 65 L75 75 L110 42 L145 55 L180 30 L215 47 L250 20 L285 37 L320 15 L355 25 L400 5 V110 H0 Z"
                  fill="url(#stocksGradient)"
                />

                <path
                  d="M0 85 L40 65 L75 75 L110 42 L145 55 L180 30 L215 47 L250 20 L285 37 L320 15 L355 25 L400 5"
                  stroke="#9b72ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <p className="mt-2 text-[10px] text-white/30">
                Illustrative chart — not live market data
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
