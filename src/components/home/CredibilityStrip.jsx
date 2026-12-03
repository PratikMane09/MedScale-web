import React from "react";
import { ShieldCheck, Building2, Globe2, BadgeDollarSign } from "lucide-react";

const METRICS = [
  { icon: BadgeDollarSign, value: "60–80%", label: "Lower treatment costs vs. US/UK" },
  { icon: Building2, value: "850+", label: "JCI & NABH accredited hospitals" },
  { icon: Globe2, value: "120+", label: "Countries served with visa support" },
  { icon: ShieldCheck, value: "24 hrs", label: "Average specialist opinion turnaround" },
];

const PARTNERS = [
  "Apollo Hospitals",
  "Medanta – The Medicity",
  "Fortis Healthcare",
  "AIIMS New Delhi",
  "Manipal Hospitals",
  "Max Super Speciality",
];

export default function CredibilityStrip() {
  return (
    <section className="w-full bg-primary-900 text-white border-b border-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
        {/* Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-primary-800">
          {METRICS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary-800 text-primary-200 flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white leading-none tabular-nums">
                  {value}
                </p>
                <p className="text-xs text-primary-200 mt-1 leading-snug">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Partner Network Strip */}
        <div className="pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-300 shrink-0">
            Accredited Partner Network
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {PARTNERS.map((name) => (
              <span
                key={name}
                className="text-xs sm:text-sm font-semibold text-primary-100/90 tracking-tight"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
