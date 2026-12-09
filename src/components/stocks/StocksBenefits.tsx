import Link from "next/link";
import {
  LayoutDashboard,
  SearchCheck,
  WalletCards,
  ArrowRight,
} from "lucide-react";
import { site } from "@/lib/site";

const benefits = [
  {
    icon: LayoutDashboard,
    title: "One intuitive platform",
    description:
      "Explore stocks, ETFs, derivatives and other supported markets through one organized trading environment.",
  },
  {
    icon: SearchCheck,
    title: "Discover companies",
    description:
      "Browse available companies and explore the markets and sectors that interest you.",
  },
  {
    icon: WalletCards,
    title: "Build your stock portfolio",
    description:
      "Keep your selected assets organized and monitor your portfolio through your account dashboard.",
  },
];

export default function StocksBenefits() {
  return (
    <section className="relative overflow-hidden bg-[#09080f] px-6 py-24 text-white lg:px-10">
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-700/15 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-purple-400">
            Your trading experience
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Everything you need to explore stock markets
          </h2>

          <p className="mt-6 text-sm leading-8 text-white/50">
            Access a convenient environment for discovering, following and
            managing supported stock market assets.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-8 transition hover:-translate-y-1 hover:border-purple-500/40 hover:bg-white/[0.055]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                  <Icon size={23} />
                </div>

                <p className="mt-7 text-xs font-semibold tracking-widest text-purple-400">
                  0{index + 1}
                </p>

                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={site.links.register}
            className="inline-flex items-center gap-3 rounded-full bg-purple-600 px-7 py-4 text-sm font-semibold transition hover:bg-purple-500"
          >
            Start exploring
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
