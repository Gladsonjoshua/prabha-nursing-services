"use client";

import React, { useState } from "react";
import { TopContactBar } from "@/components/TopContactBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProceduresSection } from "@/components/ProceduresSection";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

export default function HomePage() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopContactBar />
      <Navbar onSelectService={setSelectedServiceId} />

      <main className="flex-1">
        <HeroSection />

        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
        />

        {/* Procedures & About Section Grid matching reference layout */}
        <section className="bg-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            <ProceduresSection />
            <AboutSection />
          </div>
        </section>

        <WhyChooseUs />

        <Testimonials />

        <ContactSection />
      </main>

      <Footer onSelectService={setSelectedServiceId} />
      <FloatingContact />
    </div>
  );
}
