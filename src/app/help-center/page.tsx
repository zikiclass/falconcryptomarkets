import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import HelpCenterHero from "@/components/help-center/HelpCenterHero";
import HelpCenterFAQ from "@/components/help-center/HelpCenterFAQ";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Help Center | ${site.name}`,
  description: `Find answers to common questions about trading, crypto, stocks, staking and real estate on ${site.name}.`,
};

export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      <HelpCenterHero />
      <HelpCenterFAQ />

      <Footer />
    </main>
  );
}
