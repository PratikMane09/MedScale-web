"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, FileText, Clock, MapPin, CalendarCheck, ShieldAlert, ArrowRight } from "lucide-react";

export default function LogisticsSection() {
  const [selectedOrigin, setSelectedOrigin] = useState("UK");

  const logisticsData = {
    "UK": {
      visaType: "e-Medical Visa",
      timeline: "24-48 Hours",
      checklist: ["Valid Passport (6 months)", "Hospital Invitation Letter", "Recent Photograph"],
      flightInfo: "Direct flights from LHR to DEL (8.5 hrs)",
      hubs: ["London (LHR)", "Manchester (MAN)"],
    },
    "UAE": {
      visaType: "Visa on Arrival (Medical)",
      timeline: "Instant",
      checklist: ["Emirates ID", "Hospital Confirmation", "Proof of Funds"],
      flightInfo: "Multiple daily flights DXB to BOM (3 hrs)",
      hubs: ["Dubai (DXB)", "Abu Dhabi (AUH)"],
    },
    "Nigeria": {
      visaType: "Standard Medical Visa",
      timeline: "3-5 Business Days",
      checklist: ["Yellow Fever Certificate", "Hospital Invitation Letter", "Bank Statement (3 months)"],
      flightInfo: "1-Stop flights LOS to DEL via ADD (11 hrs)",
      hubs: ["Lagos (LOS)", "Abuja (ABV)"],
    }
  };

  const currentData = logisticsData[selectedOrigin];

  return (
    <section className="w-full py-24 bg-white border-t border-gray-100 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-50/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Content Left */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-700 font-medium text-xs mb-6">
              <MapPin size={14} />
              <span>Dynamic Inbound Logistics</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight text-balance">
              Seamless Cross-Border Transit Architecture.
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Medical travel shouldn't involve bureaucratic friction. Our automated logistics engine provides real-time Medical Visa timelines, documentation checklists, and optimized flight paths tailored strictly to your passport origin.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              {Object.keys(logisticsData).map((origin) => (
                <button
                  key={origin}
                  onClick={() => setSelectedOrigin(origin)}
                  className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    selectedOrigin === origin
                      ? "bg-primary-600 text-white shadow-md shadow-primary-600/20 translate-y-0"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  Origin: {origin}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Widget Right */}
          <div className="w-full lg:w-[500px] shrink-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedOrigin}
                initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-gray-900 to-primary-900 p-6 flex items-center justify-between">
                  <div>
                    <p className="text-primary-200 text-xs font-semibold uppercase tracking-wider mb-1">Transit Corridor</p>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      {selectedOrigin} <ArrowRight size={16} className="text-primary-400" /> India
                    </h3>
                  </div>
                  <Plane size={32} strokeWidth={1.5} className="text-primary-300 opacity-50" />
                </div>

                <div className="p-6 space-y-6">
                  {/* Visa Status */}
                  <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100 flex items-start gap-4">
                    <div className="bg-primary-100 p-2 rounded-lg text-primary-700 shrink-0 mt-1">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{currentData.visaType}</h4>
                      <div className="flex items-center gap-1 text-xs font-medium text-primary-700 mt-1">
                        <Clock size={12} />
                        <span>Processing: {currentData.timeline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Checklist */}
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <ShieldAlert size={14} /> Required Documentation
                    </h4>
                    <ul className="space-y-2">
                      {currentData.checklist.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                          <CalendarCheck size={16} className="text-green-500 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Flight Logistics */}
                  <div className="pt-6 border-t border-gray-100">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Flight Parameters</h4>
                    <p className="text-sm text-gray-900 font-semibold mb-2">{currentData.flightInfo}</p>
                    <p className="text-xs text-gray-500">Major Departure Hubs: {currentData.hubs.join(", ")}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
