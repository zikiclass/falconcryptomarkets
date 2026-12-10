import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bitcoin,
  Coins,
  TrendingUp,
} from "lucide-react";
import { site } from "@/lib/site";

export default function CryptoHero() {
  return (
    <section className="relative overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-28 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-36">
        {/* Hero text */}
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-medium text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            CRYPTOCURRENCY TRADING
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Trade cryptocurrencies
            <span className="block bg-gradient-to-r from-accent to-violet-400 bg-clip-text text-transparent">
              on your terms.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Explore the world of digital currencies with an intuitive trading
            experience. Discover crypto markets, monitor price movements and
            access your trading platform from wherever you are.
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

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted">
            <span>Explore digital assets</span>
            <span className="hidden h-1 w-1 rounded-full bg-accent sm:block" />
            <span>Monitor market movements</span>
            <span className="hidden h-1 w-1 rounded-full bg-accent sm:block" />
            <span>One intuitive platform</span>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="pointer-events-none absolute inset-10 rounded-full bg-accent/15 blur-[90px]" />

          <div className="relative rounded-[30px] border border-border bg-gradient-to-br from-surface-secondary via-surface to-background p-5 shadow-2xl backdrop-blur-xl transition-colors duration-300 sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="text-xs text-muted">DIGITAL ASSETS</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">
                  Crypto overview
                </h3>
              </div>

              <div className="rounded-xl bg-accent/15 p-3 text-accent">
                <Coins size={23} />
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-orange-400/15 p-2 text-orange-500">
                    <Bitcoin size={20} />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    Bitcoin
                  </span>
                </div>
                <p className="mt-5 text-xl font-semibold text-foreground">
                  BTC
                </p>
                <p className="mt-1 text-xs text-muted">Digital currency</p>
              </div>

              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-accent/15 p-2 text-accent">
                    <Coins size={20} />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    Ethereum
                  </span>
                </div>
                <p className="mt-5 text-xl font-semibold text-foreground">
                  ETH
                </p>
                <p className="mt-1 text-xs text-muted">Digital asset</p>
              </div>
            </div>

            {/* Chart illustration */}
            <div className="mt-5 rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted">MARKET MOVEMENTS</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    Price activity
                  </p>
                </div>
                <TrendingUp className="text-accent" size={22} />
              </div>

              <svg
                viewBox="0 0 400 120"
                className="mt-5 w-full"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="cryptoGradient"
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
                  d="M0 95 L35 75 L65 83 L100 48 L135 65 L170 35 L205 52 L240 25 L275 45 L310 15 L345 30 L400 5 V120 H0 Z"
                  fill="url(#cryptoGradient)"
                />

                <path
                  d="M0 95 L35 75 L65 83 L100 48 L135 65 L170 35 L205 52 L240 25 L275 45 L310 15 L345 30 L400 5"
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

            <div className="mt-5 flex items-center justify-between rounded-xl bg-accent/10 p-4">
              <div>
                <p className="text-xs text-muted">Trading experience</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Discover crypto markets
                </p>
              </div>
              <div className="rounded-full bg-accent/15 p-2 text-accent">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
