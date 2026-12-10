"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Globe2, TrendingUp, Target, Eye } from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Security-conscious design",
    description:
      "We prioritize account protection, responsible access and clear information throughout the platform experience.",
  },
  {
    icon: Globe2,
    title: "Access to global markets",
    description:
      "Explore different financial markets and asset classes through one connected trading experience.",
  },
  {
    icon: TrendingUp,
    title: "Tools for informed decisions",
    description:
      "Access market information and trading tools designed to help users understand their choices.",
  },
];

export default function AboutMission() {
  return (
    <section
      id="our-mission"
      className="bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Our mission
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              Making financial technology more accessible and transparent.
            </h2>

            <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
              At {`Falcon Crypto Market`}, our mission is to provide a
              straightforward platform where users can explore financial
              markets, access useful trading tools and make informed decisions.
            </p>

            <p className="mt-5 text-sm leading-8 text-muted sm:text-base">
              We believe a better trading experience starts with clear
              information, intuitive technology and an understanding of the
              risks involved in financial markets.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-surface p-5 transition-colors duration-300">
                <Target className="text-accent" size={23} />

                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  Our vision
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted">
                  A more informed and accessible financial marketplace.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5 transition-colors duration-300">
                <Eye className="text-accent" size={23} />

                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  Our approach
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted">
                  Transparency, usability and responsible trading.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="flex gap-5 rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:border-accent/40 hover:bg-surface-secondary sm:p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
