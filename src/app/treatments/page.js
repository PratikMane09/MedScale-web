import DirectoryExplorer from "@/components/patient/DirectoryExplorer";
import Footer from "@/components/home/Footer";

async function getTreatments() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const res = await fetch(`${baseUrl}/api/v1/treatments?limit=50`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.treatments ?? [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Specialized Treatments & Package Estimates | MedScale",
  description:
    "Browse specialized medical procedures—from cardiac bypass and robotic joint replacements to targeted oncology—at accredited hospitals.",
};

export default async function TreatmentsPage({ searchParams }) {
  const sp = await searchParams;
  const initialSearch = typeof sp?.search === "string" ? sp.search : "";
  const treatments = await getTreatments();

  const items = treatments.map((treatment) => {
    const specialtyName = treatment.specialty?.name ?? "Specialty";
    const specialtySlug = specialtyName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const procedureSlug =
      treatment.slug || treatment.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    return {
      id: treatment.id,
      category: specialtyName,
      image: treatment.imageUrl || null,
      initials: specialtyName.slice(0, 2).toUpperCase(),
      gradient: "from-primary-600 to-primary-800",
      tag: treatment.tag || specialtyName,
      title: treatment.name,
      subtitle: treatment.patientsCount
        ? `${treatment.patientsCount} Patients Treated`
        : "JCI & NABH Protocol",
      description: treatment.description,
      badges: [specialtyName, "Accredited Centers", "24h Opinion"],
      rating: "4.9",
      priceLabel: "Estimated Package",
      priceValue: "Free Quote",
      primaryActionLabel: "Get Cost Estimate",
      secondaryActionLabel: "Procedure Guide",
      profileHref: `/treatments/${specialtySlug}/${procedureSlug}`,
      consultationContext: { treatment: specialtyName },
    };
  });

  const categories = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));

  return (
    <div className="bg-page-bg min-h-screen flex flex-col">
      <div className="flex-1">
        <DirectoryExplorer
          title="Specialized Treatments & Packages"
          subtitle="Compare procedures, hospital protocols, and transparent package estimates across leading specialties."
          searchPlaceholder="Search procedure or specialty (e.g. Cardiac, Knee, IVF)..."
          items={items}
          filterCategories={categories}
          initialSearch={initialSearch}
          emptyTitle="No treatments matched your filter"
          emptyDescription="Tell us what procedure or diagnosis you are looking for and our medical desk will send hospital options within 24 hours."
        />
      </div>
      <Footer />
    </div>
  );
}
