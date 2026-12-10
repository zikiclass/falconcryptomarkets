"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2 } from "lucide-react";
import { site } from "@/lib/site";

export default function RealEstateHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background px-5 pb-24 pt-28 text-foreground transition-colors duration-300 sm:px-8 md:pb-32 md:pt-36">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent/[0.07] blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <Building2 size={15} />
            Real estate
          </div>

          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            A new way to invest in{" "}
            <span className="text-accent">real estate.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-muted sm:text-base">
            Explore a more accessible approach to real-estate investing.
            Discover opportunities designed to help you build and diversify your
            investment portfolio.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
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

            <span className="text-xs text-muted">
              Explore real-estate opportunities
            </span>
          </div>
        </motion.div>

        {/* Decorative property visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="absolute inset-8 rounded-full bg-accent/20 blur-[90px]" />

          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface-secondary via-surface to-background p-5 shadow-2xl sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted">Investment category</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Real estate
                </p>
              </div>

              <div className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[10px] text-accent">
                PROPERTY INVESTING
              </div>
            </div>

            <div className="relative flex h-[260px] items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#30234d] to-[#11101a] sm:h-[300px]">
              <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_50%_20%,rgba(113,50,245,0.35),transparent_65%)]" />

              {/* Building illustration */}
              <div className="relative flex h-[78%] w-[72%] items-end justify-center gap-2">
                <div className="h-[68%] w-[24%] border border-white/10 bg-gradient-to-b from-[#5c4388] to-[#211b31] shadow-xl">
                  <div className="grid grid-cols-2 gap-2 p-2">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className="h-5 bg-[#b99cff]/40" />
                    ))}
                  </div>
                </div>

                <div className="h-full w-[34%] border border-white/10 bg-gradient-to-b from-[#8264b9] to-[#292039] shadow-xl">
                  <div className="grid grid-cols-2 gap-2 p-3">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="h-5 bg-[#d6c4ff]/50" />
                    ))}
                  </div>
                </div>

                <div className="h-[58%] w-[23%] border border-white/10 bg-gradient-to-b from-[#4e3978] to-[#1b1728] shadow-xl">
                  <div className="grid grid-cols-2 gap-2 p-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="h-5 bg-[#b99cff]/40" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-border bg-surface-secondary p-4">
              <div>
                <p className="text-xs text-muted">Build your portfolio</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  Explore property investments
                </p>
              </div>

              <Building2 className="text-accent" size={25} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
