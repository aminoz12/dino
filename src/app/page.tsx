"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/seo";
import { UrgencyBar } from "@/components/UrgencyBar";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationJsonLd()]} />
      <Navbar />
      <UrgencyBar />
      <main className="flex-1 pb-16 md:pb-0">
        <Hero />
        <Pricing />
        <Reviews />
        <FAQ />
        <NewsletterSection />
      </main>
      <Footer />
      <CartDrawer />
      <StickyMobileCTA />
    </>
  );
}
