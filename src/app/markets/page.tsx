import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import MarketsHero from "@/components/markets/MarketsHero";
import MarketsTable from "@/components/markets/MarketsTable";

export const metadata: Metadata = {
  title: "Markets | Diaspora Markets",
  description:
    "Explore supported cryptocurrency, stock and ETF markets on Diaspora Markets.",
};

export default function MarketsPage() {
  return (
    <>
      <Header />

      <main>
        <MarketsHero />
        <MarketsTable />
      </main>

      <Footer />
    </>
  );
}
