import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import StakingHero from "@/components/staking/StakingHero";
import StakingSteps from "@/components/staking/StakingSteps";
import StakingPreview from "@/components/staking/StakingPreview";

export const metadata: Metadata = {
  title: "Crypto Staking | Diaspora Markets",
  description:
    "Stake eligible crypto assets and earn rewards with Diaspora Markets.",
};

export default function StakingPage() {
  return (
    <>
      <Header />

      <main>
        <StakingHero />
        <StakingSteps />
        <StakingPreview />
      </main>

      <Footer />
    </>
  );
}
