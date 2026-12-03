"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Tag, X, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import specialtyService from '@/lib/api/specialtyService';

export default function AdminSpecialtiesPage() {
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSpecialty, setEditingSpecialty] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [icon, setIcon] = useState('');

  const fetchSpecialties = async () => {
    setLoading(true);
    try {
      const res = await specialtyService.getAllSpecialties();
      setSpecialties(res.data?.specialties || []);
    } catch (err) {
      setError('Failed to load specialties.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSpecialties(); }, []);

  const handleOpenModal = (specialty = null) => {
    setError('');
    if (specialty) {
      setEditingSpecialty(specialty);
      setName(specialty.name);
      setSlug(specialty.slug);
      setIcon(specialty.icon || '');
    } else {
      setEditingSpecialty(null);
      setName('');
      setSlug('');
      setIcon('');
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSpecialty(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingSpecialty) {
        await specialtyService.updateSpecialty(editingSpecialty.id, { name, slug, icon });
      } else {
        await specialtyService.createSpecialty({ name, slug, icon });
      }
      handleCloseModal();
      fetchSpecialties();
    } catch (err) {
      setError(err.message || 'Failed to save specialty.');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await specialtyService.deleteSpecialty(id);
      setConfirmDeleteId(null);
      fetchSpecialties();
    } catch (err) {
      setError(err.message || 'Failed to delete specialty.');
    }
  };

  useEffect(() => {
    if (!editingSpecialty && name) {
      setSlug(name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  }, [name, editingSpecialty]);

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
              Specialties
            </h1>
            <p className="text-[13px] text-[#64748B] mt-0.5">
              Add or update medical specialties in the platform
            </p>
          </div>
          <div className="flex items-center gap-2 self-start">
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-white text-[#475569] hover:text-[#0F2A47] text-[13px] font-semibold transition-colors"
            >
              <ChevronLeft size={14} />
              Back
            </Link>
            <button
              onClick={() => handleOpenModal()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] bg-[#1A6EBD] hover:bg-[#155fa0] text-white text-[13px] font-bold transition-colors shadow-sm"
            >
              <Plus size={14} />
              Add Specialty
            </button>
          </div>
        </div>

        {error && (
          <div className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-[8px] px-4 py-2">
            {error}
          </div>
        )}

        {/* ── Table Card ── */}
        <div className="bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm overflow-hidden">

          {/* Table count bar */}
          <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2">
              <Tag size={14} className="text-[#94A3B8]" />
              <span className="text-[13px] font-semibold text-[#0F2A47]">All Specialties</span>
            </div>
            <span className="text-[12px] text-[#94A3B8] font-medium">
              {specialties.length} {specialties.length !== 1 ? 'specialties' : 'specialty'}
            </span>
          </div>

          <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
            <table className="w-full text-left" style={{ minWidth: '520px' }}>
              <thead>
                <tr className="bg-[#F8FAFB] border-b border-[#F1F5F9]">
                  {['Name', 'Slug', 'Icon', ''].map(col => (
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
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 4 }).map((_, j) => (
                        <td key={j} className="px-4 sm:px-5 py-4">
                          <div className="h-3.5 rounded bg-[#F1F5F9] animate-pulse" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : specialties.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-14 text-center">
                      <Tag size={36} className="mx-auto text-[#CBD5E1] mb-3" />
                      <p className="text-[13px] font-semibold text-[#94A3B8]">No specialties found</p>
                      <p className="text-[11px] text-[#CBD5E1] mt-1">Click "Add Specialty" to get started</p>
                    </td>
                  </tr>
                ) : (
                  specialties.map(s => (
                    <tr
                      key={s.id}
                      className="hover:bg-[#F8FAFB] transition-colors duration-100"
                    >
                      {/* Name */}
                      <td className="px-4 sm:px-5 py-3.5">
                        <span className="text-[13px] font-bold text-[#0F2A47]">{s.name}</span>
                      </td>

                      {/* Slug */}
                      <td className="px-4 sm:px-5 py-3.5">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EBF4FF] text-[#1A6EBD] font-mono whitespace-nowrap">
                          {s.slug}
                        </span>
                      </td>

                      {/* Icon */}
                      <td className="px-4 sm:px-5 py-3.5">
                        {s.icon ? (
                          <span className="text-[12px] font-mono text-[#64748B] bg-[#F8FAFB] border border-[#E4E9EF] px-2 py-0.5 rounded-[4px]">
                            {s.icon}
                          </span>
                        ) : (
                          <span className="text-[#CBD5E1]">—</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 sm:px-5 py-3.5 text-right">
                        {confirmDeleteId === s.id ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => handleDelete(s.id)}
                              className="px-2.5 py-1 rounded-[6px] bg-red-600 text-white text-[12px] font-semibold hover:bg-red-700 cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1 rounded-[6px] border border-[#E4E9EF] text-[12px] font-semibold text-[#64748B] hover:bg-[#F8FAFB] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => handleOpenModal(s)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[6px] border border-[#E4E9EF] hover:border-[#1A6EBD] bg-white hover:bg-[#EBF4FF] text-[12px] font-bold text-[#64748B] hover:text-[#1A6EBD] transition-all cursor-pointer"
                            >
                              <Pencil size={11} />
                              Edit
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(s.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[6px] border border-[#E4E9EF] hover:border-red-300 bg-white hover:bg-red-50 text-[12px] font-bold text-[#64748B] hover:text-red-600 transition-all cursor-pointer"
                            >
                              <Trash2 size={11} />
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-[14px] shadow-xl w-full max-w-md overflow-hidden border border-[#E4E9EF]"
            >
              {/* Modal Header */}
              <div className="px-5 py-4 border-b border-[#F1F5F9] flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-[#1A6EBD] uppercase tracking-widest">
                    {editingSpecialty ? 'Editing' : 'New'}
                  </p>
                  <h3 className="text-[16px] font-extrabold text-[#0F2A47] tracking-tight">
                    {editingSpecialty ? 'Edit Specialty' : 'Add New Specialty'}
                  </h3>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-[#E4E9EF] bg-[#F8FAFB] hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F2A47] transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-1.5">
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Cardiology"
                    className="w-full px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white text-[13px] text-[#0F2A47] placeholder:text-[#CBD5E1] transition-colors"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="block text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-1.5">
                    Slug <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={e => setSlug(e.target.value)}
                    placeholder="e.g. cardiology"
                    className="w-full px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white text-[13px] text-[#0F2A47] font-mono placeholder:text-[#CBD5E1] transition-colors"
                  />
                  <p className="text-[11px] text-[#94A3B8] mt-1">Auto-generated from name. You can edit it.</p>
                </div>

                {/* Icon */}
                <div>
                  <label className="block text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-1.5">
                    Icon <span className="text-[#CBD5E1] font-normal normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={icon}
                    onChange={e => setIcon(e.target.value)}
                    placeholder="Icon class or URL"
                    className="w-full px-3 py-2 rounded-[6px] border border-[#E4E9EF] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] focus:bg-white text-[13px] text-[#0F2A47] placeholder:text-[#CBD5E1] transition-colors"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 rounded-[6px] border border-[#E4E9EF] bg-white hover:bg-[#F8FAFB] text-[13px] font-bold text-[#64748B] hover:text-[#0F2A47] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-[6px] bg-[#1A6EBD] hover:bg-[#155fa0] text-white text-[13px] font-bold transition-colors shadow-sm"
                  >
                    {editingSpecialty ? 'Update Specialty' : 'Create Specialty'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}