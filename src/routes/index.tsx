import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { DueDiligenceFeatures } from "@/components/landing/DueDiligenceFeatures";
import { FinalCta } from "@/components/landing/FinalCta";
import { FinalReportPreview } from "@/components/landing/FinalReportPreview";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { PropertySearch } from "@/components/landing/PropertySearch";
import { RegistryMarquee } from "@/components/landing/RegistryMarquee";
import { SampleReportModal } from "@/components/landing/SampleReportModal";
import { Workflow } from "@/components/landing/Workflow";

const TITLE = "Bhoomi Verify — AI Property Due Diligence Before You Buy";
const DESCRIPTION =
  "Autonomous AI agents audit ownership, 30-year deed continuity, encumbrances, litigation, and RERA compliance before you buy.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  const [reportModalOpen, setReportModalOpen] = useState(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      {/* 1. Compact Navbar */}
      <Navbar />

      <main id="main">
        {/* 2. Hero Section: Headline, Short Description & Property Visual */}
        <Hero onOpenReport={() => setReportModalOpen(true)} />

        {/* 2b. Verified Registry Trust Marquee */}
        <RegistryMarquee />

        {/* 3. Search Section: Focused Property Search Console & Match Card */}
        <PropertySearch onOpenReport={() => setReportModalOpen(true)} />

        {/* 4. Concise 4-Step Verification Workflow */}
        <Workflow />

        {/* 5. Key Due Diligence Features (Clean Compact Cards) */}
        <DueDiligenceFeatures />

        {/* 6. Compact Final Report Dossier Preview */}
        <FinalReportPreview onOpenReport={() => setReportModalOpen(true)} />

        {/* 7. Clear Call-to-Action */}
        <FinalCta onOpenReport={() => setReportModalOpen(true)} />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Evidence-Backed Sample Report Modal */}
      <SampleReportModal
        open={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />
    </>
  );
}
