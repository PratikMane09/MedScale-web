import React from "react";
import HeroSection from "@/components/home/HeroSection";
import CredibilityStrip from "@/components/home/CredibilityStrip";
import TreatmentsSection from "@/components/home/TreatmentsSection";
import CostComparisonSection from "@/components/home/CostComparisonSection";
import HospitalsSection from "@/components/home/HospitalsSection";
import DoctorsSection from "@/components/home/DoctorsSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTABanner from "@/components/home/CTABanner";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <CredibilityStrip />
      <TreatmentsSection />
      <CostComparisonSection />
      <HospitalsSection />
      <DoctorsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTABanner />
      <Footer />
    </div>
  );
}
