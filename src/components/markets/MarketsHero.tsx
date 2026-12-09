"use client";

import { motion } from "framer-motion";

export default function MarketsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-5 pb-14 pt-24 text-center text-white sm:px-8 md:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_15%,rgba(113,50,245,0.16),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl"
      >
        <span className="inline-flex rounded-full border border-[#7132f5]/40 bg-[#7132f5]/10 px-5 py-2 text-xs font-medium tracking-wider text-[#bca8ff]">
          MARKETS
        </span>

        <h1 className="mt-8 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-tight tracking-[-0.045em]">
          Explore global{" "}
          <span className="bg-gradient-to-r from-white to-[#a98aff] bg-clip-text text-transparent">
            markets
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#a9a9b5] sm:text-base">
          Discover a wide range of financial markets and access different assets
          from one powerful trading platform.
        </p>
      </motion.div>
    </section>
  );
}
