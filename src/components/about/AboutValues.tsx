"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

const values = [
  "Clear information and communication",
  "A straightforward platform experience",
  "Responsible approach to financial markets",
  "Continuous improvement through technology",
];

export default function AboutValues() {
  return (
    <section className="bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:px-8 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-accent/15 via-surface to-surface-secondary px-7 py-16 transition-colors duration-300 sm:px-12 md:px-16"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Our commitment
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Your journey starts with a better trading experience.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-muted">
              Discover the tools, information and platform features available
              through {site.name}. Take time to understand the markets and
              evaluate the risks before making financial decisions.
            </p>

            <Link
              href={site.links.register}
              className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-accent px-7 py-4 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:opacity-90"
            >
              Create an account
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="space-y-5">
            {values.map((value) => (
              <div key={value} className="flex items-center gap-4">
                <CheckCircle2 size={21} className="shrink-0 text-accent" />
                <p className="text-sm text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
