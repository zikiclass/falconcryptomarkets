"use client";

import { motion } from "framer-motion";

export default function MarketsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background px-5 pb-14 pt-24 text-center text-foreground transition-colors duration-300 sm:px-8 md:pt-32">
      {/* Purple background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_15%,rgba(113,50,245,0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_15%,rgba(113,50,245,0.16),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl"
      >
        {/* Section badge */}
        <span className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-5 py-2 text-xs font-medium tracking-wider text-accent">
          MARKETS
        </span>

        {/* Heading */}
        <h1 className="mt-8 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-tight tracking-[-0.045em] text-foreground">
          Explore global{" "}
          <span className="bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            markets
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Discover a wide range of financial markets and access different assets
          from one powerful trading platform.
        </p>
      </motion.div>
    </section>
  );
}
