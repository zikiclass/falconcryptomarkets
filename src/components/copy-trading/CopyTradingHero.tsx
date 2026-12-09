"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Users, TrendingUp } from "lucide-react";
import { site } from "@/lib/site";

export default function CopyTradingHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#07070b] px-5 pb-24 pt-32 text-white md:pb-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#7132f5]/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-sm text-purple-200">
            <Copy size={15} />
            Copy Trading
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Follow trading strategies with{" "}
            <span className="text-[#a982ff]">copy trading.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/60 md:text-lg">
            Explore trader profiles, review their trading activity, and choose
            whether to copy a strategy through your trading account.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={site.links.register}
              className="inline-flex items-center gap-2 rounded-full bg-[#7132f5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#814cf7]"
            >
              Get started
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href={site.links.login}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-purple-400 hover:bg-white/5"
            >
              Log in
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm text-white/50">
            <div className="flex items-center gap-2">
              <Users size={17} className="text-purple-400" />
              Explore trader profiles
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp size={17} className="text-purple-400" />
              Review trading activity
            </div>
          </div>
        </motion.div>

        {/* Illustrative copy-trading interface */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-[35px] bg-purple-600/20 blur-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#111116] p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm font-semibold">Explore traders</p>
                <p className="mt-1 text-xs text-white/40">
                  Sample interface preview
                </p>
              </div>
              <div className="rounded-xl bg-purple-500/15 p-3 text-purple-300">
                <Copy size={21} />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {[
                {
                  name: "Alpha Strategy",
                  type: "Balanced approach",
                  initials: "AS",
                },
                {
                  name: "Market Explorer",
                  type: "Market-focused strategy",
                  initials: "ME",
                },
                {
                  name: "Growth Portfolio",
                  type: "Long-term approach",
                  initials: "GP",
                },
              ].map((trader, index) => (
                <div
                  key={trader.name}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-sm font-bold text-purple-300">
                      {trader.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {trader.name}
                      </p>
                      <p className="mt-1 truncate text-xs text-white/40">
                        {trader.type}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-purple-400/30 px-3 py-2 text-xs text-purple-300">
                    View profile
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-purple-400/20 bg-purple-500/[0.08] p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-500/20 p-2 text-purple-300">
                  <TrendingUp size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Choose your strategy</p>
                  <p className="mt-1 text-xs text-white/45">
                    Review details before making a decision.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-[10px] text-white/30">
              Illustrative interface only. No live trader data is displayed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
