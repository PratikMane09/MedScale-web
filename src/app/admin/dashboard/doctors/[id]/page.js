'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, User, Activity, Star, MapPin, IndianRupee, X } from 'lucide-react';
import adminService from '@/lib/api/adminService';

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

export default function DoctorDetailPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuspending, setIsSuspending] = useState(false);
  
  const [editForm, setEditForm] = useState({
    name: '',
    specialty: '',
    experience: 0,
    fee: 0,
  });

  const fetchDoctor = async () => {
    try {
      const res = await adminService.getDoctor(id);
      const found = res.data?.doctor;
      setDoctor(found || null);
      if (found) {
        setEditForm({
          name: found.name || '',
          specialty: found.specialty || '',
          experience: found.experience || 0,
          fee: found.fee || 0,
        });
      }
    } catch (err) {
      console.error(err);
      setDoctor(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctor();
  }, [id]);

  const handleSuspendToggle = async () => {
    setIsSuspending(true);
    try {
      await adminService.updateDoctor(id, { isActive: !doctor.isActive });
      await fetchDoctor();
    } catch (err) {
      console.error('Failed to update suspension status', err);
    } finally {
      setIsSuspending(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await adminService.updateDoctor(id, {
        name: editForm.name,
        specialty: editForm.specialty,
        experience: Number(editForm.experience),
        fee: Number(editForm.fee),
      });
      await fetchDoctor();
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update doctor', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-[50vh]">
        <div className="w-8 h-8 rounded-full border-4 border-[#1A6EBD]/20 border-t-[#1A6EBD] animate-spin" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold text-[#0F2A47]">Doctor not found</h2>
        <Link href="/admin/dashboard/doctors" className="text-[#1A6EBD] hover:underline mt-4 inline-block">
          Return to Doctors List
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="p-4 sm:p-6 space-y-6" style={{ animation: 'fadeInUp 0.3s cubic-bezier(0.22,1,0.36,1) forwards' }}>
        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/dashboard/doctors"
              className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-[#E4E9EF] transition-colors"
              aria-label="Back to doctors"
            >
              <ChevronLeft size={20} className="text-[#64748B]" />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-[22px] font-extrabold text-[#0F2A47] tracking-tight">Doctor Profile</h1>
                {!doctor.isActive && (
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E84040] bg-[#FEE2E2] rounded border border-[#FECACA]">
                    Suspended
                  </span>
                )}
              </div>
              <p className="text-[13px] text-[#64748B] font-mono mt-0.5">ID: {doctor.id}</p>
            </div>
          </div>
        </div>

        {/* ── Profile Card ── */}
        <div className={`bg-white rounded-2xl shadow-sm border ${doctor.isActive ? 'border-[#E4E9EF]' : 'border-[#FECACA]'} overflow-hidden transition-colors`}>
          <div className={`h-24 bg-gradient-to-r ${doctor.isActive ? 'from-[#1A6EBD] to-[#0B4F6C]' : 'from-[#9ca3af] to-[#4b5563]'}`} />
          
          <div className="px-6 pb-6 relative">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Avatar */}
              <div
                className={`w-24 h-24 rounded-2xl flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-sm -mt-10 shrink-0 ${!doctor.isActive && 'grayscale opacity-70'}`}
                style={{ background: avatarBg(doctor.name) }}
              >
                {initials(doctor.name)}
              </div>

              {/* Info */}
              <div className="flex-1 mt-2 sm:mt-4">
                <h2 className={`text-2xl font-bold ${doctor.isActive ? 'text-[#0F2A47]' : 'text-[#64748B]'}`}>{doctor.name}</h2>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold bg-[#EBF4FF] text-[#1A6EBD]">
                    <Activity size={14} />
                    {doctor.specialty || 'General'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold bg-[#F8FAFB] border border-[#E4E9EF] text-[#64748B]">
                    <MapPin size={14} />
                    {doctor.hospital?.name || 'Unassigned'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="w-full sm:w-auto flex flex-col gap-2 mt-4 sm:mt-4">
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 rounded-[8px] bg-[#1A6EBD] text-white font-semibold text-sm hover:bg-[#155A9C] transition-colors shadow-sm"
                >
                  Edit Doctor
                </button>
                <button 
                  onClick={handleSuspendToggle}
                  disabled={isSuspending}
                  className={`px-4 py-2 rounded-[8px] border font-semibold text-sm transition-colors shadow-sm flex justify-center items-center ${
                    doctor.isActive 
                    ? 'border-[#FECACA] text-[#E84040] hover:bg-[#FEE2E2]' 
                    : 'border-[#A7F3D0] text-[#059669] hover:bg-[#D1FAE5]'
                  } disabled:opacity-50`}
                >
                  {isSuspending ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    doctor.isActive ? 'Suspend Account' : 'Activate Account'
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#F1F5F9]">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${doctor.isActive ? 'bg-[#FFF8E1] text-[#F59E0B]' : 'bg-gray-100 text-gray-400'} flex items-center justify-center shrink-0 transition-colors`}>
                  <IndianRupee size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#94A3B8] uppercase">Consult Fee</p>
                  <p className={`text-lg font-bold ${doctor.isActive ? 'text-[#0F2A47]' : 'text-[#64748B]'}`}>₹{doctor.fee || '—'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${doctor.isActive ? 'bg-[#E8F5E9] text-[#22A06B]' : 'bg-gray-100 text-gray-400'} flex items-center justify-center shrink-0 transition-colors`}>
                  <Star size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#94A3B8] uppercase">Avg Rating</p>
                  <p className={`text-lg font-bold ${doctor.isActive ? 'text-[#0F2A47]' : 'text-[#64748B]'}`}>{Number(doctor.rating || 0).toFixed(1)} / 5.0</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${doctor.isActive ? 'bg-[#F3EFFE] text-[#7C3AED]' : 'bg-gray-100 text-gray-400'} flex items-center justify-center shrink-0 transition-colors`}>
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#94A3B8] uppercase">Experience</p>
                  <p className={`text-lg font-bold ${doctor.isActive ? 'text-[#0F2A47]' : 'text-[#64748B]'}`}>{doctor.experience ? `${doctor.experience} Years` : '—'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Edit Modal ── */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" style={{ animation: 'fadeIn 0.2s ease-out' }}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col" style={{ animation: 'slideUp 0.3s ease-out' }}>
            <div className="px-6 py-4 border-b border-[#E4E9EF] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#0F2A47]">Edit Doctor Profile</h3>
              <button 
                onClick={() => setIsEditing(false)}
                className="p-1 text-[#64748B] hover:text-[#0F2A47] hover:bg-[#F8FAFB] rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-bold text-[#0F2A47] mb-1.5">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-[#E4E9EF] rounded-lg bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-[13px] font-bold text-[#0F2A47] mb-1.5">Specialty</label>
                <input 
                  required
                  type="text" 
                  value={editForm.specialty}
                  onChange={(e) => setEditForm({...editForm, specialty: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-[#E4E9EF] rounded-lg bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white transition-colors"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold text-[#0F2A47] mb-1.5">Experience (Years)</label>
                  <input 
                    required
                    type="number" 
                    min="0"
                    value={editForm.experience}
                    onChange={(e) => setEditForm({...editForm, experience: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-[#E4E9EF] rounded-lg bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold text-[#0F2A47] mb-1.5">Consult Fee (₹)</label>
                  <input 
                    required
                    type="number" 
                    min="0"
                    value={editForm.fee}
                    onChange={(e) => setEditForm({...editForm, fee: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-[#E4E9EF] rounded-lg bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white transition-colors"
                  />
                </div>
              </div>
              
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E4E9EF] mt-6">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-sm font-semibold text-[#64748B] hover:text-[#0F2A47] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#1A6EBD] hover:bg-[#155A9C] rounded-lg shadow-sm transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(10px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
      `}</style>
    </>
  );
}
