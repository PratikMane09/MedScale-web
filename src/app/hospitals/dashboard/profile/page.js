'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Building2, MapPin, BedDouble, Award, TrendingUp, Users, Save, Globe, ImageIcon, UploadCloud, DollarSign } from 'lucide-react';
import { hospitalService } from '@/lib/api/hospitalService';
import { uploadService } from '@/lib/api/uploadService';

// ─── Spinner ──────────────────────────────────────────────────────────────────
const Spinner = () => (
  <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
  </svg>
);

// ─── Field ────────────────────────────────────────────────────────────────────
function Field({ label, hint, icon: Icon, error, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
        {Icon && <Icon size={13} className="text-gray-400" />}
        {label}
      </label>
      {hint && <p className="text-xs text-gray-400 mb-1.5">{hint}</p>}
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

const inputCls = (err) =>
  `w-full px-4 py-2.5 rounded-xl border text-sm transition-all outline-none focus:ring-2 ${
    err
      ? 'border-red-300 bg-red-50 focus:ring-red-200'
      : 'border-gray-200 bg-gray-50 focus:border-primary-600 focus:ring-primary-100 focus:bg-white'
  }`;

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div className={`fixed top-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-xl border shadow-lg text-sm font-medium
      ${type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-red-50 border-red-300 text-red-800'}`}
      style={{ animation: 'fadeInUp 0.35s cubic-bezier(0.22,1,0.36,1) forwards' }}>
      {message}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HospitalProfilePage() {
  const router = useRouter();
  const [auth, setAuth]   = useState(null);
  const [form, setForm]   = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('medscale_hospital');
      if (!stored) { router.replace('/login'); return; }
      const parsed = JSON.parse(stored);
      setAuth(parsed);
      // Pre-fill form from stored hospital data
      const h = parsed.hospital || {};
      setForm({
        name:                      h.name                      || '',
        location:                  h.location                  || '',
        address:                   h.address                   || '',
        beds:                      h.beds                      != null ? String(h.beds) : '',
        accreditation:             h.accreditation             || '',
        currency:                  h.currency                  || 'INR',
        successRate:               h.successRate               != null ? String(h.successRate) : '',
        patientCountDomestic:      h.patientCountDomestic      != null ? String(h.patientCountDomestic) : '',
        patientCountInternational: h.patientCountInternational != null ? String(h.patientCountInternational) : '',
        imageUrl:                  h.imageUrl                  || '',
      });
    } catch { router.replace('/login'); }
  }, [router]);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const set = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const url = await uploadService.uploadImage(file);
      setForm((p) => ({ ...p, imageUrl: url }));
      showToast('Image uploaded successfully.');
    } catch (err) {
      showToast(err?.message || 'Failed to upload image.', 'error');
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name?.trim())     e.name     = 'Hospital name is required.';
    if (!form.location?.trim()) e.location = 'Location is required.';
    if (!form.address?.trim())  e.address  = 'Address is required.';
    if (form.beds && isNaN(form.beds)) e.beds = 'Must be a number.';
    if (form.successRate && (isNaN(form.successRate) || Number(form.successRate) < 0 || Number(form.successRate) > 100))
      e.successRate = 'Must be a number between 0 and 100.';
    if (form.imageUrl && !/^https?:\/\/.+/.test(form.imageUrl.trim()))
      e.imageUrl = 'Must be a valid URL (starting with http:// or https://).';
    return e;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      const payload = {
        name:                      form.name.trim(),
        location:                  form.location.trim(),
        address:                   form.address.trim(),
        beds:                      form.beds              ? Number(form.beds)              : null,
        accreditation:             form.accreditation.trim(),
        currency:                  form.currency          || 'INR',
        successRate:               form.successRate       ? Number(form.successRate)       : null,
        patientCountDomestic:      form.patientCountDomestic      ? Number(form.patientCountDomestic)      : null,
        patientCountInternational: form.patientCountInternational ? Number(form.patientCountInternational) : null,
        imageUrl:                  form.imageUrl.trim() || null,
      };

      // Call live backend PATCH endpoint
      const response = await hospitalService.updateHospital(auth.hospital.id, payload);
      const serverHospital = response.data?.hospital || payload;

      const updated = {
        ...auth,
        hospital: {
          ...auth.hospital,
          ...serverHospital,
        },
      };
      localStorage.setItem('medscale_hospital', JSON.stringify(updated));
      setAuth(updated);
      showToast('Hospital profile saved successfully.');
    } catch (err) {
      showToast(err?.response?.data?.message || err?.message || 'Failed to save. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (!auth || !form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-10 h-10 rounded-full border-4 border-primary-100 border-t-primary-600 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-16" style={{ animation: 'fadeInUp 0.5s cubic-bezier(0.22,1,0.36,1) forwards' }}>
        <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">

          {/* Page header */}
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Hospital Profile</h1>
            <p className="text-sm text-gray-500 mt-1">
              This information appears on your public listing. Keep it accurate to attract international patients.
            </p>
          </div>

          {/* Form card */}
          <form onSubmit={handleSave} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* Section: Identity */}
            <div className="px-6 py-5 border-b border-gray-50">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Building2 size={15} className="text-primary-600" /> Hospital Identity
              </h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              <Field label="Hospital Name" icon={Building2} error={errors.name}>
                <input value={form.name} onChange={set('name')} placeholder="e.g. Apollo Hospitals" className={inputCls(errors.name)} />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="City / Country" icon={Globe} error={errors.location}>
                  <input value={form.location} onChange={set('location')} placeholder="e.g. Chennai, India" className={inputCls(errors.location)} />
                </Field>
                <Field label="Accreditation" icon={Award}>
                  <input value={form.accreditation} onChange={set('accreditation')} placeholder="e.g. JCI, NABH" className={inputCls(false)} />
                </Field>
              </div>
              <Field label="Base Currency" icon={DollarSign} hint="Operating currency for your fees" error={errors.currency}>
                <select value={form.currency} onChange={set('currency')} className={inputCls(errors.currency)}>
                  <option value="INR">INR (₹) - Indian Rupee</option>
                  <option value="USD">USD ($) - US Dollar</option>
                  <option value="EUR">EUR (€) - Euro</option>
                  <option value="GBP">GBP (£) - British Pound</option>
                  <option value="AED">AED (د.إ) - UAE Dirham</option>
                  <option value="AUD">AUD (A$) - Australian Dollar</option>
                  <option value="CAD">CAD (C$) - Canadian Dollar</option>
                  <option value="SGD">SGD (S$) - Singapore Dollar</option>
                </select>
              </Field>
              <Field label="Full Address" icon={MapPin} error={errors.address}>
                <input value={form.address} onChange={set('address')} placeholder="Street address, city, state, ZIP" className={inputCls(errors.address)} />
              </Field>
              <Field
                label="Hospital Image"
                icon={ImageIcon}
                hint="Upload a high-quality photo of your hospital."
                error={errors.imageUrl}
              >
                <div className="flex flex-col gap-3">
                  {form.imageUrl && (
                    <div className="w-full h-40 rounded-xl overflow-hidden border border-gray-200 relative group">
                      <Image
                        src={form.imageUrl}
                        alt="Hospital preview"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-2 bg-white rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50"
                        >
                          Change Image
                        </button>
                      </div>
                    </div>
                  )}

                  {!form.imageUrl && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full h-32 rounded-xl border-2 border-dashed border-gray-300 hover:border-primary-500 hover:bg-primary-50 transition-colors flex flex-col items-center justify-center gap-2 text-gray-500 hover:text-primary-600"
                    >
                      <UploadCloud className="w-6 h-6" />
                      <span className="text-sm font-medium">Click to upload image</span>
                    </button>
                  )}

                  {uploadingImage && (
                    <div className="flex items-center gap-2 text-sm text-primary-600 font-medium">
                      <Spinner /> Uploading...
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </Field>
            </div>

            {/* Section: Capacity & Stats */}
            <div className="px-6 py-5 border-t border-b border-gray-50">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp size={15} className="text-primary-600" /> Capacity & Performance
              </h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Total Beds" icon={BedDouble} error={errors.beds}>
                  <input type="number" min="0" value={form.beds} onChange={set('beds')} placeholder="e.g. 500" className={inputCls(errors.beds)} />
                </Field>
                <Field label="Success Rate (%)" icon={TrendingUp} hint="0–100" error={errors.successRate}>
                  <input type="number" min="0" max="100" step="0.01" value={form.successRate} onChange={set('successRate')} placeholder="e.g. 97.5" className={inputCls(errors.successRate)} />
                </Field>
                <Field label="Domestic Patients" icon={Users}>
                  <input type="number" min="0" value={form.patientCountDomestic} onChange={set('patientCountDomestic')} placeholder="e.g. 12000" className={inputCls(false)} />
                </Field>
              </div>
              <Field label="International Patients" icon={Users}>
                <input type="number" min="0" value={form.patientCountInternational} onChange={set('patientCountInternational')} placeholder="e.g. 3500" className={inputCls(false)} />
              </Field>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button type="submit" disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-60 shadow-md"
                style={{ background: 'linear-gradient(135deg, #1A8A92 0%, #062D38 100%)' }}>
                {saving ? <Spinner /> : <Save size={15} />}
                {saving ? 'Saving…' : 'Save Profile'}
              </button>
            </div>
          </form>

        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}
