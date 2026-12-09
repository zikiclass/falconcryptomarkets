"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-5 pb-24 pt-32 text-white sm:px-8 md:pb-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#7132f5]/15 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-900/10 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-5xl text-center"
      >
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#7132f5]/40 bg-[#7132f5]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b99cff]">
          <ShieldCheck size={15} />
          About {site.name}
        </div>

        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Built on honesty and{" "}
          <span className="text-[#a98aff]">financial transparency.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
          Discover our mission, vision and commitment to making the financial
          markets easier to explore through technology, useful tools and a
          straightforward trading experience.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href={site.links.register}
            className="group inline-flex items-center gap-3 rounded-lg bg-[#7132f5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#824cf7]"
          >
            Get started
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          <Link
            href="#our-mission"
            className="inline-flex items-center rounded-lg border border-white/15 px-7 py-4 text-sm font-medium text-white transition hover:border-[#7132f5] hover:bg-[#7132f5]/10"
          >
            Discover our mission
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
