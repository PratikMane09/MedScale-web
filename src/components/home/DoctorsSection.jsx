"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Award, Building2, ArrowRight, CheckCircle2 } from "lucide-react";
import { DOCTORS } from "@/lib/data/home.data";
import { useConsultation } from "@/components/patient/ConsultationProvider";

export default function DoctorsSection() {
  const { openConsultation } = useConsultation();

  return (
    <section id="doctors" className="scroll-mt-28 py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
              Senior Specialists
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Experienced Surgeons & Consultants
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-2xl">
              Direct opinion and video consultation with board-certified department heads.
            </p>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 shrink-0"
          >
            <span>View all doctors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all flex flex-col"
            >
              {/* Doctor Header */}
              <div className="flex items-start gap-3.5">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-primary-50 border border-gray-200 shrink-0 flex items-center justify-center">
                  {doc.img ? (
                    <Image
                      src={doc.img}
                      alt={doc.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="text-lg font-bold text-primary-800">{doc.initials}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <h3 className="text-base font-semibold text-gray-900 truncate">
                      {doc.name}
                    </h3>
                    <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />
                  </div>
                  <p className="text-xs font-medium text-primary-700 mt-0.5">{doc.specialty}</p>
                  <div className="flex items-center gap-1 mt-1.5 text-xs font-semibold text-gray-800 tabular-nums">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{doc.rating}</span>
                  </div>
                </div>
              </div>

              {/* Credentials */}
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-600">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-gray-500">
                    <Award className="w-3.5 h-3.5 text-gray-400" />
                    Experience
                  </span>
                  <span className="font-semibold text-gray-900 tabular-nums">{doc.exp}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Procedures</span>
                  <span className="font-semibold text-gray-900 tabular-nums">{doc.ops}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-700 pt-1">
                  <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="truncate font-medium">{doc.hospital}</span>
                </div>
              </div>

              {/* Action */}
              <div className="mt-auto pt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openConsultation({
                      subject: `Consultation with ${doc.name}`,
                      doctor: `${doc.name} (${doc.specialty})`,
                    })
                  }
                  className="flex-1 py-2 px-3 rounded-lg bg-primary-700 hover:bg-primary-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Book Opinion
                </button>
                <Link
                  href={`/doctors/${doc.specialty.toLowerCase().replace(/\s+/g, "-")}/${doc.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="py-2 px-3 rounded-lg border border-gray-300 hover:border-gray-400 text-gray-700 text-xs font-semibold transition-colors"
                >
                  Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
