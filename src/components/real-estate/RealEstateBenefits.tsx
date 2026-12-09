"use client";

import { motion } from "framer-motion";
import { Wallet, Building2, ChartNoAxesCombined } from "lucide-react";

const benefits = [
  {
    number: "01",
    icon: Wallet,
    title: "Explore property investing without becoming a landlord",
    description:
      "Depending on the investment structure, property investing may offer exposure without requiring you to personally manage tenants or maintain a building.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Explore property projects with other investors",
    description:
      "Some property investment structures allow multiple investors to participate in larger projects, subject to the terms and minimum investment requirements.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Consider another asset class",
    description:
      "Real estate has different characteristics from stocks and other financial assets. Understand its risks and consider whether it fits your overall investment strategy.",
  },
];

export default function RealEstateBenefits() {
  return (
    <section className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 md:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#7132f5]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a98aff]">
            Why consider real estate?
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Real estate can be part of your investment journey.
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/45 sm:text-base">
            Understand the potential benefits, investment structure and risks
            before committing your money.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group rounded-2xl border border-white/[0.08] bg-[#101014] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7132f5]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7132f5]/15 text-[#b99cff]">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-medium tracking-widest text-white/20">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-9 text-xl font-semibold leading-snug">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/45">
                  {benefit.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
