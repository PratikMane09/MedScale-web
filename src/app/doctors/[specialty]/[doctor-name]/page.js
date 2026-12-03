import React from "react";
import ClinicalDetailLayout from "@/components/patient/ClinicalDetailLayout";
import Footer from "@/components/home/Footer";

function formatSlug(str = "") {
  return str.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

export async function generateMetadata({ params }) {
  const { specialty, "doctor-name": doctorName } = await params;
  const displayDoctorName = formatSlug(doctorName);
  const displaySpecialty = formatSlug(specialty);
  return {
    title: `${displayDoctorName} — ${displaySpecialty} Specialist | MedScale`,
    description: `Request a video consultation or medical opinion from ${displayDoctorName}, ${displaySpecialty} specialist.`,
  };
}

export default async function DoctorPage({ params }) {
  const { specialty, "doctor-name": doctorName } = await params;
  const displaySpecialty = formatSlug(specialty);
  const displayDoctorName = formatSlug(doctorName);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: displayDoctorName,
    medicalSpecialty: displaySpecialty,
    url: `https://medscale.com/doctors/${specialty}/${doctorName}`,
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
            { label: "Doctors", href: "/doctors" },
            { label: displaySpecialty, href: `/doctors?search=${encodeURIComponent(displaySpecialty)}` },
            { label: displayDoctorName },
          ]}
          eyebrow={`${displaySpecialty} Consultant`}
          title={displayDoctorName}
          subtitle={`Senior ${displaySpecialty} specialist available for pre-travel medical report evaluations, second opinions, and scheduled procedures.`}
          highlights={[
            { label: "Specialty", value: displaySpecialty },
            { label: "Opinion Turnaround", value: "24 Hours" },
            { label: "Video Consult", value: "Available" },
            { label: "Patient Rating", value: "4.9 / 5.0" },
          ]}
          overviewParagraphs={[
            `${displayDoctorName} works with multidisciplinary clinical teams at JCI and NABH accredited partner hospitals to manage complex ${displaySpecialty} cases for domestic and international patients.`,
            `Before traveling, patients can share scans and medical summaries through MedScale to receive a personalized opinion on surgical suitability, expected recovery time, and total hospital package cost.`,
          ]}
          inclusions={[
            "Pre-travel evaluation of MRI, CT, pathology, and clinical notes",
            "Live video consultation prior to medical visa application",
            "Priority OPD & surgical scheduling upon arrival",
            "Dedicated care coordinator and language interpreter",
          ]}
          faqs={[
            {
              q: `Can I speak with ${displayDoctorName} before booking my flight?`,
              a: "Yes. Share your medical reports using the form on this page and our coordinator will schedule a pre-travel video evaluation or written clinical opinion.",
            },
          ]}
          ctaSubject={`Book Opinion with ${displayDoctorName}`}
          defaultTreatment={displaySpecialty}
        />
      </div>
      <Footer />
    </div>
  );
}
