"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  PhoneCall,
  FileUp,
  ChevronDown,
  Building2,
} from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";

export default function ClinicalDetailLayout({
  breadcrumbs = [],
  eyebrow,
  title,
  subtitle,
  highlights = [],
  overviewParagraphs = [],
  inclusions = [],
  costComparison = null,
  faqs = [],
  ctaSubject,
  defaultTreatment = "Cardiac Surgery",
}) {
  const { openConsultation } = useConsultation();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-page-bg min-h-screen">
      {/* Header Band */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 mb-4">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-primary-700 transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-gray-800 font-medium">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
              {eyebrow}
            </p>
          )}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-3xl leading-relaxed">
            {subtitle}
          </p>

          {highlights.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
              {highlights.map((h) => (
                <div key={h.label} className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
                  <p className="text-xs text-gray-500 font-medium">{h.label}</p>
                  <p className="text-base font-bold text-gray-900 mt-0.5 tabular-nums">{h.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Two-Column Clinical Content + Sticky Quote Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Overview */}
          <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
            <h2 className="text-lg font-bold text-gray-900">Clinical Overview</h2>
            {overviewParagraphs.map((p, idx) => (
              <p key={idx} className="text-sm text-gray-600 leading-relaxed">
                {p}
              </p>
            ))}
          </section>

          {/* What's Included */}
          {inclusions.length > 0 && (
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                What Is Typically Included in Accredited Packages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {inclusions.map((inc) => (
                  <div key={inc} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-success-text shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Indicative Cost Comparison */}
          {costComparison && (
            <section className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-6 pb-4">
                <h2 className="text-lg font-bold text-gray-900">Indicative Cost Comparison</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Exact cost depends on clinical reports, room category, and hospital selection.
                </p>
              </div>
              <div className="overflow-x-auto border-t border-gray-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase">
                      <th className="py-3 px-5">Country</th>
                      <th className="py-3 px-5">Estimated Cost</th>
                      <th className="py-3 px-5">Typical Wait Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {costComparison.map((row) => (
                      <tr key={row.country}>
                        <td className="py-3.5 px-5 font-semibold text-gray-900">{row.country}</td>
                        <td className="py-3.5 px-5 font-bold text-primary-800 tabular-nums">
                          {row.cost}
                        </td>
                        <td className="py-3.5 px-5 text-gray-600">{row.wait}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* FAQs */}
          {faqs.length > 0 && (
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
              <div className="divide-y divide-gray-200 border-t border-gray-200">
                {faqs.map((faq, idx) => (
                  <div key={faq.q} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-gray-900 cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${
                          openFaq === idx ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Sidebar CTA */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-primary-900 px-5 py-4 text-white">
              <p className="text-xs font-medium text-primary-200 uppercase tracking-wider">
                Free Patient Assistance
              </p>
              <h3 className="text-base font-bold mt-0.5">
                Get Personalized Cost & Doctor Plan
              </h3>
            </div>
            <div className="p-5 space-y-4">
              <div className="space-y-2.5 text-xs text-gray-600">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary-700 shrink-0" />
                  <span>Doctor evaluation & estimate within 24 hours</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary-700 shrink-0" />
                  <span>Compare 2–3 JCI & NABH accredited hospitals</span>
                </p>
                <p className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary-700 shrink-0" />
                  <span>Visa invitation & airport transfers included</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openConsultation({
                    subject: ctaSubject || `Free Estimate: ${title}`,
                    treatment: defaultTreatment,
                  })
                }
                className="w-full py-3 px-4 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <FileUp className="w-4 h-4" />
                <span>Send Reports & Get Quote</span>
              </button>

              <a
                href="tel:+919876543210"
                className="w-full py-2.5 px-4 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-800 text-xs font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-primary-700" />
                <span>Call +91 98765 43210</span>
              </a>
            </div>
          </div>

          <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 text-xs text-primary-900 space-y-1.5">
            <p className="font-semibold">Explore Directories</p>
            <div className="flex flex-wrap gap-3 pt-1 font-medium text-primary-700">
              <Link href="/hospitals" className="hover:underline">Hospitals →</Link>
              <Link href="/doctors" className="hover:underline">Doctors →</Link>
              <Link href="/treatments" className="hover:underline">All Treatments →</Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

