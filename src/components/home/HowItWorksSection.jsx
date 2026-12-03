"use client";

import React, { useState } from "react";
import {
  FileText,
  Stethoscope,
  Plane,
  HeartHandshake,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";

const CARE_STEPS = [
  {
    step: "01",
    icon: FileText,
    title: "Share Medical Reports",
    desc: "Send your diagnosis, scans, or prescription securely. No referral required.",
  },
  {
    step: "02",
    icon: Stethoscope,
    title: "Compare Doctor Opinions",
    desc: "Receive itemized treatment plans and transparent cost estimates within 24 hours.",
  },
  {
    step: "03",
    icon: Plane,
    title: "Visa, Flights & Hotel",
    desc: "We issue official hospital visa invitation letters and arrange airport pickup & stay.",
  },
  {
    step: "04",
    icon: HeartHandshake,
    title: "Treatment & Recovery",
    desc: "Dedicated bilingual coordinator on-ground plus post-discharge video follow-ups.",
  },
];

const VISA_CORRIDORS = {
  "United Kingdom": {
    visa: "e-Medical Visa (Online)",
    turnaround: "24–48 Hours",
    docs: ["Valid passport (6+ months)", "Hospital invitation letter", "Recent photo"],
    flight: "Direct LHR → DEL / BOM (~8.5 hrs)",
  },
  "UAE / GCC": {
    visa: "e-Medical Visa / Express",
    turnaround: "24 Hours",
    docs: ["Passport copy", "Hospital confirmation letter", "Attendant passport (up to 2)"],
    flight: "Multiple daily DXB / AUH → DEL / BOM (~3 hrs)",
  },
  Nigeria: {
    visa: "Medical Visa (Embassy / e-Visa)",
    turnaround: "3–5 Business Days",
    docs: ["Yellow Fever certificate", "Hospital invitation letter", "Bank statement (3 mos)"],
    flight: "1-stop LOS / ABV → DEL (~11 hrs)",
  },
  Kenya: {
    visa: "e-Medical Visa (Gratis / Fast-Track)",
    turnaround: "24–48 Hours",
    docs: ["Yellow Fever certificate", "Hospital invitation letter", "Passport (6+ months)"],
    flight: "Direct / 1-stop NBO → BOM / DEL (~6.5 hrs)",
  },
};

export default function HowItWorksSection() {
  const [origin, setOrigin] = useState("United Kingdom");
  const { openConsultation } = useConsultation();
  const activeVisa = VISA_CORRIDORS[origin];

  return (
    <section id="how-it-works" className="scroll-mt-28 py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* ── 4-Step Patient Journey ── */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
              End-to-End Coordination
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              How Medical Travel With MedScale Works
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1.5">
              From your initial report review to safe return home, one dedicated coordinator
              manages every detail at zero extra fee.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CARE_STEPS.map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="bg-gray-50 border border-gray-200 rounded-xl p-5 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-700 text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 tabular-nums">
                    STEP {step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Medical Visa & Travel Readiness Tool ── */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
              Medical Visa & Travel Desk
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Check Medical Visa Timeline by Country
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed max-w-lg">
              Select your passport country to preview typical Indian Medical Visa processing
              times, mandatory documents, and flight corridors.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {Object.keys(VISA_CORRIDORS).map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => setOrigin(country)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    origin === country
                      ? "bg-primary-700 text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-primary-500"
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-xl border border-gray-200 p-5 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-gray-100">
              <div>
                <p className="text-xs font-medium text-gray-500">Origin: {origin}</p>
                <h4 className="text-base font-bold text-gray-900 mt-0.5">{activeVisa.visa}</h4>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary-800 text-xs font-semibold shrink-0 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {activeVisa.turnaround}
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Required Checklist
              </p>
              <ul className="space-y-1.5">
                {activeVisa.docs.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-success-text shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-gray-600 font-medium">{activeVisa.flight}</p>
              <button
                type="button"
                onClick={() =>
                  openConsultation({
                    subject: `Medical Visa & Travel Support (${origin})`,
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 hover:text-primary-900 cursor-pointer shrink-0"
              >
                <span>Request Visa Invitation Letter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
