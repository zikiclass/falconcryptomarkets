import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import AboutHero from "@/components/about/AboutHero";
import AboutMission from "@/components/about/AboutMission";
import AboutAdvantages from "@/components/about/AboutAdvantages";
import AboutValues from "@/components/about/AboutValues";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About Us | ${site.name}`,
  description:
    "Discover our mission, vision and commitment to a transparent financial trading experience.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      <AboutHero />
      <AboutMission />
      <AboutAdvantages />
      <AboutValues />

      <Footer />
    </main>
  );
}
