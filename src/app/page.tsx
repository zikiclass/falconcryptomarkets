import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import WhyUs from "@/components/WhyUs";
import Tools from "@/components/Tools";
import Testimonials from "@/components/Testimonials";
import TradingTools from "@/components/TradingTools";
import HeroPreview from "@/components/HeroPreview";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HeroPreview />
        <Features />
        <WhyUs />
        <TradingTools />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
