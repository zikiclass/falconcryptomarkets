"use client";

import { motion } from "framer-motion";
import { Wallet, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Wallet,
    title: "Stake eligible asset",
    description:
      "Simply fund your account with any eligible staking asset, to auto earn rewards.",
  },
  {
    number: "02",
    icon: TrendingUp,
    title: "Receive daily rewards",
    description:
      "Your earnings automatically accrue in your account, with a full history available.",
  },
];

export default function StakingSteps() {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-20 text-white sm:px-8 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7132f5]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a98aff]">
            How it works
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Start earning with crypto staking
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/50">
            Get started in a few simple steps and manage your staking activity
            from one intuitive platform.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                className="group relative rounded-2xl border border-white/10 bg-[#0b0b0e] p-8 transition duration-300 hover:border-[#7132f5]/50 hover:bg-[#101014] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7132f5]/15 text-[#a98aff]">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-medium text-white/25">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                  {step.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs font-medium text-[#a98aff]">
                  Learn more
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
