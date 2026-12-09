import type { Metadata } from "next";
import { site } from "@/lib/site";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import CryptoHero from "@/components/crypto/CryptoHero";
import CryptoIntro from "@/components/crypto/CryptoIntro";
import CryptoBenefits from "@/components/crypto/CryptoBenefits";
import CryptoFAQ from "@/components/crypto/CryptoFAQ";

export const metadata: Metadata = {
  title: `Crypto Trading | ${site.name}`,
  description:
    "Explore cryptocurrency markets and discover digital asset trading with Falcon Crypto Markets.",
};

export default function CryptoPage() {
  return (
    <>
      <Header />

      <main>
        <CryptoHero />
        <CryptoIntro />
        <CryptoBenefits />
        <CryptoFAQ />
      </main>

      <Footer />
    </>
  );
}
