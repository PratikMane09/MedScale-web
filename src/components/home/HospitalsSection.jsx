"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, BedDouble, ShieldCheck, ArrowRight } from "lucide-react";
import { HOSPITALS } from "@/lib/data/home.data";
import { useConsultation } from "@/components/patient/ConsultationProvider";

export default function HospitalsSection() {
  const { openConsultation } = useConsultation();

  return (
    <section id="hospitals" className="scroll-mt-28 py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
              Partner Facilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              JCI & NABH Accredited Hospitals
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-2xl">
              Internationally audited multi-specialty centers equipped with dedicated
              international patient lounges.
            </p>
          </div>
          <Link
            href="/hospitals"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 shrink-0"
          >
            <span>Browse all hospitals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOSPITALS.map((h) => (
            <div
              key={h.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-primary-300 hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-44 w-full bg-gray-100">
                <Image
                  src={h.img}
                  alt={h.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white/95 text-primary-800 text-xs font-semibold px-2.5 py-1 rounded-md border border-gray-200 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary-700" />
                  {h.accreditation}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-base font-semibold text-gray-900 leading-snug">
                  {h.name}
                </h3>
                <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{h.location}</span>
                </p>

                <div className="flex items-center gap-3 text-xs text-gray-600 mt-3 pt-3 border-t border-gray-100 tabular-nums">
                  <span className="inline-flex items-center gap-1 font-semibold text-gray-900">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    {h.rating}
                    <span className="text-gray-500 font-normal">({h.reviews.toLocaleString()})</span>
                  </span>
                  <span className="text-gray-300">·</span>
                  <span className="inline-flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5 text-gray-400" />
                    {h.beds} Beds
                  </span>
                </div>

                <p className="text-xs font-medium text-primary-800 bg-primary-50 px-2.5 py-1 rounded-md mt-3 w-fit">
                  {h.specialty}
                </p>

                <div className="mt-auto pt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        subject: `Enquiry for ${h.name}`,
                        hospital: h.name,
                      })
                    }
                    className="flex-1 py-2 px-3 rounded-lg bg-primary-700 hover:bg-primary-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Get Cost Estimate
                  </button>
                  <Link
                    href={`/hospitals?search=${encodeURIComponent(h.name)}`}
                    className="py-2 px-3 rounded-lg border border-gray-300 hover:border-gray-400 text-gray-700 text-xs font-semibold transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
