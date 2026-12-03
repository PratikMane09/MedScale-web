import DirectoryExplorer from "@/components/patient/DirectoryExplorer";
import Footer from "@/components/home/Footer";

async function getHospitals() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const res = await fetch(`${baseUrl}/api/v1/hospitals?limit=50`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.hospitals ?? [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Accredited Partner Hospitals | MedScale",
  description: "Browse JCI and NABH accredited partner hospitals in India for international patient care.",
};

export default async function HospitalsPage({ searchParams }) {
  const sp = await searchParams;
  const initialSearch =
    typeof sp?.search === "string"
      ? sp.search
      : typeof sp?.city === "string"
        ? sp.city
        : "";
  const hospitals = await getHospitals();

  const items = hospitals.map((hospital) => ({
    id: hospital.id,
    category: hospital.accreditation || "Partner Hospital",
    image: hospital.imageUrl || null,
    initials: hospital.name?.slice(0, 2).toUpperCase(),
    gradient: "from-primary-600 to-primary-900",
    tag: hospital.accreditation || "Accredited Hospital",
    title: hospital.name,
    subtitle: hospital.location || "India",
    description: hospital.specialty
      ? `Center of excellence in ${hospital.specialty} with dedicated international patient services.`
      : "Multi-specialty tertiary care hospital with international patient support.",
    badges: [
      hospital.beds ? `${hospital.beds} Beds` : null,
      hospital.accreditation || null,
      hospital.successRate ? `${hospital.successRate}% Success Rate` : null,
    ].filter(Boolean),
    rating: hospital.rating ?? "4.9",
    priceLabel: "Hospital Estimate",
    priceValue: "On Request",
    primaryActionLabel: "Get Cost Estimate",
    secondaryActionLabel: "Request Call",
    consultationContext: { hospital: hospital.name },
  }));

  const categories = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));

  return (
    <div className="bg-page-bg min-h-screen flex flex-col">
      <div className="flex-1">
        <DirectoryExplorer
          title="JCI & NABH Accredited Hospitals"
          subtitle="Explore verified partner hospitals with international patient departments, translators, and transparent estimates."
          searchPlaceholder="Search hospital name, city, or accreditation..."
          items={items}
          filterCategories={categories}
          initialSearch={initialSearch}
          emptyTitle="No hospitals matched your filter"
          emptyDescription="Share your medical reports and preferred city so our coordinators can recommend the most suitable hospital."
        />
      </div>
      <Footer />
    </div>
  );
}
