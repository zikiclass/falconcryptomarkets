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
    <section className="relative overflow-hidden bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:px-8 md:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Why we're different
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            Why choose {site.name}?
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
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
                className="group rounded-2xl border border-border bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-secondary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon size={23} />
                </div>

                <h3 className="mt-7 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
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
