import React from "react";
import ClinicalDetailLayout from "@/components/patient/ClinicalDetailLayout";
import Footer from "@/components/home/Footer";

function formatSlug(str = "") {
  return str.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

export async function generateMetadata({ params }) {
  const { country, city, specialty } = await params;
  const displayCountry = formatSlug(country);
  const displayCity = formatSlug(city);
  const displaySpecialty = formatSlug(specialty);
  return {
    title: `Top ${displaySpecialty} Hospitals in ${displayCity}, ${displayCountry} | MedScale`,
    description: `Compare JCI & NABH accredited ${displaySpecialty} hospitals in ${displayCity}, ${displayCountry} with transparent treatment estimates.`,
  };
}

export default async function HospitalPage({ params }) {
  const { country, city, specialty } = await params;
  const displayCountry = formatSlug(country);
  const displayCity = formatSlug(city);
  const displaySpecialty = formatSlug(specialty);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: `Top ${displaySpecialty} Hospitals in ${displayCity}, ${displayCountry}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: displayCity,
      addressCountry: displayCountry,
    },
    medicalSpecialty: displaySpecialty,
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
            { label: "Hospitals", href: "/hospitals" },
            { label: `${displayCity}, ${displayCountry}` },
            { label: displaySpecialty },
          ]}
          eyebrow={`${displayCity} Medical Hub`}
          title={`Top ${displaySpecialty} Hospitals in ${displayCity}, ${displayCountry}`}
          subtitle={`Connect with JCI and NABH accredited ${displaySpecialty} centers in ${displayCity} offering dedicated international patient services.`}
          highlights={[
            { label: "Destination", value: `${displayCity}, ${displayCountry}` },
            { label: "Specialty Focus", value: displaySpecialty },
            { label: "Accreditation", value: "JCI / NABH" },
            { label: "Airport Pickup", value: "Complimentary" },
          ]}
          overviewParagraphs={[
            `${displayCity} is a leading medical travel destination in ${displayCountry}, offering high-volume tertiary hospitals equipped with international patient lounges, dedicated visa desks, and multilingual care coordinators.`,
            `Share your clinical summary to compare treatment estimates and specialist availability across our accredited ${displaySpecialty} partner hospitals in ${displayCity}.`,
          ]}
          inclusions={[
            "Side-by-side treatment estimates from accredited hospitals",
            "Official Medical Visa invitation letter from the chosen hospital",
            "Complimentary airport pickup and drop-off",
            "Nearby recovery hotel & serviced apartment coordination",
          ]}
          faqs={[
            {
              q: `How quickly can admission be scheduled in ${displayCity}?`,
              a: "Most partner hospitals schedule outpatient evaluations within 48 hours of arrival once medical reports and visa clearances are ready.",
            },
          ]}
          ctaSubject={`${displaySpecialty} Hospitals in ${displayCity}`}
          defaultTreatment={displaySpecialty}
        />
      </div>
      <Footer />
    </div>
  );
}
