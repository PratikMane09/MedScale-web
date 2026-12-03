import React from "react";
import Link from "next/link";
import { HeartPulse, Phone, Mail, Clock, Globe2 } from "lucide-react";

const TREATMENT_LINKS = [
  { label: "Cardiac Surgery", href: "/treatments/cardiology/coronary-artery-bypass" },
  { label: "Cancer & Oncology", href: "/treatments/oncology/targeted-cancer-therapy" },
  { label: "Orthopedics & Spine", href: "/treatments/orthopedics/robotic-knee-replacement" },
  { label: "Neurology & Neurosurgery", href: "/treatments/neurology/minimally-invasive-spine-surgery" },
  { label: "Organ Transplant", href: "/treatments/transplant/liver-and-kidney-transplant" },
  { label: "Fertility & IVF", href: "/treatments/fertility/ivf-treatment" },
];

const DIRECTORY_LINKS = [
  { label: "Browse All Treatments", href: "/treatments" },
  { label: "Accredited Hospitals", href: "/hospitals" },
  { label: "Specialist Doctors", href: "/doctors" },
  { label: "Cost Comparison Guide", href: "/#cost-comparison" },
  { label: "How Medical Travel Works", href: "/#how-it-works" },
  { label: "Patient Stories", href: "/#testimonials" },
];

const PARTNER_LINKS = [
  { label: "Hospital Portal Login", href: "/login" },
  { label: "Register Your Hospital", href: "/hospitals/register" },
  { label: "Reset Provider Password", href: "/hospitals/forgot-password" },
  { label: "Top Delhi Hospitals", href: "/hospitals/india/new-delhi/cardiology" },
  { label: "Top Chennai Hospitals", href: "/hospitals/india/chennai/orthopedics" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary-700 text-white flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-white block leading-none">
                  MedScale
                </span>
                <span className="text-xs text-gray-400 block mt-0.5">
                  Medical Travel & Care
                </span>
              </div>
            </Link>

            <p className="text-xs text-gray-400 leading-relaxed">
              Connecting international patients directly with JCI & NABH accredited Indian
              hospitals, senior specialists, and transparent package pricing.
            </p>

            <div className="space-y-2 pt-1 text-xs text-gray-400">
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-primary-400 shrink-0" />
                <span>+91 98765 43210 (24/7 Helpline)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary-400 shrink-0" />
                <span>care@medscale.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5 text-primary-400 shrink-0" />
                <span>Support in English, Arabic, French & Russian</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-primary-400 shrink-0" />
                <span>Medical Opinion in 24 Hours</span>
              </p>
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Treatments
            </h3>
            <ul className="space-y-2.5 text-xs">
              {TREATMENT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patients */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              For Patients
            </h3>
            <ul className="space-y-2.5 text-xs">
              {DIRECTORY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hospitals & Partners */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Hospitals & Hubs
            </h3>
            <ul className="space-y-2.5 text-xs">
              {PARTNER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {year} MedScale Global Health Pvt. Ltd. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Medical disclaimer: Information on this site supports hospital coordination and does not replace in-person diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
