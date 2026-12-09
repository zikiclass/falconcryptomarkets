"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function StakingHero() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-5 pb-16 pt-24 text-center text-white sm:px-8 md:pb-20 md:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_15%,rgba(113,50,245,0.17),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl"
      >
        <span className="inline-flex rounded-full border border-[#7132f5]/40 bg-[#7132f5]/10 px-5 py-2 text-xs font-medium tracking-wide text-[#bca8ff]">
          STAKING
        </span>

        <h1 className="mt-8 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
          Stake your crypto and{" "}
          <span className="bg-gradient-to-r from-white to-[#a98aff] bg-clip-text text-transparent">
            earn rewards
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#a9a9b5] sm:text-base">
          Earn daily reward by staking your crypto. Easy, fast and reliable.
        </p>

        <Link
          href="https://app.diasporamarkets.net/register"
          className="mt-9 inline-flex rounded-md bg-[#7132f5] px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#8250f7] hover:shadow-lg hover:shadow-purple-500/20"
        >
          Get started
        </Link>
      </motion.div>
    </section>
  );
}
