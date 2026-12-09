import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import RealEstateHero from "@/components/real-estate/RealEstateHero";
import RealEstateIntro from "@/components/real-estate/RealEstateIntro";
import RealEstateBenefits from "@/components/real-estate/RealEstateBenefits";
import RealEstateFAQ from "@/components/real-estate/RealEstateFAQ";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Real Estate | ${site.name}`,
  description:
    "Explore real-estate investment opportunities and learn about property investing.",
};

export default function RealEstatePage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      <RealEstateHero />
      <RealEstateIntro />
      <RealEstateBenefits />
      <RealEstateFAQ />

      <Footer />
    </main>
  );
}
