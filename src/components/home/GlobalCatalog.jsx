import React from "react";
import Image from "next/image";
import { Star, Shield, ArrowRight } from "lucide-react";
import { UsdPrice } from "@/components/patient/CurrencyProvider";

// In a real app, this would be fetched server-side from a database
async function getTopTreatments() {
  return [
    {
      id: "cardiac",
      title: "Cardiac Surgery",
      specialist: "Dr. Arvind Kumar",
      hospital: "Apollo Heart Institute",
      successRate: "99.2%",
      image: "/treatment_cardiology.png",
      price: "$6,500",
      originalPrice: "$45,000",
      rating: 4.9,
      reviews: 124,
    },
    {
      id: "ortho",
      title: "Robotic Knee Replacement",
      specialist: "Dr. Sneha Patil",
      hospital: "Manipal Orthopedics",
      successRate: "98.5%",
      image: "/treatment_orthopedic.png",
      price: "$4,200",
      originalPrice: "$28,000",
      rating: 4.8,
      reviews: 89,
    },
    {
      id: "oncology",
      title: "Advanced Oncology",
      specialist: "Dr. Rajesh Verma",
      hospital: "Fortis Cancer Center",
      successRate: "96.4%",
      image: "/treatment_oncology.png",
      price: "$8,500",
      originalPrice: "$65,000",
      rating: 5.0,
      reviews: 215,
    },
    {
      id: "neuro",
      title: "Neurosurgery",
      specialist: "Dr. Anita Desai",
      hospital: "Max Super Specialty",
      successRate: "97.8%",
      image: "/treatment_neurology.png",
      price: "$9,500",
      originalPrice: "$80,000",
      rating: 4.9,
      reviews: 156,
    },
  ];
}

export default async function GlobalCatalog() {
  const treatments = await getTopTreatments();

  return (
    <section className="w-full py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Live Global Catalog
            </h2>
            <p className="text-lg text-gray-600">
              Lightning-fast and highly transparent. Browse verified surgeons, true clinical outcomes, and upfront pricing before you even create an account.
            </p>
          </div>
          <button className="flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-800 transition-colors shrink-0">
            View All Treatments <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment) => (
            <div
              key={treatment.id}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:shadow-primary-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Image Header */}
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <Image
                  src={treatment.image}
                  alt={treatment.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-gray-900 shadow-sm">
                  <Star size={12} className="text-yellow-500 fill-yellow-500" />
                  {treatment.rating} ({treatment.reviews})
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight">
                    {treatment.title}
                  </h3>
                </div>
                
                <p className="text-sm text-gray-600 font-medium mb-1">{treatment.specialist}</p>
                <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                  <Shield size={12} className="text-primary-500" />
                  {treatment.hospital}
                </p>
                
                <div className="mb-6 bg-green-50 rounded-lg p-3 border border-green-100 mt-auto">
                  <p className="text-xs text-green-800 font-semibold mb-1">Clinical Success Rate</p>
                  <p className="text-xl font-bold text-green-700">{treatment.successRate}</p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-500 font-medium mb-1">All-Inclusive Escrow Packages From</p>
                  <div className="flex items-end gap-2">
                    <span className="text-2xl font-extrabold text-gray-900"><UsdPrice value={treatment.price} /></span>
                    <span className="text-sm text-gray-400 line-through mb-1">US: <UsdPrice value={treatment.originalPrice} /></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
