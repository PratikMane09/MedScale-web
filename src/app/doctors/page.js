import DirectoryExplorer from "@/components/patient/DirectoryExplorer";
import Footer from "@/components/home/Footer";
import { formatCurrency } from "@/lib/utils/currency";

async function getDoctors() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const res = await fetch(`${baseUrl}/api/v1/doctors?limit=50`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.doctors ?? [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Senior Specialists & Surgeons | MedScale",
  description: "Connect with internationally recognized surgeons and specialists across India.",
};

export default async function DoctorsPage({ searchParams }) {
  const sp = await searchParams;
  const initialSearch = typeof sp?.search === "string" ? sp.search : "";
  const doctors = await getDoctors();

  const items = doctors.map((doc) => {
    const initials = doc.name
      ?.split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    const hospitalName = doc.hospital?.name ?? "Partner Hospital";
    const specialtySlug = (doc.specialty || "specialist")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    const doctorSlug = (doc.name || "doctor")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    return {
      id: doc.id,
      category: doc.specialty || "Specialist",
      image: doc.imageUrl || null,
      initials,
      gradient: "from-primary-600 to-primary-800",
      tag: doc.experience ? `${doc.experience} Yrs Exp.` : "Senior Consultant",
      title: doc.name,
      subtitle: hospitalName,
      description: `${doc.specialty || "Specialist"} consultant providing pre-travel video evaluations and surgical care.`,
      badges: [
        doc.specialty,
        hospitalName,
        doc.experience ? `${doc.experience}+ Years Experience` : null,
      ].filter(Boolean),
      rating: doc.rating ?? "4.9",
      priceLabel: "Video / In-Person Consult",
      priceValue: doc.fee ? formatCurrency(doc.fee, doc.currency) : "Free First Opinion",
      primaryActionLabel: "Book Consult",
      secondaryActionLabel: "Doctor Profile",
      profileHref: `/doctors/${specialtySlug}/${doctorSlug}`,
      consultationContext: {
        doctor: `${doc.name} (${doc.specialty || "Specialist"})`,
        hospital: hospitalName,
      },
    };
  });

  const categories = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));

  return (
    <div className="bg-page-bg min-h-screen flex flex-col">
      <div className="flex-1">
        <DirectoryExplorer
          title="Senior Specialists & Surgeons"
          subtitle="Request a direct medical opinion or video consultation with verified department heads."
          searchPlaceholder="Search doctor name, specialty, or hospital..."
          items={items}
          filterCategories={categories}
          initialSearch={initialSearch}
          emptyTitle="No specialists matched your filter"
          emptyDescription="Submit your diagnosis or reports and our clinical team will match you with the right specialist."
        />
      </div>
      <Footer />
    </div>
  );
}
