"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Copy,
  ChartNoAxesCombined,
  WalletCards,
  Zap,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Portfolio management",
    description:
      "Effortlessly manage your portfolio with our intuitive and user-friendly platform.",
  },
  {
    icon: Copy,
    title: "One-click copy trading",
    description:
      "Copy the trades of experienced traders with just a single click.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Up to 100x leverage",
    description: "Maximize your trading potential with up to 100x leverage.",
  },
  {
    icon: WalletCards,
    title: "Demo Accounts",
    description:
      "Test your trading strategies with our risk-free demo account before committing your funds.",
  },
  {
    icon: Zap,
    title: "Real-time trading",
    description:
      "Experience the thrill of real-time trading with seamless execution and tight spreads.",
  },
  {
    icon: Headset,
    title: "24/7 live-chat support",
    description:
      "Access to a world-class support, ready to assist you with any questions you may have.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:px-8 lg:py-32"
    >
      {/* Subtle purple background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-20 h-72 w-96 -translate-x-1/2 -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center md:mb-16"
        >
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
            All the features you need for{" "}
            <span className="bg-gradient-to-r from-[#a88aff] to-[#7132f5] bg-clip-text text-transparent">
              profits
            </span>
          </h2>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group relative min-h-[190px]  border-border px-5 py-9 transition-colors duration-300 hover:bg-surface-secondary/50 sm:px-7"
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={23}
                    strokeWidth={1.6}
                    className="text-accent transition-transform duration-300 group-hover:scale-110"
                  />

                  <h3 className="text-base font-medium text-foreground sm:text-lg">
                    {feature.title}
                  </h3>
                </div>

                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                  {feature.description}
                </p>

                {/* Purple hover accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
