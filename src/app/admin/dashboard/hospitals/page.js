'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Building2, ShieldCheck, Clock, XOctagon, Search,
  Check, X, Trash2, Globe, MapPin, BedDouble, Award,
  TrendingUp, Users, ChevronRight, Plus
} from 'lucide-react';
import adminService from '@/lib/api/adminService';
import { formatCurrency } from '@/lib/utils/currency';

// ─── Hospital Doctors Panel ───────────────────────────────────────────────────
function HospitalDoctorsPanel({ hospitalId }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hospitalId) return;
    setLoading(true);
    adminService.listDoctors({ hospitalId })
      .then(res => setDoctors(res.data?.doctors || []))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, [hospitalId]);

  if (loading) return (
    <div className="flex items-center gap-2 text-[#94A3B8] text-sm py-4">
      <div className="w-4 h-4 rounded-full border-2 border-[#E4E9EF] border-t-[#1A6EBD] animate-spin" />
      Loading doctors…
    </div>
  );

  if (!doctors.length) return (
    <div className="py-6 text-center">
      <Users size={28} className="mx-auto text-[#CBD5E1] mb-2" />
      <p className="text-[#94A3B8] text-sm">No doctors registered under this hospital yet.</p>
    </div>
  );

  return (
    <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
      {doctors.map(d => (
        <div key={d.id} className="flex items-center justify-between bg-[#F8FAFB] px-4 py-2.5 rounded-lg border border-[#E4E9EF]">
          <div>
            <p className="text-sm font-semibold text-[#0F2A47]">{d.name}</p>
            <p className="text-xs text-[#64748B]">{d.specialty}</p>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
            <span>{d.experience != null ? `${d.experience} yrs` : '—'}</span>
            <span className="font-semibold text-[#0F2A47] tabular-nums">{d.fee != null ? formatCurrency(d.fee, d.currency) : '—'}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Review Modal ─────────────────────────────────────────────────────────────
function ReviewModal({ hospital, onClose, onStatusUpdate, onDelete, loading }) {
  const [activeTab, setActiveTab] = useState('info');
  if (!hospital) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-[#0F2A47]/40 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="w-full max-w-2xl bg-white border border-[#E4E9EF] rounded-[10px] shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
          style={{ animation: 'fadeInUp 0.25s cubic-bezier(0.22,1,0.36,1) forwards' }}
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#E4E9EF] flex items-center justify-between">
            <div>
              <h2 className="text-[16px] font-bold text-[#0F2A47]">Review Hospital Credentials</h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">Validate information before changing platform status.</p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F2A47] hover:bg-[#F8FAFB] transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#E4E9EF] px-6">
            {[{ id: 'info', label: 'Hospital Info' }, { id: 'doctors', label: 'Doctors' }].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#1A6EBD] text-[#1A6EBD]'
                    : 'border-transparent text-[#64748B] hover:text-[#0F2A47]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            {activeTab === 'info' && (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-[10px] bg-[#EBF4FF] flex items-center justify-center text-[#1A6EBD]">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0F2A47]">{hospital.name}</h3>
                    <p className="text-[#94A3B8] text-xs flex items-center gap-1 mt-0.5">
                      <MapPin size={11} /> {hospital.address || 'No address provided'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-[#F8FAFB] p-4 rounded-[10px] border border-[#E4E9EF]">
                  <div>
                    <span className="text-[#94A3B8] text-[10px] font-bold block uppercase tracking-wider">Location</span>
                    <span className="text-sm font-bold flex items-center gap-1 mt-0.5 text-[#0F2A47]">
                      <Globe size={13} className="text-[#1A6EBD]" /> {hospital.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8] text-[10px] font-bold block uppercase tracking-wider">Accreditation</span>
                    <span className="text-sm font-bold flex items-center gap-1 mt-0.5 text-[#0F2A47]">
                      <Award size={13} className="text-[#F59E0B]" /> {hospital.accreditation || 'None'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Beds', value: hospital.beds || 0, icon: BedDouble, color: 'text-[#1A6EBD]' },
                    { label: 'Success Rate', value: hospital.successRate != null ? `${Number(hospital.successRate).toFixed(1)}%` : '—', icon: TrendingUp, color: 'text-[#22A06B]' },
                    { label: 'Patients', value: Number(hospital.patientCountDomestic || 0) + Number(hospital.patientCountInternational || 0), icon: Users, color: 'text-[#F59E0B]' },
                  ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="bg-[#F8FAFB] p-4 rounded-[10px] border border-[#E4E9EF] text-center">
                      <span className="text-[#94A3B8] text-[10px] font-bold block uppercase tracking-wider">{label}</span>
                      <span className={`text-lg font-bold flex items-center justify-center gap-1.5 mt-1 text-[#0F2A47]`}>
                        <Icon size={15} className={color} /> {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#FFF8E1] border border-[#F59E0B]/20 p-4 rounded-[10px] space-y-1.5">
                  <h4 className="text-[10px] font-bold text-[#F59E0B] uppercase tracking-wider">Verification Checklist</h4>
                  <ul className="text-xs text-[#475569] space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Verify national healthcare registration documents.</li>
                    <li>Confirm listed address matches official physical presence.</li>
                    <li>Ensure contact point details belong to licensed entity administrators.</li>
                  </ul>
                </div>
              </>
            )}

            {activeTab === 'doctors' && (
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-[#1A6EBD] uppercase tracking-wider">Registered Doctors</h4>
                <HospitalDoctorsPanel hospitalId={hospital.id} />
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E4E9EF] bg-[#F8FAFB] flex items-center justify-between">
            <button
              onClick={() => { if (confirm('Delete this hospital from the platform entirely?')) { onDelete(hospital.id); } }}
              disabled={loading}
              className="flex items-center gap-1.5 px-4 py-2 rounded-[6px] border border-[#E84040]/30 hover:border-[#E84040] bg-[#FFEBEE] hover:bg-[#FFEBEE] text-[#E84040] transition-all text-sm font-semibold disabled:opacity-50"
            >
              <Trash2 size={14} />
              Delete Hospital
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => onStatusUpdate(hospital.id, 'rejected')}
                disabled={loading}
                className="flex items-center gap-1.5 px-4 py-2 rounded-[6px] border border-[#E4E9EF] hover:border-[#E84040]/50 bg-white text-[#64748B] hover:text-[#E84040] transition-all text-sm font-semibold disabled:opacity-50"
              >
                <X size={14} />
                Reject
              </button>
              <button
                onClick={() => onStatusUpdate(hospital.id, 'approved')}
                disabled={loading}
                className="flex items-center gap-1.5 px-5 py-2 rounded-[6px] bg-[#1A6EBD] hover:bg-[#134F8A] text-white transition-all text-sm font-bold disabled:opacity-50"
              >
                <Check size={14} />
                Approve
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [actionError, setActionError] = useState('');

  const fetchHospitals = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const res = await adminService.listHospitals(params);
      setHospitals(res.data?.hospitals || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => { fetchHospitals(); }, [fetchHospitals]);

  const handleStatusUpdate = async (id, newStatus) => {
    setModalLoading(true);
    setActionError('');
    try {
      await adminService.updateHospitalStatus(id, newStatus);
      setSelectedHospital(null);
      fetchHospitals();
    } catch (err) {
      setActionError(err.message || 'Failed to update status.');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setModalLoading(true);
    setActionError('');
    try {
      await adminService.deleteHospital(id);
      setSelectedHospital(null);
      fetchHospitals();
    } catch (err) {
      setActionError(err.message || 'Failed to delete hospital.');
    } finally {
      setModalLoading(false);
    }
  };

  const stats = useMemo(() => ({
    total: hospitals.length,
    pending: hospitals.filter(h => h.status === 'pending').length,
    approved: hospitals.filter(h => h.status === 'approved').length,
    rejected: hospitals.filter(h => h.status === 'rejected').length,
  }), [hospitals]);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-[22px] font-bold text-[#0F2A47] tracking-tight">Hospital Registry</h1>
            <p className="text-sm text-[#64748B] mt-0.5">Review, approve and manage all registered hospitals</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/dashboard/doctors"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-white text-[#475569] hover:text-[#0F2A47] text-sm font-semibold transition-colors"
            >
              Manage Doctors
            </Link>
            <Link
              href="/admin/dashboard/specialties"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-white text-[#475569] hover:text-[#0F2A47] text-sm font-semibold transition-colors"
            >
              Manage Specialties
            </Link>
          </div>
        </div>

        {actionError && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center justify-between gap-3">
            <span>{actionError}</span>
            <button onClick={() => setActionError('')} className="text-xs font-semibold underline cursor-pointer">Dismiss</button>
          </div>
        )}

        {/* KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Building2, label: 'Total Hospitals', value: stats.total, bg: 'bg-[#EBF4FF] text-[#1A6EBD]' },
            { icon: Clock, label: 'Pending Review', value: stats.pending, bg: 'bg-[#FFF8E1] text-[#F59E0B]' },
            { icon: ShieldCheck, label: 'Approved', value: stats.approved, bg: 'bg-[#E8F5E9] text-[#22A06B]' },
            { icon: XOctagon, label: 'Rejected', value: stats.rejected, bg: 'bg-[#FFEBEE] text-[#E84040]' },
          ].map(({ icon: Icon, label, value, bg }) => (
            <div key={label} className="bg-white border border-[#E4E9EF] rounded-[10px] p-4 shadow-sm flex items-center gap-3 hover:shadow-md transition-shadow duration-150">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${bg}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">{label}</p>
                <p className="text-2xl font-bold text-[#0F2A47] font-mono leading-tight">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table Card */}
        <div className="bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 py-4 border-b border-[#F1F5F9]">
            <div className="relative w-full sm:max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search hospital name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-[6px] border border-[#E4E9EF] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] text-sm placeholder:text-[#94A3B8] transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
              {['', 'pending', 'approved', 'rejected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-[6px] text-[11px] font-bold uppercase tracking-wider border transition-all ${
                    statusFilter === status
                      ? 'bg-[#1A6EBD] border-[#1A6EBD] text-white'
                      : 'bg-white border-[#E4E9EF] text-[#64748B] hover:border-[#1A6EBD]/40 hover:text-[#1A6EBD]'
                  }`}
                >
                  {status || 'All'}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#F8FAFB] border-b border-[#F1F5F9]">
                  {['Hospital Name', 'Location', 'Beds', 'Success Rate', 'Patients', 'Status', ''].map((col) => (
                    <th key={col} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FAFB]">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="px-5 py-4">
                          <div className="h-3.5 rounded bg-[#F1F5F9] animate-pulse" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : hospitals.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-14 text-center">
                      <Building2 size={36} className="mx-auto text-[#CBD5E1] mb-3" />
                      <p className="text-sm font-semibold text-[#94A3B8]">No hospital listings match your query</p>
                      <p className="text-xs text-[#CBD5E1] mt-1">Try adjusting your search or filter</p>
                    </td>
                  </tr>
                ) : (
                  hospitals.map((hospital) => (
                    <tr key={hospital.id} className="hover:bg-[#F8FAFB] cursor-pointer transition-colors duration-100">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#EBF4FF] flex items-center justify-center shrink-0">
                            <Building2 size={13} className="text-[#1A6EBD]" />
                          </div>
                          <span className="text-[13px] font-bold text-[#0F2A47]">{hospital.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[13px] text-[#475569]">{hospital.location || '—'}</td>
                      <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569] font-semibold">{hospital.beds || 0}</td>
                      <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569]">
                        {hospital.successRate != null ? `${Number(hospital.successRate).toFixed(1)}%` : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569]">
                        {Number(hospital.patientCountDomestic || 0) + Number(hospital.patientCountInternational || 0)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          hospital.status === 'approved' ? 'bg-[#E8F5E9] text-[#22A06B]' :
                          hospital.status === 'rejected' ? 'bg-[#FFEBEE] text-[#E84040]' :
                          'bg-[#FFF8E1] text-[#F59E0B]'
                        }`}>
                          {(hospital.status || 'pending').charAt(0).toUpperCase() + (hospital.status || 'pending').slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => setSelectedHospital(hospital)}
                          className="px-3 py-1.5 rounded-[6px] border border-[#E4E9EF] hover:border-[#1A6EBD] bg-white hover:bg-[#EBF4FF] text-[12px] font-bold text-[#64748B] hover:text-[#1A6EBD] transition-all"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ReviewModal
        hospital={selectedHospital}
        onClose={() => setSelectedHospital(null)}
        onStatusUpdate={handleStatusUpdate}
        onDelete={handleDelete}
        loading={modalLoading}
      />
    </>
  );
}
