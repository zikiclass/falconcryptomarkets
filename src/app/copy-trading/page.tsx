import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import CopyTradingHero from "@/components/copy-trading/CopyTradingHero";
import CopyTradingSteps from "@/components/copy-trading/CopyTradingSteps";
import CopyTradingBenefits from "@/components/copy-trading/CopyTradingBenefits";
import CopyTradingCTA from "@/components/copy-trading/CopyTradingCTA";
import CopyTradingFAQ from "@/components/copy-trading/CopyTradingFAQ";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Copy Trading | ${site.name}`,
  description:
    "Explore copy trading on Falcon Crypto Markets. Review trading strategies and discover the available copy-trading features.",
};

export default function CopyTradingPage() {
  return (
    <>
      <Header />

      <main>
        <CopyTradingHero />
        <CopyTradingSteps />
        <CopyTradingBenefits />
        <CopyTradingCTA />
        <CopyTradingFAQ />
      </main>

      <Footer />
    </>
  );
}
