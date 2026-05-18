import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { Contacts } from "@/components/sections/Contacts";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { MobileCTA } from "@/components/ui/MobileCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <HowItWorks />
        <Reviews />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCTA />
    </>
  );
}
