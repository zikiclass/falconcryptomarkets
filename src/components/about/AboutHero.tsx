"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background px-5 pb-24 pt-32 text-foreground transition-colors duration-300 sm:px-8 md:pb-32 md:pt-40">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/[0.07] blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-5xl text-center"
      >
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          <ShieldCheck size={15} />
          About {site.name}
        </div>

        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Built on honesty and{" "}
          <span className="text-accent">financial transparency.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-muted sm:text-base">
          Discover our mission, vision and commitment to making the financial
          markets easier to explore through technology, useful tools and a
          straightforward trading experience.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href={site.links.register}
            className="group inline-flex items-center gap-3 rounded-lg bg-accent px-7 py-4 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:opacity-90"
          >
            Get started
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          <Link
            href="#our-mission"
            className="inline-flex items-center rounded-lg border border-border px-7 py-4 text-sm font-medium text-foreground transition hover:border-accent hover:bg-accent/10"
          >
            Discover our mission
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
