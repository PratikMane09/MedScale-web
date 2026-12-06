"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";
import { UsdPrice } from "@/components/patient/CurrencyProvider";

const COST_ROWS = [
  {
    procedure: "Coronary Artery Bypass (CABG)",
    specialty: "Cardiac Surgery",
    indiaCost: "$4,800 – $6,800",
    usCost: "$95,000+",
    ukCost: "$42,000+",
    stay: "7–10 days",
    savings: "Up to 88%",
  },
  {
    procedure: "Total Knee Replacement (Unilateral)",
    specialty: "Orthopedics",
    indiaCost: "$4,000 – $5,500",
    usCost: "$38,000+",
    ukCost: "$21,000+",
    stay: "5–7 days",
    savings: "Up to 84%",
  },
  {
    procedure: "Living Donor Liver Transplant",
    specialty: "Organ Transplant",
    indiaCost: "$24,000 – $32,000",
    usCost: "$550,000+",
    ukCost: "$220,000+",
    stay: "21–28 days",
    savings: "Up to 92%",
  },
  {
    procedure: "Brain Tumor Microsurgery",
    specialty: "Neurosurgery",
    indiaCost: "$6,200 – $8,900",
    usCost: "$75,000+",
    ukCost: "$36,000+",
    stay: "7–10 days",
    savings: "Up to 85%",
  },
  {
    procedure: "IVF Cycle with ICSI",
    specialty: "Fertility & IVF",
    indiaCost: "$2,800 – $3,900",
    usCost: "$18,000+",
    ukCost: "$9,500+",
    stay: "14–18 days",
    savings: "Up to 78%",
  },
];

export default function CostComparisonSection() {
  const { openConsultation } = useConsultation();

  return (
    <section id="cost-comparison" className="scroll-mt-28 py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
              Transparent Cost Guide
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Compare Treatment Costs Across Regions
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-2xl">
              Indicative package estimates at JCI/NABH accredited centers including surgeon fees,
              hospital room, and standard diagnostics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openConsultation({ subject: "Request Itemized Cost Breakdown" })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors cursor-pointer self-start lg:self-auto shrink-0"
          >
            <span>Request Custom Cost Breakdown</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Stacked Cards (< md) */}
        <div className="md:hidden space-y-3">
          {COST_ROWS.map((row) => (
            <div
              key={row.procedure}
              className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{row.procedure}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{row.specialty}</p>
                </div>
                <span className="text-xs font-semibold text-success-text bg-success-bg px-2 py-0.5 rounded-md shrink-0">
                  {row.savings}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-xs">
                <div>
                  <p className="text-gray-500">India</p>
                  <p className="font-bold text-primary-800 tabular-nums mt-0.5"><UsdPrice value={row.indiaCost} /></p>
                </div>
                <div>
                  <p className="text-gray-500">US</p>
                  <p className="font-medium text-gray-600 tabular-nums mt-0.5"><UsdPrice value={row.usCost} /></p>
                </div>
                <div>
                  <p className="text-gray-500">UK</p>
                  <p className="font-medium text-gray-600 tabular-nums mt-0.5"><UsdPrice value={row.ukCost} /></p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500">Stay: {row.stay}</span>
                <button
                  type="button"
                  onClick={() =>
                    openConsultation({
                      subject: `Estimate for ${row.procedure}`,
                      treatment: row.specialty,
                    })
                  }
                  className="font-semibold text-primary-700 hover:underline cursor-pointer"
                >
                  Get Exact Quote →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop & Tablet Table (>= md) */}
        <div className="hidden md:block bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Procedure</th>
                  <th className="py-3.5 px-4">India (Accredited)</th>
                  <th className="py-3.5 px-4">United States</th>
                  <th className="py-3.5 px-4">United Kingdom</th>
                  <th className="py-3.5 px-4">Typical Stay</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {COST_ROWS.map((row) => (
                  <tr key={row.procedure} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-gray-900">{row.procedure}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{row.specialty}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-primary-800 tabular-nums">
                        <UsdPrice value={row.indiaCost} />
                      </span>
                      <span className="block text-xs font-medium text-success-text mt-0.5">
                        {row.savings} savings
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-500 tabular-nums"><UsdPrice value={row.usCost} /></td>
                    <td className="py-4 px-4 text-gray-500 tabular-nums"><UsdPrice value={row.ukCost} /></td>
                    <td className="py-4 px-4 text-gray-700 tabular-nums">{row.stay}</td>
                    <td className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          openConsultation({
                            subject: `Estimate for ${row.procedure}`,
                            treatment: row.specialty,
                          })
                        }
                        className="text-xs font-semibold text-primary-700 hover:text-primary-900 hover:underline cursor-pointer"
                      >
                        Get Exact Quote →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-primary-50/70 px-5 py-3 border-t border-gray-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-700">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Check className="w-3.5 h-3.5 text-success-text" /> Direct hospital payment
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Check className="w-3.5 h-3.5 text-success-text" /> Airport transfer included
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Check className="w-3.5 h-3.5 text-success-text" /> Dedicated translator support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
