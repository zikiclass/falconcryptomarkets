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
    <section className="relative overflow-hidden bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 md:py-28">
      {/* Purple background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            How it works
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Start earning with crypto staking
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
            Get started in a few simple steps and manage your staking activity
            from one intuitive platform.
          </p>
        </div>

        {/* Steps */}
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
                className="group relative rounded-2xl border border-border bg-surface p-8 transition duration-300 hover:border-accent/50 hover:bg-surface-secondary sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-medium text-muted/60">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-semibold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                  {step.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs font-medium text-accent">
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
