import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import ContactHero from "@/components/contact/ContactHero";
import ContactOptions from "@/components/contact/ContactOptions";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact Us | ${site.name}`,
  description: `Contact ${site.name} for customer support, questions and assistance.`,
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      <ContactHero />
      <ContactOptions />

      <Footer />
    </main>
  );
}
