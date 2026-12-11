import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsStrip } from "@/components/MetricsStrip";
import { AboutBento } from "@/components/AboutBento";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { CertificationsGrid } from "@/components/CertificationsGrid";
import { ServicesRateCard } from "@/components/ServicesRateCard";
import { TrustedMarquee } from "@/components/TrustedMarquee";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen cyber-grid">
      <Navbar />
      <main>
        <Hero />
        <MetricsStrip />
        <AboutBento />
        <SkillsMatrix />
        <ProjectsShowcase />
        <CertificationsGrid />
        <ServicesRateCard />
        <TrustedMarquee />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
