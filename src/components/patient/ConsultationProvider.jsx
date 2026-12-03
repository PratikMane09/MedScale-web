"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { X, UploadCloud, CheckCircle2, ShieldCheck, PhoneCall, FileText } from "lucide-react";

const ConsultationContext = createContext(null);

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    return {
      openConsultation: () => {},
      closeConsultation: () => {},
    };
  }
  return ctx;
}

const SPECIALTY_OPTIONS = [
  "Cardiac Surgery",
  "Cancer & Oncology",
  "Orthopedics & Joint Replacement",
  "Neurology & Spine",
  "Organ Transplant",
  "Fertility & IVF",
  "Cosmetic & Bariatric",
  "Other / Not Sure",
];

const COUNTRY_OPTIONS = [
  "United States",
  "United Kingdom",
  "UAE / Middle East",
  "Nigeria",
  "Kenya",
  "Bangladesh",
  "Iraq / Oman",
  "Other Country",
];

export function ConsultationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({ subject: "", treatment: "", hospital: "", doctor: "" });
  const [form, setForm] = useState({
    fullName: "",
    country: "United States",
    phone: "",
    email: "",
    treatment: "Cardiac Surgery",
    notes: "",
    reportName: "",
  });
  const [submittedRef, setSubmittedRef] = useState(null);
  const [error, setError] = useState("");

  const openConsultation = useCallback((opts = {}) => {
    setPrefill({
      subject: opts.subject || "",
      treatment: opts.treatment || "",
      hospital: opts.hospital || "",
      doctor: opts.doctor || "",
    });
    setForm((prev) => ({
      ...prev,
      treatment: opts.treatment || prev.treatment,
      notes: opts.notes || (opts.doctor ? `Requesting consultation with ${opts.doctor}.` : opts.hospital ? `Requesting treatment estimate from ${opts.hospital}.` : ""),
    }));
    setSubmittedRef(null);
    setError("");
    setIsOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({ ...prev, reportName: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) {
      setError("Please enter your full name and phone or WhatsApp number.");
      return;
    }
    setError("");
    const refId = `MS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation, closeConsultation }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
          onClick={closeConsultation}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-primary-900 px-6 py-4 text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-primary-200 uppercase tracking-wider">
                  Free Medical Opinion & Cost Estimate
                </p>
                <h2 id="consultation-modal-title" className="text-lg font-bold mt-0.5">
                  {prefill.subject || "Get a Treatment Plan Within 24 Hours"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeConsultation}
                className="p-1.5 rounded-lg text-primary-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {submittedRef ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-success-bg text-success-text flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Case Reference: <span className="text-gray-900 tabular-nums">{submittedRef}</span>
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mt-1">
                      Request Received
                    </h3>
                    <p className="text-sm text-gray-600 mt-2 max-w-sm mx-auto leading-relaxed">
                      A senior medical coordinator is reviewing your details for{" "}
                      <span className="font-semibold text-gray-900">{form.treatment}</span> and will
                      reach out on <span className="font-semibold text-gray-900">{form.phone}</span>{" "}
                      within 2 hours.
                    </p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-left text-xs text-gray-600 space-y-1.5">
                    <p className="font-semibold text-gray-800">What happens next?</p>
                    <p>1. Your case is matched with JCI/NABH accredited specialists.</p>
                    <p>2. You receive 2–3 hospital treatment plans with transparent pricing.</p>
                    <p>3. Visa invitation letter & travel itinerary are arranged if you proceed.</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeConsultation}
                    className="w-full py-2.5 px-4 rounded-xl bg-primary-700 hover:bg-primary-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {(prefill.hospital || prefill.doctor) && (
                    <div className="bg-primary-50 border border-primary-100 rounded-lg px-3.5 py-2.5 text-xs text-primary-900 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary-700 shrink-0" />
                      <span>
                        Enquiring for:{" "}
                        <strong className="font-semibold">
                          {prefill.doctor || prefill.hospital}
                        </strong>
                      </span>
                    </div>
                  )}

                  {error && (
                    <div className="bg-danger-bg text-danger-text border border-red-200 rounded-lg px-3.5 py-2.5 text-xs font-medium">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Patient Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. John Mwangi"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Country of Residence
                      </label>
                      <select
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 bg-white focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                      >
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 / +44 / +234 ..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Treatment / Specialty
                      </label>
                      <select
                        value={form.treatment}
                        onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 bg-white focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                      >
                        {SPECIALTY_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Symptoms or Medical Concern
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Briefly describe the diagnosis, current reports, or preferred city..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 resize-none"
                    />
                  </div>

                  {/* Report Upload */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Attach Medical Report (Optional)
                    </label>
                    <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-2.5 text-xs text-gray-600 truncate">
                        <UploadCloud className="w-4 h-4 text-primary-600 shrink-0" />
                        <span className="truncate">
                          {form.reportName || "Upload MRI, biopsy, or prescription (PDF / JPG)"}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-primary-700 shrink-0">
                        Browse
                      </span>
                      <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Get Free Doctor Opinion & Estimate
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-1">
                    <ShieldCheck className="w-4 h-4 text-primary-600" />
                    <span>100% confidential · No obligation · Zero service fee to patients</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </ConsultationContext.Provider>
  );
}

