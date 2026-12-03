"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, PhoneCall } from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";

const QUICK_LINKS = [
  { label: "Heart Bypass", href: "/treatments/cardiology/coronary-artery-bypass" },
  { label: "Knee Replacement", href: "/treatments/orthopedics/robotic-knee-replacement" },
  { label: "Cancer Care", href: "/treatments/oncology/targeted-cancer-therapy" },
  { label: "IVF & Fertility", href: "/treatments/fertility/ivf-treatment" },
];

export default function HeroSection() {
  const router = useRouter();
  const { openConsultation } = useConsultation();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const qs = searchTerm.trim() ? `?search=${encodeURIComponent(searchTerm.trim())}` : "";
    router.push(`/treatments${qs}`);
  };

  return (
    <section className="relative w-full bg-white border-b border-gray-200 overflow-hidden">
      {/* ── Mobile / Tablet Top Banner Photo (cleanly separated from text) ── */}
      <div className="relative h-56 sm:h-72 w-full lg:hidden bg-gray-100">
        <Image
          src="/hero_medical_banner.jpg"
          alt="Senior physician consulting warmly with a patient and family member"
          fill
          loading="eager"
          sizes="(max-width: 1023px) 100vw, 1px"
          className="object-cover object-[75%_25%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* ── Desktop Full-Bleed Editorial Banner Background ── */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <Image
          src="/hero_medical_banner.jpg"
          alt="Senior physician consulting warmly with a patient and family member"
          fill
          priority
          sizes="(min-width: 1024px) 100vw, 1px"
          className="object-cover object-right"
        />
        {/* Smooth left fade so dark typography sits cleanly in bright airy negative space */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 via-45% to-transparent" />
      </div>

      {/* ── Foreground Content (Strictly Constrained Left of Subjects) ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-20">
        <div className="max-w-xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
            Accredited Global Healthcare · India
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 leading-[1.14] tracking-[-0.025em]">
            World-Class Treatment,{" "}
            <span className="text-primary-700">Guided Start to Finish.</span>
          </h1>

          <p className="text-base text-gray-700 font-normal leading-relaxed">
            Compare JCI-accredited hospitals and upfront surgical packages, or get a free
            specialist opinion within 24 hours.
          </p>

          {/* Single Clean Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white border border-gray-300 rounded-xl p-1.5 shadow-sm focus-within:border-primary-600 transition-colors"
          >
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2">
              <Search className="w-4 h-4 text-gray-500 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search treatment, hospital, or doctor..."
                className="w-full text-sm text-gray-900 placeholder:text-gray-500 bg-transparent focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary-700 hover:bg-primary-800 text-white text-sm font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Search</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Primary Action + Secondary Link */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => openConsultation({ subject: "Free 24h Medical Opinion & Cost" })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Free 24h Opinion</span>
            </button>

            <Link
              href="/hospitals"
              className="text-sm font-semibold text-gray-800 hover:text-primary-700 transition-colors"
            >
              Browse Hospitals →
            </Link>
          </div>

          {/* Quick Procedure Links */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-600 pt-2 border-t border-gray-200/80">
            <span className="font-semibold text-gray-700">Popular:</span>
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-primary-700 hover:underline transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
