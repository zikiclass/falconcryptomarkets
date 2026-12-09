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
    <section className="bg-black px-5 py-24 text-white sm:px-8 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#7132f5]/25 bg-gradient-to-br from-[#1b1230] via-[#100d18] to-[#09090c] px-7 py-16 sm:px-12 md:px-16"
      >
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#7132f5]/20 blur-[120px]" />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c1aaff]">
              Our commitment
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              Your journey starts with a better trading experience.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-white/50">
              Discover the tools, information and platform features available
              through {site.name}. Take time to understand the markets and
              evaluate the risks before making financial decisions.
            </p>

            <Link
              href={site.links.register}
              className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-[#7132f5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#824cf7]"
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
                <CheckCircle2 size={21} className="shrink-0 text-[#a98aff]" />
                <p className="text-sm text-white/75">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
