"use client";

import { motion } from "framer-motion";
import { Headphones } from "lucide-react";

export default function HelpCenterHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background px-5 pb-14 pt-32 text-foreground transition-colors duration-300 sm:px-8 md:pb-16 md:pt-40">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-96 w-[650px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl text-center"
      >
        <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
          <Headphones size={27} />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Falcon Support
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Help <span className="text-accent">Center</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted sm:text-base">
          Got questions? Find helpful information and answers to common
          questions about trading, investments and using our platform.
        </p>
      </motion.div>
    </section>
  );
}
