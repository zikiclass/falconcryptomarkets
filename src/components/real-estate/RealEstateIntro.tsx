"use client";

import { motion } from "framer-motion";
import { Building2, Users, Globe2 } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    title: "Property opportunities",
    description:
      "Discover real-estate opportunities and explore projects that align with your investment interests.",
  },
  {
    icon: Users,
    title: "A connected marketplace",
    description:
      "A marketplace concept designed to connect investors with property investment opportunities.",
  },
  {
    icon: Globe2,
    title: "Portfolio diversification",
    description:
      "Explore real estate as one possible component of a diversified investment portfolio.",
  },
];

export default function RealEstateIntro() {
  return (
    <section className="bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              About real estate
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              Making property investment easier to explore.
            </h2>

            <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
              Real estate can be an important part of a long-term investment
              strategy. Our goal is to provide a straightforward experience
              where users can explore available property opportunities and
              understand the details before making an investment decision.
            </p>

            <p className="mt-5 text-sm leading-8 text-muted sm:text-base">
              Whether you are learning about property investing or looking to
              diversify an existing portfolio, access to clear information can
              help you make more informed decisions.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="flex gap-5 rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:border-accent/40 hover:bg-surface-secondary"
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
