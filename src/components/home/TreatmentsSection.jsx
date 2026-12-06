"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope, HeartPulse, Bone, Brain, Activity, Baby } from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";
import { useCurrency } from "@/components/patient/CurrencyProvider";

const SPECIALTY_CARDS = [
  {
    id: "cardiology",
    name: "Cardiac Surgery",
    procedureHref: "/treatments/cardiology/coronary-artery-bypass",
    img: "/treatment_cardiology.png",
    icon: HeartPulse,
    startingPrice: "$4,800",
    usPrice: "$95,000",
    procedures: "Bypass (CABG), Valve Replacement, TAVR, Pediatric Heart",
    treated: "12,400+ patients",
  },
  {
    id: "oncology",
    name: "Cancer & Oncology",
    procedureHref: "/treatments/oncology/targeted-cancer-therapy",
    img: "/treatment_oncology.png",
    icon: Activity,
    startingPrice: "$5,500",
    usPrice: "$65,000",
    procedures: "Chemotherapy, Immunotherapy, Proton Beam, Surgical Oncology",
    treated: "8,200+ patients",
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Spine",
    procedureHref: "/treatments/orthopedics/robotic-knee-replacement",
    img: "/treatment_orthopedic.png",
    icon: Bone,
    startingPrice: "$4,200",
    usPrice: "$38,000",
    procedures: "Robotic Knee & Hip Replacement, ACL, Spinal Fusion",
    treated: "18,600+ patients",
  },
  {
    id: "neurology",
    name: "Neurology & Neurosurgery",
    procedureHref: "/treatments/neurology/minimally-invasive-spine-surgery",
    img: "/treatment_neurology.png",
    icon: Brain,
    startingPrice: "$6,200",
    usPrice: "$75,000",
    procedures: "Brain Tumor Resection, Deep Brain Stimulation, Epilepsy",
    treated: "6,800+ patients",
  },
  {
    id: "transplant",
    name: "Organ Transplant",
    procedureHref: "/treatments/transplant/liver-and-kidney-transplant",
    img: "/treatment_transplant.jpg",
    icon: Stethoscope,
    startingPrice: "$13,500",
    usPrice: "$250,000",
    procedures: "Kidney Transplant, Living Donor Liver, Bone Marrow (BMT)",
    treated: "3,100+ patients",
  },
  {
    id: "fertility",
    name: "Fertility & IVF",
    procedureHref: "/treatments/fertility/ivf-treatment",
    img: "/treatment_ivf.jpg",
    icon: Baby,
    startingPrice: "$2,800",
    usPrice: "$18,000",
    procedures: "IVF, ICSI, Egg Freezing, Reproductive Endocrinology",
    treated: "9,400+ patients",
  },
];

export default function TreatmentsSection() {
  const { openConsultation } = useConsultation();
  const { formatUsdPrice } = useCurrency();

  const parseUsd = (str) => Number(String(str || "").replace(/[^0-9.]/g, "")) || 0;

  return (
    <section id="treatments" className="scroll-mt-28 py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
              Medical Specialties
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Popular Treatments & Package Estimates
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-2xl">
              Explore all-inclusive treatment options coordinated at accredited Indian hospitals.
            </p>
          </div>
          <Link
            href="/treatments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 shrink-0"
          >
            <span>View all treatments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTY_CARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-primary-300 hover:shadow-md transition-all flex flex-col"
              >
                <Link href={item.procedureHref} className="relative h-44 w-full bg-gray-100 block overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-gray-950/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gray-950/65 backdrop-blur-xs px-2.5 py-1 rounded-md">
                      <Icon className="w-3.5 h-3.5 text-primary-300" />
                      {item.treated}
                    </span>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <Link href={item.procedureHref} className="hover:text-primary-700 transition-colors">
                    <h3 className="text-lg font-semibold text-gray-900 leading-snug">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-600 mt-1.5 leading-relaxed line-clamp-2">
                    {item.procedures}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Packages from</p>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-lg font-bold text-gray-900 tabular-nums">
                          {formatUsdPrice(parseUsd(item.startingPrice))}
                        </span>
                        <span className="text-xs text-gray-400 line-through tabular-nums">
                          US {formatUsdPrice(parseUsd(item.usPrice))}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openConsultation({
                          subject: `Cost Estimate for ${item.name}`,
                          treatment: item.name,
                        })
                      }
                      className="px-3.5 py-2 rounded-lg bg-primary-50 hover:bg-primary-700 text-primary-800 hover:text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
