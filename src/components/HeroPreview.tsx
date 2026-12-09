"use client";

import { motion } from "framer-motion";

export default function HeroPreview() {
  return (
    <section className="relative overflow-hidden bg-black px-4 pb-20 pt-10 sm:px-6 lg:pb-28">
      {/* Purple background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-[700px] -translate-x-1/2 rounded-full bg-[#7132f5]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Desktop dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto max-w-[1100px]"
        >
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101010] shadow-[0_30px_100px_rgba(113,50,245,0.15)]">
            <img
              src="/assets/imgs/desktop-preview.png"
              alt="Diaspora Markets desktop trading dashboard"
              className="block h-auto w-full"
            />
          </div>

          {/* Mobile dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: 30 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="absolute -bottom-10 right-[-10px] w-[22%] min-w-[120px] max-w-[230px] sm:right-[-25px] md:-bottom-16 md:right-[-35px]"
          >
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-[#101010] shadow-2xl">
              <img
                src="/assets/imgs/mobile-preview.png"
                alt="Diaspora Markets mobile trading dashboard"
                className="block h-auto w-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
