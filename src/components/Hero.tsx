"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { site } from "@/lib/site";
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Background video */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          style={{
            maskImage: "linear-gradient(to bottom, black 30%, transparent 85%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 30%, transparent 85%)",
          }}
        >
          <source src="/assets/video/bg-video.mp4" type="video/mp4" />
        </video>

        {/* Theme-aware background lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,rgba(113,50,245,0.13),transparent_55%)]" />

        {/* Light mode subtle overlay */}
        <div className="absolute inset-0 bg-white/0 dark:bg-black/10" />
      </div>

      {/* Hero content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 pb-20 pt-24 text-center sm:px-8 md:pt-32"
      >
        {/* Animated Trading Platform badge */}
        <motion.div variants={itemVariants}>
          <div className="relative flex items-center justify-center rounded-full border border-accent/30 bg-accent/5 p-[1px]">
            <svg
              className="absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 220 42"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="218"
                height="40"
                rx="20"
                fill="none"
                stroke="rgba(168,153,255,0.65)"
                strokeWidth="1"
                strokeDasharray="6 8"
                className="hero-rotating-border"
              />
            </svg>

            <span className="relative rounded-full px-5 py-2 text-[11px] font-medium tracking-wide text-accent">
              Trading Platform
            </span>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={itemVariants}
          className="mt-9 max-w-[500px] text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-foreground"
        >
          Upgrade the{" "}
          <span className="inline-block bg-gradient-to-r from-foreground via-accent/80 to-accent bg-clip-text text-transparent">
            way you trade
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="mt-7 max-w-[570px] text-[15px] leading-[1.9] text-muted sm:text-[17px]"
        >
          Diaspora Markets blends advanced power with simplicity, offering
          strong security, 24/7 support, and an intuitive trading platform.
        </motion.p>

        {/* CTA */}
        <motion.div
          variants={itemVariants}
          className="mt-9 flex items-center justify-center"
        >
          <Link
            href={site.links.register}
            className="group relative inline-flex min-w-[150px] items-center justify-center overflow-hidden rounded-md bg-accent px-7 py-[15px] text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-1 hover:opacity-90 hover:shadow-[0_10px_40px_rgba(113,50,245,0.28)]"
          >
            <span className="relative z-10">Get started</span>

            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </Link>
        </motion.div>

        {/* Platform preview images */}

        {/* Platform preview images */}
        <motion.div
          variants={itemVariants}
          className="relative mx-auto mt-16 w-full max-w-[1120px] overflow-hidden rounded-xl bg-black dark:bg-transparent sm:mt-20"
        >
          {/* Purple glow behind preview */}
          <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[220px] w-[75%] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />

          {/* Desktop preview */}
          <motion.img
            src="/assets/imgs/desktop-preview.png"
            alt="Diaspora Markets trading platform desktop preview"
            className="hidden h-auto w-full bg-black object-contain dark:bg-transparent md:block"
            initial={{ opacity: 0, y: 45, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1.1,
              delay: 0.9,
              ease: "easeOut",
            }}
          />

          {/* Mobile preview */}
          <motion.img
            src="/assets/imgs/mobile-preview.png"
            alt="Diaspora Markets trading platform mobile preview"
            className="mx-auto block h-auto w-full max-w-[420px] bg-black object-contain dark:bg-transparent md:hidden"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.9,
              ease: "easeOut",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
