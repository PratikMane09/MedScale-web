import React from "react";
import ClinicalDetailLayout from "@/components/patient/ClinicalDetailLayout";
import Footer from "@/components/home/Footer";

function formatSlug(str = "") {
  return str.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

export async function generateMetadata({ params }) {
  const { specialty, "symptom-or-disease": condition } = await params;
  const displayTitle = formatSlug(condition);
  const displaySpecialty = formatSlug(specialty);
  return {
    title: `${displayTitle} Treatment & Cost in India | MedScale`,
    description: `Explore ${displayTitle} treatment options, specialist ${displaySpecialty} doctors, and accredited hospital packages in India.`,
  };
}

export default async function ConditionPage({ params }) {
  const { specialty, "symptom-or-disease": condition } = await params;
  const displayTitle = formatSlug(condition);
  const displaySpecialty = formatSlug(specialty);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: `${displayTitle} Treatment | MedScale`,
    about: {
      "@type": "MedicalCondition",
      name: displayTitle,
      associatedAnatomy: { "@type": "AnatomicalStructure", name: displaySpecialty },
    },
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="flex-1">
        <ClinicalDetailLayout
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Treatments", href: "/treatments" },
            { label: displaySpecialty, href: `/treatments?search=${encodeURIComponent(displaySpecialty)}` },
            { label: displayTitle },
          ]}
          eyebrow={`${displaySpecialty} Care Guide`}
          title={`${displayTitle} Treatment in India`}
          subtitle={`Compare treatment approaches, senior ${displaySpecialty} specialists, and all-inclusive hospital packages for ${displayTitle}.`}
          highlights={[
            { label: "Opinion Turnaround", value: "24 Hours" },
            { label: "Typical Savings", value: "60% – 85%" },
            { label: "Hospital Standard", value: "JCI & NABH" },
            { label: "Visa Assistance", value: "Included" },
          ]}
          overviewParagraphs={[
            `Patients traveling for ${displayTitle} receive a multidisciplinary evaluation from senior ${displaySpecialty} specialists prior to departure. Before booking flights, your medical reports are reviewed so you know the recommended clinical protocol, expected hospital stay, and itemized cost.`,
            `MedScale coordinates directly with accredited hospitals across New Delhi, Gurugram, Chennai, Mumbai, and Bengaluru—ensuring transparent billing directly with the hospital and dedicated on-ground support.`,
          ]}
          inclusions={[
            "Pre-travel video or written opinion from senior specialist",
            "Itemized treatment estimate before travel",
            "Official hospital Medical Visa invitation letter",
            "Airport pickup, drop-off & local language interpreter",
            "Post-discharge recovery guidance & follow-up calls",
            "Zero platform service fee charged to patients",
          ]}
          faqs={[
            {
              q: `How do I get a treatment plan for ${displayTitle}?`,
              a: "Click 'Send Reports & Get Quote' and attach your latest scans, lab results, or doctor notes. Within 24 hours, you receive 2–3 hospital treatment plans with transparent pricing.",
            },
            {
              q: "How long will I need to stay in India?",
              a: "Stay duration depends on whether your doctor recommends surgical or non-surgical management. Most planned procedures require 7 to 14 days including initial evaluation and post-op clearance.",
            },
          ]}
          ctaSubject={`Free Opinion for ${displayTitle}`}
          defaultTreatment={displaySpecialty}
        />
      </div>
      <Footer />
    </div>
  );
}
