"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import adminService from '@/lib/api/adminService';
import specialtyService from '@/lib/api/specialtyService';
import { uploadService } from '@/lib/api/uploadService';
import Image from 'next/image';

export default function AdminTreatmentsPage() {
  const [treatments, setTreatments] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState('');
  const [patientsCount, setPatientsCount] = useState('0');
  const [imageUrl, setImageUrl] = useState('');
  const [specialtyId, setSpecialtyId] = useState('');

  const fetchTreatments = async () => {
    setLoading(true);
    try {
      const res = await adminService.listTreatments({ limit: 100 });
      setTreatments(res.data?.treatments || []);
    } catch (err) {
      setError('Failed to load treatments.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecialties = async () => {
    try {
      const res = await specialtyService.getAllSpecialties();
      setSpecialties(res.data?.specialties || []);
      if (res.data?.specialties?.length > 0) {
        setSpecialtyId(res.data.specialties[0].id);
      }
    } catch (err) {
      console.error('Failed to load specialties');
    }
  };

  useEffect(() => {
    fetchTreatments();
    fetchSpecialties();
  }, []);

  const handleOpenModal = (treatment = null) => {
    if (treatment) {
      setEditingTreatment(treatment);
      setName(treatment.name);
      setSlug(treatment.slug);
      setDescription(treatment.description || '');
      setTag(treatment.tag || '');
      setPatientsCount(treatment.patientsCount || '0');
      setImageUrl(treatment.imageUrl || '');
      setSpecialtyId(treatment.specialtyId || (specialties[0]?.id || ''));
    } else {
      setEditingTreatment(null);
      setName('');
      setSlug('');
      setDescription('');
      setTag('');
      setPatientsCount('0');
      setImageUrl('');
      setSpecialtyId(specialties[0]?.id || '');
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTreatment(null);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');
    try {
      const url = await uploadService.uploadImage(file);
      setImageUrl(url);
    } catch (err) {
      setError('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { name, slug, description, tag, patientsCount, imageUrl, specialtyId };
    try {
      if (editingTreatment) {
        await adminService.updateTreatment(editingTreatment.id, payload);
      } else {
        await adminService.createTreatment(payload);
      }
      handleCloseModal();
      fetchTreatments();
    } catch (err) {
      setError(err.message || 'Failed to save treatment.');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await adminService.deleteTreatment(id);
      setConfirmDeleteId(null);
      fetchTreatments();
    } catch (err) {
      setError(err.message || 'Failed to delete treatment.');
    }
  };

  // Auto-generate slug from name
  useEffect(() => {
    if (!editingTreatment && name) {
      setSlug(name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  }, [name, editingTreatment]);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-[#0F2A47] tracking-tight">Manage Treatments</h1>
          <p className="text-[#64748B] text-sm mt-0.5">Add or update specific treatments and procedures.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-[#1A6EBD] hover:bg-[#134F8A] text-white px-4 py-2 rounded-[6px] text-sm font-semibold transition-colors self-start sm:self-auto cursor-pointer"
        >
          + Add Treatment
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center justify-between gap-3">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-xs font-semibold underline cursor-pointer">Dismiss</button>
        </div>
      )}

      <div className="bg-white rounded-[10px] shadow-sm border border-[#E4E9EF] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-[#64748B] text-sm">Loading treatments...</div>
        ) : treatments.length === 0 ? (
          <div className="p-8 text-center text-[#64748B] text-sm">No treatments found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#F8FAFB] border-b border-[#F1F5F9] text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                  <th className="p-4">Image</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Specialty</th>
                  <th className="p-4">Patients</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FAFB]">
                {treatments.map((t) => (
                  <tr key={t.id} className="hover:bg-[#F8FAFB] transition-colors">
                    <td className="p-4">
                      {t.imageUrl ? (
                        <div className="relative w-12 h-12 rounded-md overflow-hidden bg-gray-100">
                          <Image src={t.imageUrl} alt={t.name} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-md bg-gray-100 flex items-center justify-center text-gray-400 text-xs">No Img</div>
                      )}
                    </td>
                    <td className="p-4 text-sm font-semibold text-[#0F2A47]">{t.name}</td>
                    <td className="p-4 text-sm text-[#475569]">{t.specialty?.name || 'Unknown'}</td>
                    <td className="p-4 text-sm text-[#475569] font-mono">{t.patientsCount || 0}</td>
                    <td className="p-4 text-right whitespace-nowrap">
                      {confirmDeleteId === t.id ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => handleDelete(t.id)}
                            className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1 rounded border border-[#E4E9EF] text-xs font-semibold text-[#64748B] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => handleOpenModal(t)}
                            className="text-[#1A6EBD] hover:text-[#134F8A] font-semibold text-xs mr-4 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(t.id)}
                            className="text-red-600 hover:text-red-800 font-semibold text-xs cursor-pointer"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden my-8"
            >
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">
                  {editingTreatment ? 'Edit Treatment' : 'Add New Treatment'}
                </h3>
                <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    placeholder="e.g. Knee Replacement"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Slug *</label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Specialty *</label>
                    <select
                      required
                      value={specialtyId}
                      onChange={(e) => setSpecialtyId(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    >
                      {specialties.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 h-24"
                    placeholder="Short description of the procedure..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Tag (Badge)</label>
                    <input
                      type="text"
                      value={tag}
                      onChange={(e) => setTag(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      placeholder="e.g. Top Rated"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Patients Count</label>
                    <input
                      type="text"
                      value={patientsCount}
                      onChange={(e) => setPatientsCount(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      placeholder="e.g. 1000+"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Treatment Image</label>
                  <div className="flex items-center gap-4">
                    {imageUrl && (
                      <div className="relative w-16 h-16 rounded overflow-hidden bg-gray-100 shrink-0">
                        <Image src={imageUrl} alt="Preview" fill className="object-cover" />
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
                    />
                    {uploading && <span className="text-sm text-gray-500 shrink-0">Uploading...</span>}
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="px-4 py-2 bg-[#1A6EBD] hover:bg-[#134F8A] text-white text-sm font-semibold rounded-[6px] transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    {editingTreatment ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
