"use client";

import { motion } from "framer-motion";

export default function StakingPreview() {
  return (
    <section className="relative overflow-hidden bg-background px-5 pb-24 pt-12 text-foreground transition-colors duration-300 sm:px-8 md:pb-32">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Your investment dashboard
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          All in one intuitive and easy to use platform
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-12 max-w-[1050px]"
        >
          {/* Purple glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[110px]" />

          {/* Desktop preview */}
          <img
            src="/assets/imgs/desktop-preview.png"
            alt="Diaspora Markets trading dashboard"
            loading="lazy"
            className="relative hidden h-auto w-full rounded-xl border border-border bg-black shadow-2xl dark:bg-transparent md:block"
          />

          {/* Mobile preview */}
          <img
            src="/assets/imgs/mobile-preview.png"
            alt="Diaspora Markets mobile dashboard"
            loading="lazy"
            className="relative mx-auto block h-auto w-full max-w-[380px] bg-black dark:bg-transparent md:hidden"
          />
        </motion.div>
      </div>
    </section>
  );
}
