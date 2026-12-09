import MarketBoard from "./MarketBoard";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Globe2,
  Layers3,
  Users,
} from "lucide-react";

const traderStats = [
  ["Win rate", "54.81%"],
  ["Profit share", "43.3%"],
  ["Wins", "28"],
  ["Losses", "0"],
  ["Trades", "578"],
  ["Min. startup", "$5,000"],
];

const features = [
  {
    icon: Layers3,
    title: "Multi-account support",
    description: "Swap between accounts and currencies conveniently.",
  },
  {
    icon: Globe2,
    title: "Global market access",
    description:
      "Trade assets across crypto, stocks, and currencies in one unified view.",
  },
  {
    icon: ArrowDownLeft,
    title: "Fast Deposits & withdrawals",
    description:
      "Move funds in and out quickly with supported payment methods.",
  },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-24 text-white">
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-700/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-medium text-purple-400">
            Why choose us?
          </p>

          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Everything you need to trade,
            <span className="text-purple-500"> in one place</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/60">
            Manage assets, place trades, track progress, and move funds
            seamlessly across markets, accounts, and devices.
          </p>
        </div>

        {/* Main feature panels */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Unified asset management */}
          <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#101014] p-6 sm:p-8">
            <div className="mb-7">
              <p className="text-sm text-purple-400">
                Unified asset management
              </p>

              <h3 className="mt-2 text-2xl font-semibold">
                Manage all your assets in one place
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/50">
                Manage multiple assets and accounts from a single interface.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08080b]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs text-white/40">Your portfolio</p>
                  <p className="mt-1 text-lg font-semibold">Markets</p>
                </div>

                <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
                  Live markets
                </span>
              </div>

              <MarketBoard />
            </div>
          </article>

          {/* Copy trading */}
          <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#101014] p-6 sm:p-8">
            <div className="mb-7">
              <p className="text-sm text-purple-400">Copy trading</p>

              <h3 className="mt-2 text-2xl font-semibold">
                Follow experienced traders
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Discover traders and follow their strategies through copy
                trading.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#08080b] p-5">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-700 text-lg font-bold">
                  AM
                </div>

                <div className="min-w-0">
                  <h4 className="font-semibold">Alertia Mars</h4>
                  <p className="mt-1 text-sm text-white/40">@alertiam_</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-6 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-white/40">Watchers</p>
                  <p className="mt-1 font-semibold">360</p>
                </div>

                <div>
                  <p className="text-xs text-white/40">Followers</p>
                  <p className="mt-1 font-semibold">69.6K</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {traderStats.map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-white/5 bg-white/[0.03] p-3"
                  >
                    <p className="text-xs text-white/40">{label}</p>
                    <p className="mt-2 text-lg font-semibold tabular-nums">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-lg bg-[#7132f5] py-3 text-sm font-semibold transition hover:bg-[#814cf7]"
              >
                Copy trader
                <ArrowUpRight className="ml-2 inline h-4 w-4" />
              </button>
            </div>
          </article>
        </div>

        {/* Supporting features */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#101014] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
              >
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-purple-500/10 text-purple-400">
                  <Icon size={23} />
                </div>

                <h3 className="text-lg font-semibold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-6 text-white/50">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
