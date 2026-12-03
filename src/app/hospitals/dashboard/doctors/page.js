'use client';

import { useState, useEffect, useCallback, useMemo, useRef, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import {
  useReactTable, getCoreRowModel, getPaginationRowModel, flexRender,
} from '@tanstack/react-table';
import { getDoctors, addDoctor, updateDoctor, deleteDoctor } from '@/lib/api/doctorService';
import specialtyService from '@/lib/api/specialtyService';
import { uploadService } from '@/lib/api/uploadService';
import { formatCurrency } from '@/lib/utils/currency';
import Image from 'next/image';

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  Plus:     () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Search:   () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Edit:     () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Trash:    () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  X:        () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  ChevronL: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevronR: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="9 18 15 12 9 6"/></svg>,
  Doctor:   () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Star:     () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-amber-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Coins:    () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>,
  Award:    () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
  Spinner:  () => <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>,
  Upload:   () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function initials(name = '') {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}
function avatarColor(name = '') {
  const colors = ['#1A8A92','#0B4F6C','#0E6689','#3DB8BF','#6366f1','#8b5cf6','#ec4899','#f59e0b'];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return colors[Math.abs(h) % colors.length];
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  const bg = type === 'success'
    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
    : 'bg-red-50 border-red-300 text-red-800';
  return (
    <div className={`fixed top-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-xl border shadow-lg text-sm font-medium ${bg}`}
      style={{ animation: 'fadeInUp 0.35s cubic-bezier(0.22,1,0.36,1) forwards' }}>
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100"><Icon.X /></button>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, sub, gradient }) {
  return (
    <div className="relative overflow-hidden rounded-2xl p-5 flex items-center gap-4 shadow-md"
      style={{ background: gradient }}>
      <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white">{icon}</div>
      <div>
        <p className="text-white/70 text-xs font-semibold uppercase tracking-wider">{label}</p>
        <p className="text-white text-2xl font-extrabold leading-tight">{value}</p>
        {sub && <p className="text-white/60 text-xs mt-0.5">{sub}</p>}
      </div>
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />
    </div>
  );
}

// ─── Skeleton Row ─────────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <tr>{[1,2,3,4,5,6].map((i) => (
      <td key={i} className="px-4 py-4">
        <div className="h-4 rounded-lg bg-gray-100 animate-pulse" style={{ width: `${60 + i * 10}%` }} />
      </td>
    ))}</tr>
  );
}

// ─── Specialty Select Dropdown ────────────────────────────────────────────────
function SpecialtySelect({ value, onChange, options = [], error }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all outline-none focus:ring-2 bg-gray-50 appearance-none
        ${error
          ? 'border-red-300 focus:ring-red-200'
          : 'border-gray-200 focus:border-primary-600 focus:ring-primary-100 focus:bg-white'}`}
    >
      <option value="">Select a specialty…</option>
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

// ─── Slide-over Form ──────────────────────────────────────────────────────────
function DoctorSlideOver({ open, onClose, initial, hospitalId, onSaved, specialtySuggestions, baseCurrency = 'INR' }) {
  const isEdit = !!initial;
  const [form, setForm]     = useState({ name: '', specialty: '', experience: '', fee: '', imageUrl: '', currency: baseCurrency });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const firstInput          = useRef(null);
  const fileInputRef        = useRef(null);

  useEffect(() => {
    if (open) {
      setForm(initial
        ? { name: initial.name, specialty: initial.specialty, experience: String(initial.experience ?? ''), fee: String(initial.fee ?? ''), imageUrl: initial.imageUrl || '', currency: initial.currency || baseCurrency }
        : { name: '', specialty: '', experience: '', fee: '', imageUrl: '', currency: baseCurrency });
      setErrors({});
      setTimeout(() => firstInput.current?.focus(), 80);
    }
  }, [open, initial]);

  const validate = () => {
    const e = {};
    if (!form.name.trim())      e.name      = 'Name is required.';
    if (!form.specialty.trim()) e.specialty  = 'Specialty is required.';
    if (form.experience && (isNaN(form.experience) || Number(form.experience) < 0)) e.experience = 'Enter a valid number.';
    if (form.fee        && (isNaN(form.fee)        || Number(form.fee)        < 0)) e.fee        = 'Enter a valid amount.';
    return e;
  };

  const set = (field) => (val) => {
    const value = typeof val === 'string' && val.nativeEvent ? val.target.value : val;
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const handleInputChange = (field) => (e) => set(field)(e.target.value);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const url = await uploadService.uploadImage(file);
      setForm((p) => ({ ...p, imageUrl: url }));
    } catch (err) {
      setErrors({ ...errors, imageUrl: err?.message || 'Failed to upload image.' });
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      const payload = {
        name:       form.name.trim(),
        specialty:  form.specialty.trim(),
        ...(form.experience !== '' && { experience: Number(form.experience) }),
        ...(form.fee        !== '' && { fee:        Number(form.fee)        }),
        ...(form.imageUrl   !== '' && { imageUrl:   form.imageUrl           }),
        currency:   form.currency,
      };
      const saved = isEdit
        ? await updateDoctor(hospitalId, initial.id, payload)
        : await addDoctor(hospitalId, payload);
      onSaved(saved, isEdit);
    } catch (err) {
      setErrors({ _global: err?.message || 'Something went wrong.' });
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md flex flex-col bg-white shadow-2xl"
        style={{ animation: 'slideInRight 0.35s cubic-bezier(0.22,1,0.36,1) forwards' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b"
          style={{ background: 'linear-gradient(135deg, #062D38 0%, #1A8A92 100%)' }}>
          <div>
            <h2 className="text-white font-bold text-lg">{isEdit ? 'Edit Doctor' : 'Add New Doctor'}</h2>
            <p className="text-white/60 text-xs mt-0.5">{isEdit ? "Update the doctor's profile." : 'Onboard a new specialist.'}</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors">
            <Icon.X />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {errors._global && (
            <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{errors._global}</div>
          )}

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
            <input ref={firstInput} value={form.name} onChange={handleInputChange('name')} placeholder="e.g. Dr. Priya Mehta"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all outline-none focus:ring-2
                ${errors.name ? 'border-red-300 bg-red-50 focus:ring-red-200' : 'border-gray-200 bg-gray-50 focus:border-primary-600 focus:ring-primary-100 focus:bg-white'}`} />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Profile Photo</label>
            <div className="flex flex-col gap-3">
              {form.imageUrl && (
                <div className="w-24 h-24 rounded-full overflow-hidden border border-gray-200 relative group mx-auto mb-2">
                  <Image src={form.imageUrl} alt="Preview" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="text-white text-xs font-semibold">Change</button>
                  </div>
                </div>
              )}
              {!form.imageUrl && (
                <button type="button" onClick={() => fileInputRef.current?.click()}
                  className="w-full h-24 rounded-xl border-2 border-dashed border-gray-300 hover:border-primary-500 hover:bg-primary-50 transition-colors flex flex-col items-center justify-center gap-1.5 text-gray-500 hover:text-primary-600">
                  <Icon.Upload />
                  <span className="text-xs font-medium">Upload Photo</span>
                </button>
              )}
              {uploadingImage && <div className="text-xs text-primary-600 font-medium text-center flex items-center justify-center gap-1.5"><Icon.Spinner /> Uploading...</div>}
              <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
              {errors.imageUrl && <p className="mt-1 text-xs text-red-500 text-center">{errors.imageUrl}</p>}
            </div>
          </div>

          {/* Specialty — dropdown from platform */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Specialty <span className="text-red-500">*</span>
            </label>
            <SpecialtySelect
              value={form.specialty}
              onChange={set('specialty')}
              options={specialtySuggestions}
              error={!!errors.specialty}
            />
            {errors.specialty && <p className="mt-1 text-xs text-red-500">{errors.specialty}</p>}
          </div>

          {/* Experience + Fee */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Experience (years)</label>
              <input type="number" min="0" max="70" value={form.experience} onChange={handleInputChange('experience')} placeholder="e.g. 12"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all outline-none focus:ring-2
                  ${errors.experience ? 'border-red-300 bg-red-50 focus:ring-red-200' : 'border-gray-200 bg-gray-50 focus:border-primary-600 focus:ring-primary-100 focus:bg-white'}`} />
              {errors.experience && <p className="mt-1 text-xs text-red-500">{errors.experience}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Consultation Fee ({form.currency})</label>
              <input type="number" min="0" step="0.01" value={form.fee} onChange={handleInputChange('fee')} placeholder="e.g. 1500"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all outline-none focus:ring-2
                  ${errors.fee ? 'border-red-300 bg-red-50 focus:ring-red-200' : 'border-gray-200 bg-gray-50 focus:border-primary-600 focus:ring-primary-100 focus:bg-white'}`} />
              {errors.fee && <p className="mt-1 text-xs text-red-500">{errors.fee}</p>}
            </div>
          </div>

        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex gap-3">
          <button type="button" onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-60 hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #1A8A92, #0B4F6C)' }}>
            {saving && <Icon.Spinner />}
            {isEdit ? 'Save Changes' : 'Add Doctor'}
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Delete Confirm ───────────────────────────────────────────────────────────
function DeleteConfirmRow({ doctor, onConfirm, onCancel, loading }) {
  return (
    <tr className="bg-red-50">
      <td colSpan={6} className="px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-red-700">Remove <strong>{doctor.name}</strong>? This cannot be undone.</p>
          <div className="flex gap-2">
            <button onClick={onCancel} className="px-3 py-1.5 text-xs rounded-lg border border-gray-300 text-gray-600 hover:bg-white font-medium">Cancel</button>
            <button onClick={() => onConfirm(doctor.id)} disabled={loading}
              className="px-3 py-1.5 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium flex items-center gap-1.5 disabled:opacity-60">
              {loading && <Icon.Spinner />}
              Yes, Delete
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function DoctorsPage() {
  const router = useRouter();
  const [auth, setAuth]               = useState(null);
  const [doctors, setDoctors]         = useState([]);
  const [total, setTotal]             = useState(0);
  const [totalPages, setTotalPages]   = useState(1);
  const [page, setPage]               = useState(1);
  const [search, setSearch]           = useState('');
  const [loading, setLoading]         = useState(false);
  const [slideOpen, setSlideOpen]     = useState(false);
  const [editTarget, setEditTarget]   = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting]       = useState(false);
  const [toast, setToast]             = useState(null);
  const searchTimer                   = useRef(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('medscale_hospital');
      if (!stored) { router.replace('/login'); return; }
      setAuth(JSON.parse(stored));
    } catch { router.replace('/login'); }
  }, [router]);

  const hospitalId = auth?.hospital?.id;
  const showToast  = (message, type = 'success') => setToast({ message, type });

  const fetchDoctors = useCallback(async () => {
    if (!hospitalId) return;
    setLoading(true);
    try {
      const result = await getDoctors(hospitalId, { page, limit: 8, search });
      setDoctors(result.doctors || []);
      setTotal(result.total || 0);
      setTotalPages(result.totalPages || 1);
    } catch (err) {
      showToast(err?.message || 'Failed to load doctors.', 'error');
    } finally {
      setLoading(false);
    }
  }, [hospitalId, page, search]);

  useEffect(() => { fetchDoctors(); }, [fetchDoctors]);

  const [specialtySuggestions, setSpecialtySuggestions] = useState([]);

  useEffect(() => {
    const loadSpecialties = async () => {
      try {
        const res = await specialtyService.getAllSpecialties();
        setSpecialtySuggestions(res.data?.specialties?.map(s => s.name) || []);
      } catch (err) {
        console.error('Failed to load specialties', err);
      }
    };
    loadSpecialties();
  }, []);

  const handleSearch = (val) => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => { setSearch(val); setPage(1); }, 380);
  };

  const stats = useMemo(() => {
    if (!doctors.length) return null;
    const avgFee    = doctors.reduce((s, d) => s + Number(d.fee    || 0), 0) / doctors.length;
    const avgExp    = doctors.reduce((s, d) => s + Number(d.experience || 0), 0) / doctors.length;
    const avgRating = doctors.reduce((s, d) => s + Number(d.rating || 0), 0) / doctors.length;
    return { avgFee, avgExp, avgRating };
  }, [doctors]);

  const openAdd    = () => { setEditTarget(null); setSlideOpen(true); };
  const openEdit   = (doc) => { setEditTarget(doc); setSlideOpen(true); };
  const closeSlide = () => { setSlideOpen(false); setEditTarget(null); };

  const onSaved = (saved, isEdit) => {
    closeSlide();
    fetchDoctors();
    showToast(isEdit ? 'Doctor updated.' : 'Doctor added.');
  };

  const confirmDelete = async (id) => {
    setDeleting(true);
    try {
      await deleteDoctor(hospitalId, id);
      setDeleteTarget(null);
      fetchDoctors();
      showToast('Doctor removed.');
    } catch (err) {
      showToast(err?.message || 'Failed to delete.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const columns = useMemo(() => [
    {
      id: 'doctor',
      header: 'Doctor',
      cell: ({ row }) => {
        const d  = row.original;
        const bg = avatarColor(d.name);
        return (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: bg }}>
              {initials(d.name)}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{d.name}</p>
              <p className="text-xs text-gray-400">ID: {d.id?.slice(0,8)}…</p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'specialty',
      header: 'Specialty',
      cell: ({ getValue }) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700">
          {getValue()}
        </span>
      ),
    },
    {
      accessorKey: 'experience',
      header: 'Experience',
      cell: ({ getValue }) => {
        const v = getValue();
        return <span className="text-sm text-gray-700">{v != null ? `${v} yrs` : '—'}</span>;
      },
    },
    {
      accessorKey: 'fee',
      header: 'Fee',
      cell: ({ row }) => {
        const d = row.original;
        return <span className="text-sm font-semibold text-gray-900">{d.fee != null ? formatCurrency(d.fee, d.currency) : '—'}</span>;
      },
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ getValue }) => {
        const v = Number(getValue() || 0);
        return (
          <div className="flex items-center gap-1">
            <Icon.Star />
            <span className="text-sm font-medium text-gray-700">{v.toFixed(1)}</span>
          </div>
        );
      },
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => {
        const d = row.original;
        if (deleteTarget?.id === d.id) return null;
        return (
          <div className="flex items-center gap-1.5 justify-end">
            <button onClick={() => openEdit(d)} className="p-1.5 rounded-lg text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors" title="Edit">
              <Icon.Edit />
            </button>
            <button onClick={() => setDeleteTarget(d)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete">
              <Icon.Trash />
            </button>
          </div>
        );
      },
    },
  ], [deleteTarget]);

  const table = useReactTable({
    data: doctors, columns, manualPagination: true, pageCount: totalPages,
    getCoreRowModel: getCoreRowModel(), getPaginationRowModel: getPaginationRowModel(),
  });

  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-10 h-10 rounded-full border-4 border-primary-100 border-t-primary-600 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>

      <div className="min-h-screen bg-gray-50 pb-16" style={{ animation: 'fadeInUp 0.5s cubic-bezier(0.22,1,0.36,1) forwards' }}>
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Doctor Roster</h1>
              <p className="text-sm text-gray-500 mt-1">
                {total} doctor{total !== 1 ? 's' : ''} registered under {auth?.hospital?.name}.
              </p>
            </div>
            <button onClick={openAdd} id="add-doctor-btn"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md hover:opacity-90 active:scale-95 transition-all self-start sm:self-auto"
              style={{ background: 'linear-gradient(135deg, #1A8A92 0%, #062D38 100%)' }}>
              <Icon.Plus />
              Add Doctor
            </button>
          </div>

          {/* KPI Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={<Icon.Doctor />}  label="Total Doctors"   value={total}                                         sub="across all specialties"  gradient="linear-gradient(135deg, #062D38 0%, #1A8A92 100%)" />
            <StatCard icon={<Icon.Coins />}   label="Avg. Fee"        value={stats ? formatCurrency(Math.round(stats.avgFee), auth?.hospital?.currency || 'INR') : '—'}  sub="per consultation"         gradient="linear-gradient(135deg, #0B4F6C 0%, #3DB8BF 100%)" />
            <StatCard icon={<Icon.Award />}   label="Avg. Experience" value={stats ? `${stats.avgExp.toFixed(1)} yrs` : '—'} sub="years of practice"       gradient="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" />
            <StatCard icon={<Icon.Star />}    label="Avg. Rating"     value={stats ? stats.avgRating.toFixed(1) : '—'}       sub="out of 5.0"               gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" />
          </div>

          {/* Table Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100">
              <div className="relative flex-1 max-w-sm">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search /></span>
                <input id="doctor-search" type="text" placeholder="Search by name or specialty…"
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all" />
              </div>
              <span className="text-xs text-gray-400 font-medium whitespace-nowrap hidden sm:block">
                Page {page} of {totalPages}
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id} className="border-b border-gray-100 bg-gray-50/60">
                      {hg.headers.map((header) => (
                        <th key={header.id} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading
                    ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
                    : doctors.length === 0
                      ? (
                        <tr><td colSpan={6} className="px-4 py-16 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-400"><Icon.Doctor /></div>
                            <p className="text-sm font-semibold text-gray-700">No doctors found</p>
                            <p className="text-xs text-gray-400">{search ? `No results for "${search}"` : 'Add your first doctor to get started.'}</p>
                            {!search && (
                              <button onClick={openAdd}
                                className="mt-1 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white"
                                style={{ background: 'linear-gradient(135deg, #1A8A92, #062D38)' }}>
                                <Icon.Plus /> Add Doctor
                              </button>
                            )}
                          </div>
                        </td></tr>
                      )
                      : table.getRowModel().rows.map((row) => (
                        <Fragment key={row.id}>
                          <tr className="hover:bg-gray-50/80 transition-colors">
                            {row.getVisibleCells().map((cell) => (
                              <td key={cell.id} className="px-4 py-3.5">
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                              </td>
                            ))}
                          </tr>
                          {deleteTarget?.id === row.original.id && (
                            <DeleteConfirmRow key={`del-${row.id}`} doctor={deleteTarget}
                              onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />
                          )}
                        </Fragment>
                      ))
                  }
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-100 bg-gray-50/50">
                <p className="text-xs text-gray-500">
                  Showing {Math.min((page-1)*8+1, total)}–{Math.min(page*8, total)} of {total} doctors
                </p>
                <div className="flex items-center gap-1">
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                    className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200 disabled:opacity-30 transition-colors">
                    <Icon.ChevronL />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                    .map((p, idx, arr) => (
                      <>
                        {idx > 0 && arr[idx-1] !== p-1 && <span key={`e-${p}`} className="px-1 text-gray-400 text-xs">…</span>}
                        <button key={p} onClick={() => setPage(p)}
                          className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors ${p === page ? 'text-white' : 'text-gray-600 hover:bg-gray-200'}`}
                          style={p === page ? { background: 'linear-gradient(135deg, #1A8A92, #062D38)' } : {}}>
                          {p}
                        </button>
                      </>
                    ))}
                  <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                    className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200 disabled:opacity-30 transition-colors">
                    <Icon.ChevronR />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <DoctorSlideOver
        open={slideOpen}
        onClose={closeSlide}
        initial={editTarget}
        hospitalId={hospitalId}
        onSaved={onSaved}
        specialtySuggestions={specialtySuggestions}
        baseCurrency={auth?.hospital?.currency || 'INR'}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}
