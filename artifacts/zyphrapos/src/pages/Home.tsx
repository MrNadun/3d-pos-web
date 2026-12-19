import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CapabilityStrip } from "@/components/CapabilityStrip";
import { ProblemSection } from "@/components/ProblemSection";
import { TransactionStorySection } from "@/components/TransactionStorySection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { IndustrySolutionsSection } from "@/components/IndustrySolutionsSection";
import { WhatsAppSection } from "@/components/WhatsAppSection";
import { AIInsightsSection } from "@/components/AIInsightsSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { PricingSection } from "@/components/PricingSection";
import { SupportTrainingSection } from "@/components/SupportTrainingSection";
import { SystemRequirementsSection } from "@/components/SystemRequirementsSection";
import { LiveDemoSection } from "@/components/LiveDemoSection";
import { Footer } from "@/components/Footer";
import { WorldBackdrop } from "@/components/world/WorldBackdrop";

export function Home() {
  return (
    <div className="world-page min-h-screen bg-[#050505] text-foreground font-sans selection:bg-[#00AEEF]/30">
      <WorldBackdrop />
      <Navbar />
      <main id="main-content" className="relative z-[1]">
        <HeroSection />
        <CapabilityStrip />
        <ProblemSection />
        <TransactionStorySection />
        <FeaturesSection />
        <IndustrySolutionsSection />
        <WhatsAppSection />
        <AIInsightsSection />
        <ComparisonSection />
        <PricingSection />
        <SupportTrainingSection />
        <SystemRequirementsSection />
        <LiveDemoSection />
      </main>
      <Footer />
    </div>
  );
}
