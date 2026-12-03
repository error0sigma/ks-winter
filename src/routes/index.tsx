import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { EventFormatId } from "@/lib/booking";
import { HOME_FAQ_ITEMS } from "@/lib/events-content";
import { PAGE_METADATA_BY_PATH, buildJsonLdGraph } from "@/lib/seo";
import { useSiteOrigin } from "./__root";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { AboutSection } from "@/components/landing/AboutSection";
import { FormatsSection } from "@/components/landing/FormatsSection";
import { GallerySection } from "@/components/landing/GallerySection";
import { ReviewsSection } from "@/components/landing/ReviewsSection";
import { PricingFaqSection } from "@/components/landing/PricingFaqSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  const [selectedFormat, setSelectedFormat] = useState<EventFormatId>("wedding");
  const siteOrigin = useSiteOrigin();
  const homeSeo = PAGE_METADATA_BY_PATH["/"];

  const schemaGraph = buildJsonLdGraph({
    origin: siteOrigin,
    path: "/",
    title: homeSeo.title,
    description: homeSeo.description,
    breadcrumbs: [{ name: "Главная", path: "/" }],
    faqs: HOME_FAQ_ITEMS,
  });

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <FormatsSection onSelectFormat={setSelectedFormat} />
        <GallerySection />
        <ReviewsSection />
        <PricingFaqSection />
        <ContactSection selectedFormat={selectedFormat} onFormatChange={setSelectedFormat} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
    </>
  );
}
