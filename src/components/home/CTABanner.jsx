"use client";

import React from "react";
import { PhoneCall, MessageCircle, FileUp } from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";

export default function CTABanner() {
  const { openConsultation } = useConsultation();

  return (
    <section id="cta" className="py-14 bg-primary-900 text-white border-t border-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-300 mb-1.5">
            24/7 International Patient Desk
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Need a Second Opinion or Itemized Hospital Quote?
          </h2>
          <p className="text-sm sm:text-base text-primary-100 mt-2 leading-relaxed">
            Share your reports to receive doctor recommendations and treatment cost estimates
            from multiple JCI-accredited hospitals within 24 hours—completely free.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openConsultation({ subject: "Request Free Second Opinion" })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            <span>Send Reports & Get Quote</span>
          </button>

          <a
            href="tel:+919876543210"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-800 hover:bg-primary-700 border border-primary-700 text-white text-sm font-semibold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-primary-200" />
            <span>Call Care Team</span>
          </a>

          <button
            type="button"
            onClick={() => openConsultation({ subject: "Connect via WhatsApp Medical Desk" })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
}
