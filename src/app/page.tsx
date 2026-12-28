import React from "react";
import { PortfolioMenu } from "@/components/PortfolioMenu";
import { HeroSection } from "@/components/HeroSection";
import { BeginningSection } from "@/components/BeginningSection";
import { DeveloperSection } from "@/components/DeveloperSection";
import { BuilderSection } from "@/components/BuilderSection";
import { ToolkitSection } from "@/components/ToolkitSection";
import { WhatsNextSection } from "@/components/WhatsNextSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full">
      <PortfolioMenu />
      <main className="w-full">
        <HeroSection />
        <BeginningSection />
        <DeveloperSection />
        <BuilderSection />
        <ToolkitSection />
        <WhatsNextSection />
        <ContactSection />
      </main>
    </div>
  );
}
