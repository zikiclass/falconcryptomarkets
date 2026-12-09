import type { Metadata } from "next";
import { site } from "@/lib/site";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import StocksHero from "@/components/stocks/StocksHero";
import StocksIntro from "@/components/stocks/StocksIntro";
import StocksBenefits from "@/components/stocks/StocksBenefits";
import StocksShowcase from "@/components/stocks/StocksShowcase";
import StocksFAQ from "@/components/stocks/StocksFAQ";

export const metadata: Metadata = {
  title: `Stocks & ETFs | ${site.name}`,
  description:
    "Explore stocks and ETFs through Falcon Crypto Markets. Discover global companies and follow stock market activity.",
};

export default function StocksPage() {
  return (
    <>
      <Header />

      <main>
        <StocksHero />
        <StocksIntro />
        <StocksBenefits />
        <StocksShowcase />
        <StocksFAQ />
      </main>

      <Footer />
    </>
  );
}
