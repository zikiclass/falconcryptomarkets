"use client";

import { motion } from "framer-motion";
import { ShieldCheck, SlidersHorizontal, LayoutDashboard } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Make informed choices",
    description:
      "Review the information available about a trader and their strategy before deciding whether to copy.",
  },
  {
    icon: SlidersHorizontal,
    title: "Understand your risk",
    description:
      "Consider your financial goals, available balance, and risk tolerance when evaluating a trading strategy.",
  },
  {
    icon: LayoutDashboard,
    title: "Keep track of activity",
    description:
      "Use your trading account to review available copy-trading information and manage your activity.",
  },
];

export default function CopyTradingBenefits() {
  return (
    <section className="relative overflow-hidden bg-[#08080d] px-5 py-24 text-white md:py-32">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-600/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-400">
            A smarter way to explore
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Take a more informed approach to copy trading.
          </h2>

          <p className="mt-5 leading-8 text-white/50">
            Access the information and account tools you need to evaluate
            strategies and stay aware of your trading activity.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="rounded-3xl border border-white/10 bg-white/[0.035] p-8 transition hover:border-purple-400/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-300">
                  <Icon size={25} />
                </div>

                <h3 className="mt-8 text-xl font-semibold">{benefit.title}</h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
