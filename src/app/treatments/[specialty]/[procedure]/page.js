import React from "react";
import ClinicalDetailLayout from "@/components/patient/ClinicalDetailLayout";
import Footer from "@/components/home/Footer";

function formatSlug(str = "") {
  return str.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

export async function generateMetadata({ params }) {
  const { specialty, procedure } = await params;
  const displayProcedure = formatSlug(procedure);
  const displaySpecialty = formatSlug(specialty);
  return {
    title: `${displayProcedure} Cost, Hospitals & Surgeons | MedScale`,
    description: `Compare ${displayProcedure} package costs in India vs US/UK, hospital stay timelines, and top ${displaySpecialty} surgeons.`,
  };
}

export default async function TreatmentPage({ params }) {
  const { specialty, procedure } = await params;
  const displayProcedure = formatSlug(procedure);
  const displaySpecialty = formatSlug(specialty);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: `${displayProcedure} | MedScale`,
    about: {
      "@type": "MedicalProcedure",
      name: displayProcedure,
      procedureType: "SurgicalProcedure",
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
            { label: displayProcedure },
          ]}
          eyebrow={`${displaySpecialty} Procedure`}
          title={`${displayProcedure} in India`}
          subtitle={`Review indicative package pricing, hospital stay duration, and accredited ${displaySpecialty} centers offering ${displayProcedure}.`}
          highlights={[
            { label: "Typical India Cost", value: "$4,200 – $8,500" },
            { label: "Hospital Stay", value: "5 – 8 Days" },
            { label: "Accreditation", value: "JCI & NABH" },
            { label: "Estimated Savings", value: "Up to 80%" },
          ]}
          overviewParagraphs={[
            `${displayProcedure} at MedScale partner hospitals is performed by high-volume ${displaySpecialty} teams using internationally standardized protocols, modern ICU backup, and minimally invasive or robotic options where clinically appropriate.`,
            `Send your recent diagnostic reports to receive an itemized hospital estimate covering surgeon fees, operating room charges, inpatient room, standard medications, and post-operative follow-up.`,
          ]}
          inclusions={[
            "Surgeon, anesthesiologist & operating theater charges",
            "Private hospital room & nursing care",
            "Routine pre-op diagnostics & inpatient consumables",
            "Medical Visa invitation letter & airport transfers",
            "Dedicated international patient coordinator",
            "Post-discharge teleconsultation with your surgeon",
          ]}
          costComparison={[
            { country: "India (JCI / NABH Accredited)", cost: "$4,200 – $8,500", wait: "Under 7 days" },
            { country: "United Kingdom (Private)", cost: "$21,000 – $42,000", wait: "4 – 16 weeks" },
            { country: "United States", cost: "$38,000 – $95,000", wait: "Varies by insurer" },
          ]}
          faqs={[
            {
              q: `Are package prices for ${displayProcedure} fixed before arrival?`,
              a: "Once our partner specialist reviews your clinical reports, the hospital issues a written indicative estimate. Any variation only occurs if unforeseen clinical comorbidities require extended ICU stay or additional implants.",
            },
            {
              q: "Do I pay MedScale or the hospital directly?",
              a: "You pay the hospital directly upon admission. MedScale charges zero service fee to patients for coordination, opinions, or visa letters.",
            },
          ]}
          ctaSubject={`Package Quote: ${displayProcedure}`}
          defaultTreatment={displaySpecialty}
        />
      </div>
      <Footer />
    </div>
  );
}
