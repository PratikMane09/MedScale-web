"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Network, Workflow, Wallet, FileKey, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function FeatureShowdown() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } },
  };

  return (
    <section className="w-full py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            The Intelligent Healthcare Operating System
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Legacy medical tourism platforms rely on manual coordination, unverified data, and risky cross-border transfers. We rebuilt the infrastructure from the ground up for absolute certainty.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {/* Column 1: Automated Agentic Triage */}
          <motion.div variants={itemVariants} className="group flex flex-col items-start p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300">
            {/* Visual Header */}
            <div className="w-full h-48 mb-8 relative rounded-2xl bg-white border border-gray-200 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50 to-white opacity-50" />
              <div className="relative z-10 flex items-center justify-between w-3/4">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center relative shadow-sm">
                  <Bot size={24} />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                </div>
                <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-200 to-primary-200 relative overflow-hidden">
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="absolute inset-y-0 w-8 bg-blue-500 blur-sm opacity-50"
                  />
                </div>
                <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shadow-sm">
                  <Workflow size={24} />
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Network className="text-primary-600" />
              Automated Agentic Triage
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Skip the Call Centers. Stop waiting days for legacy agents to copy-paste your emails. Our secure LLM translation framework instantly structures your medical history and matches you with hyper-specific specialists within minutes.
            </p>
          </motion.div>

          {/* Column 2: Milestone-Based Smart Escrow */}
          <motion.div variants={itemVariants} className="group flex flex-col items-start p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300">
            {/* Visual Header */}
            <div className="w-full h-48 mb-8 relative rounded-2xl bg-white border border-gray-200 overflow-hidden flex flex-col items-center justify-center p-4">
              <div className="w-full flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Wallet size={20} className="text-gray-700" />
                  <span className="font-semibold text-sm text-gray-700">Escrow Wallet</span>
                </div>
                <span className="font-bold text-lg text-primary-700">$12,500</span>
              </div>
              <div className="w-full space-y-3">
                {[
                  { text: "Admission Fee Paid", active: true },
                  { text: "Surgery Successful", active: true },
                  { text: "Funds Released", active: false },
                ].map((item, idx) => (
                  <div key={idx} className={`flex items-center justify-between p-2 rounded-lg text-sm font-medium border ${item.active ? "bg-green-50 border-green-200 text-green-800" : "bg-gray-50 border-gray-200 text-gray-400"}`}>
                    <span>{item.text}</span>
                    {item.active && <CheckCircle2 size={16} className="text-green-600" />}
                  </div>
                ))}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <ShieldCheck className="text-primary-600" />
              Milestone-Based Escrow
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Zero Upfront Risk. Never wire thousands of dollars blindly across borders. Your funds are held safely in a regulated escrow account and only released to the hospital after your clinical milestones are verified.
            </p>
          </motion.div>

          {/* Column 3: The Unified FHIR Health Vault */}
          <motion.div variants={itemVariants} className="group flex flex-col items-start p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300">
            {/* Visual Header */}
            <div className="w-full h-48 mb-8 relative rounded-2xl bg-white border border-gray-200 overflow-hidden flex flex-col p-4">
              <div className="flex items-center gap-2 mb-4 text-primary-700">
                <FileKey size={20} />
                <span className="font-bold text-sm tracking-widest">FHIR HL7 VAULT</span>
              </div>
              <div className="grid grid-cols-2 gap-2 flex-1">
                {["Radiology", "Pathology", "Prescriptions", "Surgery Notes"].map((cat, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className="bg-primary-50 rounded-xl flex items-center justify-center p-2 border border-primary-100 text-xs font-semibold text-primary-800 text-center"
                  >
                    {cat}
                  </motion.div>
                ))}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <FileKey className="text-primary-600" />
              Unified Health Vault
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Borderless Portability. Your medical history shouldn't live in disorganized WhatsApp chats. We use structured, fully encrypted HL7 FHIR pipelines to keep your records portable and instantly accessible by your international care team.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
