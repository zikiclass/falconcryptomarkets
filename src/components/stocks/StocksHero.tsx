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
    <section className="relative overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-28 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-36">
        {/* Hero text */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-medium text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            STOCKS & ETF TRADING
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Trade shares on
            <span className="block bg-gradient-to-r from-accent to-violet-400 bg-clip-text text-transparent">
              your terms.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Explore global companies and exchange-traded funds through a modern
            trading experience. Discover familiar brands, follow market
            movements and manage your investments from one intuitive platform.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={site.links.register}
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:opacity-90"
            >
              Get started
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/markets"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold text-foreground transition hover:border-accent/60 hover:bg-accent/5"
            >
              Explore markets
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted">
            <span>Explore global companies</span>
            <span>Discover ETFs</span>
            <span>Follow market movements</span>
          </div>
        </div>

        {/* Stock market illustration */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="pointer-events-none absolute inset-10 rounded-full bg-accent/15 blur-[90px]" />

          <div className="relative rounded-[30px] border border-border bg-gradient-to-br from-surface-secondary via-surface to-background p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="text-xs text-muted">GLOBAL MARKETS</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">
                  Stocks & ETFs
                </h3>
              </div>

              <div className="rounded-xl bg-accent/15 p-3 text-accent">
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
                  className="flex items-center justify-between rounded-xl border border-border bg-background p-4 transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${stock.color} text-sm font-bold text-white`}
                    >
                      {stock.initials}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {stock.name}
                      </p>
                      <p className="mt-1 text-xs text-muted">{stock.symbol}</p>
                    </div>
                  </div>

                  <ArrowUpRight size={18} className="text-accent" />
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted">MARKET ACTIVITY</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    Stock market overview
                  </p>
                </div>
                <TrendingUp className="text-accent" size={22} />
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

              <p className="mt-2 text-[10px] text-muted">
                Illustrative chart — not live market data
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
