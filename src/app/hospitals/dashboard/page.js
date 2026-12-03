'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Stethoscope, Building2, Users, TrendingUp, ArrowRight,
  MapPin, BedDouble, Award, Star, Plus, Edit3,
} from 'lucide-react';

// ─── Quick-stat mini card ─────────────────────────────────────────────────────
function MiniStat({ label, value, icon: Icon, color }) {
  return (
    <div className={`flex items-center gap-3 p-4 rounded-xl border bg-white shadow-sm`}>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <p className="text-lg font-extrabold text-gray-900">{value ?? '—'}</p>
      </div>
    </div>
  );
}

// ─── Action Card ─────────────────────────────────────────────────────────────
function ActionCard({ href, icon: Icon, title, desc, cta, gradient }) {
  return (
    <Link href={href}
      className="group relative overflow-hidden rounded-2xl p-6 flex flex-col gap-4 text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
      style={{ background: gradient }}>
      <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
        <Icon size={22} />
      </div>
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-white/70 text-sm mt-1 leading-relaxed">{desc}</p>
      </div>
      <div className="flex items-center gap-1.5 text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
        {cta} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </div>
      {/* decorative circles */}
      <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -right-2 -top-10 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
    </Link>
  );
}

// ─── Main Overview ────────────────────────────────────────────────────────────
export default function DashboardOverviewPage() {
  const router = useRouter();
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('medscale_hospital');
      if (stored) {
        setAuth(JSON.parse(stored));
      }
    } catch {
      // Ignored
    }
  }, []);

  if (!auth) {
    return null;
  }

  const { hospital, admin } = auth;
  const now  = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="pb-16" style={{ animation: 'fadeInUp 0.5s cubic-bezier(0.22,1,0.36,1) forwards' }}>
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* ── Welcome Banner ── */}
        <div className="relative overflow-hidden rounded-2xl px-8 py-8 text-white"
          style={{ background: 'linear-gradient(135deg, #062D38 0%, #1A8A92 100%)' }}>
          <div>
            <p className="text-white/60 text-sm font-medium">{greeting},</p>
            <h1 className="text-2xl font-extrabold mt-1">{admin?.name || 'Admin'}</h1>
            <p className="text-white/70 text-sm mt-2 max-w-lg">
              Manage your hospital profile, doctor roster, and patient-facing information from this dashboard.
            </p>
          </div>
          {/* Decorative */}
          <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute right-20 -bottom-12 w-36 h-36 rounded-full bg-white/8 pointer-events-none" />
        </div>

        {/* ── Hospital Profile Card ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600 flex-shrink-0">
                <Building2 size={24} />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">{hospital?.name}</h2>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
                  <MapPin size={13} />
                  <span>{hospital?.location || 'Location not set'}</span>
                </div>
                {hospital?.accreditation && (
                  <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                    <Award size={11} /> {hospital.accreditation}
                  </span>
                )}
              </div>
            </div>
            <Link href="/hospitals/dashboard/profile"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-primary-600 border border-primary-200 hover:bg-primary-50 transition-colors flex-shrink-0">
              <Edit3 size={12} />
              Edit Profile
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-gray-50">
            <MiniStat label="Beds"             value={hospital?.beds}                  icon={BedDouble}  color="bg-blue-50 text-blue-500" />
            <MiniStat label="Success Rate"     value={hospital?.successRate ? `${hospital.successRate}%` : null} icon={TrendingUp}  color="bg-emerald-50 text-emerald-500" />
            <MiniStat label="Rating"           value={hospital?.rating ? `${hospital.rating} ★` : null}          icon={Star}        color="bg-amber-50 text-amber-500" />
            <MiniStat label="Int'l Patients"   value={hospital?.patientCountInternational}                        icon={Users}       color="bg-purple-50 text-purple-500" />
          </div>
        </div>

        {/* ── Quick Actions ── */}
        <div>
          <h2 className="text-base font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <ActionCard
              href="/hospitals/dashboard/doctors"
              icon={Stethoscope}
              title="Manage Doctors"
              desc="Add, edit, or remove doctor profiles from your hospital roster."
              cta="Open Doctor Roster"
              gradient="linear-gradient(135deg, #062D38 0%, #1A8A92 100%)"
            />
            <ActionCard
              href="/hospitals/dashboard/profile"
              icon={Building2}
              title="Hospital Profile"
              desc="Update your hospital's name, location, beds, accreditation, and more."
              cta="Edit Profile"
              gradient="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
            />
            <ActionCard
              href="/hospitals/dashboard/doctors"
              icon={Plus}
              title="Add New Doctor"
              desc="Quickly onboard a new specialist to your hospital's public profile."
              cta="Add Doctor"
              gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
            />
          </div>
        </div>

        {/* ── Info callout ── */}
        <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-primary-50 border border-primary-100">
          <div className="text-primary-500 mt-0.5 flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <p className="text-sm text-primary-700 leading-relaxed">
            <strong>Tip:</strong> Your hospital profile and doctor listings are visible to international patients browsing the MedScale marketplace. Keep them up to date to increase inquiries.
          </p>
        </div>

      </div>
    </div>
  );
}
