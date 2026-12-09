"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  Zap,
  Headset,
  Globe2,
  ChartNoAxesCombined,
} from "lucide-react";
import { site } from "@/lib/site";

const advantages = [
  {
    icon: ShieldCheck,
    title: "Built around transparency",
    description:
      "We aim to make important platform information, trading conditions and account details easier to understand.",
  },
  {
    icon: LockKeyhole,
    title: "Account security",
    description:
      "Security-conscious account features and access controls help protect users and their account information.",
  },
  {
    icon: Zap,
    title: "Simple user experience",
    description:
      "A straightforward interface helps users navigate the platform and access the tools they need.",
  },
  {
    icon: Headset,
    title: "Customer support",
    description:
      "Get assistance with platform questions and account-related enquiries through the available support channels.",
  },
  {
    icon: Globe2,
    title: "Multiple markets",
    description:
      "Explore different asset classes from one platform instead of navigating multiple interfaces.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Trading tools",
    description:
      "Use market information and platform tools to research opportunities and understand potential risks.",
  },
];

export default function AboutAdvantages() {
  return (
    <section className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#7132f5]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a98aff]">
            Why we're different
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Why choose {site.name}?
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/45 sm:text-base">
            We focus on creating a clear, accessible and useful trading
            experience with technology designed around the needs of our users.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group rounded-2xl border border-white/[0.08] bg-[#101014] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7132f5]/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7132f5]/15 text-[#b99cff] transition group-hover:bg-[#7132f5] group-hover:text-white">
                  <Icon size={23} />
                </div>

                <h3 className="mt-7 text-lg font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-white/45">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
