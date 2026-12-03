'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Users, Activity, IndianRupee, Star,
  Search, ChevronLeft, ArrowUpRight
} from 'lucide-react';
import adminService from '@/lib/api/adminService';
import { formatCurrency } from '@/lib/utils/currency';

function initials(name = '') {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

const AVATAR_PALETTE = [
  '#1A6EBD', '#7C3AED', '#0F6E56', '#993C1D',
  '#B45309', '#0B4F6C', '#6D28D9', '#065F46',
];
function avatarBg(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return AVATAR_PALETTE[Math.abs(h) % AVATAR_PALETTE.length];
}

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput), 380);
    return () => clearTimeout(t);
  }, [searchInput]);

  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      const res = await adminService.listDoctors(params);
      setDoctors(res.data?.doctors || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { fetchDoctors(); }, [fetchDoctors]);

  const stats = useMemo(() => {
    const specialties = new Set(doctors.map(d => d.specialty).filter(Boolean));
    const avgFee = doctors.length
      ? doctors.reduce((s, d) => s + Number(d.fee || 0), 0) / doctors.length
      : 0;
    const avgRating = doctors.length
      ? doctors.reduce((s, d) => s + Number(d.rating || 0), 0) / doctors.length
      : 0;
    return {
      total: doctors.length,
      specialties: specialties.size,
      avgFee: Math.round(avgFee),
      avgRating: avgRating.toFixed(1),
    };
  }, [doctors]);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div
        className="p-4 sm:p-6 space-y-4 sm:space-y-6"
        style={{ animation: 'fadeInUp 0.3s cubic-bezier(0.22,1,0.36,1) forwards' }}
      >
        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-0 sm:justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#1A6EBD] uppercase tracking-widest">
              Global Platform Administration
            </span>
            <h1 className="text-[20px] sm:text-[22px] font-extrabold text-[#0F2A47] tracking-tight mt-0.5">
              Doctor Registry
            </h1>
            <p className="text-[13px] text-[#64748B] mt-0.5">
              All licensed doctors registered across platform hospitals
            </p>
          </div>
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-white text-[#475569] hover:text-[#0F2A47] text-[13px] font-semibold transition-colors self-start"
          >
            <ChevronLeft size={14} />
            Back to Dashboard
          </Link>
        </div>

        {/* ── KPI Strip ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: Users, label: 'Total Doctors', value: stats.total, iconBg: 'bg-[#EBF4FF] text-[#1A6EBD]' },
            { icon: Activity, label: 'Specialties', value: stats.specialties, iconBg: 'bg-[#F3EFFE] text-[#7C3AED]' },
            { icon: IndianRupee, label: 'Avg. Consult Fee', value: stats.total ? `₹${stats.avgFee}` : '—', iconBg: 'bg-[#FFF8E1] text-[#F59E0B]' },
            { icon: Star, label: 'Avg. Rating', value: stats.avgRating, iconBg: 'bg-[#E8F5E9] text-[#22A06B]' },
          ].map(({ icon: Icon, label, value, iconBg }) => (
            <div
              key={label}
              className="bg-white border border-[#E4E9EF] rounded-[10px] p-3 sm:p-4 shadow-sm flex items-center gap-2.5 sm:gap-3 hover:shadow-md transition-shadow duration-150"
            >
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
                <Icon size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] sm:text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider truncate">{label}</p>
                <p className="text-xl sm:text-2xl font-bold text-[#0F2A47] font-mono leading-tight">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Table Card ── */}
        <div className="bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm overflow-hidden">

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 sm:px-5 py-3 sm:py-4 border-b border-[#F1F5F9]">
            <div className="relative w-full sm:max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search by name or specialty…"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-[6px] border border-[#E4E9EF] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] text-[13px] placeholder:text-[#94A3B8] transition-colors"
              />
            </div>
            <span className="text-[12px] text-[#94A3B8] font-medium shrink-0">
              {doctors.length} doctor{doctors.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
            <table className="w-full text-left" style={{ minWidth: '640px' }}>
              <thead>
                <tr className="bg-[#F8FAFB] border-b border-[#F1F5F9]">
                  {['Doctor', 'Specialty', 'Hospital', 'Experience', 'Fee', 'Rating', ''].map(col => (
                    <th
                      key={col}
                      className="px-4 sm:px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F8FAFB]">
                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="px-4 sm:px-5 py-4">
                          <div className="h-3.5 rounded bg-[#F1F5F9] animate-pulse" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : doctors.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-14 text-center">
                      <Users size={36} className="mx-auto text-[#CBD5E1] mb-3" />
                      <p className="text-[13px] font-semibold text-[#94A3B8]">
                        {search ? `No doctors match "${search}"` : 'No doctors registered yet'}
                      </p>
                      <p className="text-[11px] text-[#CBD5E1] mt-1">
                        Try adjusting your search query
                      </p>
                    </td>
                  </tr>
                ) : (
                  doctors.map(doc => (
                    <tr
                      key={doc.id}
                      className="hover:bg-[#F8FAFB] transition-colors duration-100 cursor-pointer"
                    >
                      {/* Doctor */}
                      <td className="px-4 sm:px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold shrink-0"
                            style={{ background: avatarBg(doc.name) }}
                          >
                            {initials(doc.name)}
                          </div>
                          <div>
                            <p className="text-[13px] font-bold text-[#0F2A47] leading-tight">{doc.name}</p>
                            <p className="text-[11px] text-[#94A3B8] font-mono">{doc.id?.slice(0, 8)}…</p>
                          </div>
                        </div>
                      </td>

                      {/* Specialty */}
                      <td className="px-4 sm:px-5 py-3.5">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EBF4FF] text-[#1A6EBD] whitespace-nowrap">
                          {doc.specialty || '—'}
                        </span>
                      </td>

                      {/* Hospital */}
                      <td className="px-4 sm:px-5 py-3.5">
                        <p className="text-[13px] font-semibold text-[#0F2A47] leading-tight whitespace-nowrap">
                          {doc.hospital?.name || '—'}
                        </p>
                        <p className="text-[11px] text-[#94A3B8]">{doc.hospital?.location || ''}</p>
                      </td>

                      {/* Experience */}
                      <td className="px-4 sm:px-5 py-3.5">
                        {doc.experience != null ? (
                          <span className="inline-flex px-2.5 py-0.5 rounded-[6px] text-[11px] font-semibold bg-[#F3EFFE] text-[#7C3AED] whitespace-nowrap">
                            {doc.experience} yrs
                          </span>
                        ) : (
                          <span className="text-[#CBD5E1]">—</span>
                        )}
                      </td>

                      {/* Fee */}
                      <td className="px-4 sm:px-5 py-3.5 text-[13px] font-bold text-[#0F2A47] font-mono whitespace-nowrap">
                        {doc.fee != null ? formatCurrency(doc.fee, doc.currency || 'INR') : '—'}
                      </td>

                      {/* Rating */}
                      <td className="px-4 sm:px-5 py-3.5">
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                          <span className="text-[13px] font-semibold text-[#0F2A47] font-mono">
                            {Number(doc.rating || 0).toFixed(1)}
                          </span>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="px-4 sm:px-5 py-3.5 text-right">
                        <Link href={`/admin/dashboard/doctors/${doc.id}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] border border-[#E4E9EF] hover:border-[#1A6EBD] bg-white hover:bg-[#EBF4FF] text-[12px] font-bold text-[#64748B] hover:text-[#1A6EBD] transition-all whitespace-nowrap">
                          View Profile
                          <ArrowUpRight size={11} />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}