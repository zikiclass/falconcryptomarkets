"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function StakingHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background px-5 pb-16 pt-24 text-center text-foreground transition-colors duration-300 sm:px-8 md:pb-20 md:pt-32">
      {/* Purple background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_15%,rgba(113,50,245,0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_15%,rgba(113,50,245,0.17),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl"
      >
        {/* Badge */}
        <span className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-5 py-2 text-xs font-medium tracking-wide text-accent">
          STAKING
        </span>

        {/* Heading */}
        <h1 className="mt-8 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-foreground">
          Stake your crypto and{" "}
          <span className="bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            earn rewards
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
          Earn daily reward by staking your crypto. Easy, fast and reliable.
        </p>

        {/* CTA */}
        <Link
          href="https://app.diasporamarkets.net/register"
          className="mt-9 inline-flex rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg hover:shadow-purple-500/20"
        >
          Get started
        </Link>
      </motion.div>
    </section>
  );
}
