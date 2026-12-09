"use client";

import { motion } from "framer-motion";
import { Search, UserRound, CopyCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose a trader",
    description:
      "Explore available trader profiles and review their strategies and available performance information.",
    icon: Search,
  },
  {
    number: "02",
    title: "Review and follow",
    description:
      "Examine the strategy details and decide whether it matches your preferences and risk tolerance.",
    icon: UserRound,
  },
  {
    number: "03",
    title: "Manage your copy settings",
    description:
      "Complete the available account setup and monitor your copy-trading activity.",
    icon: CopyCheck,
  },
];

export default function CopyTradingSteps() {
  return (
    <section className="bg-white px-5 py-24 text-[#111116] md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7132f5]">
            Easy to understand
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Get started with copy trading in three steps
          </h2>

          <p className="mt-5 leading-7 text-black/55">
            Discover strategies, review trader information, and manage your
            copy-trading choices from your account.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group rounded-3xl border border-black/[0.07] bg-[#faf9fc] p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-500/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-[#7132f5] transition group-hover:bg-[#7132f5] group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <span className="text-4xl font-semibold text-black/[0.07]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-9 text-xl font-semibold">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-black/55">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
