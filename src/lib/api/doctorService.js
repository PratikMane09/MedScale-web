import apiClient from './apiClient.js';

const BASE = (hospitalId) => `/api/v1/hospitals/${hospitalId}/doctors`;

/**
 * Fetch the public list of all doctors across approved hospitals.
 * No authentication required.
 * @param {{ page?, limit?, search? }} params
 */
export async function getPublicDoctors(params = {}) {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
  ).toString();
  const res = await apiClient.get(`/api/v1/doctors${query ? `?${query}` : ''}`);
  return res.data; // { doctors, total, page, totalPages }
}

/**
 * Fetch all doctors for a hospital (supports pagination + search).
 * @param {string} hospitalId
 * @param {{ page?: number, limit?: number, search?: string }} params
 */
export async function getDoctors(hospitalId, params = {}) {
  const query = new URLSearchParams(params).toString();
  const url   = query ? `${BASE(hospitalId)}?${query}` : BASE(hospitalId);
  const res   = await apiClient.get(url, { credentials: 'include' });
  return res.data; // { doctors, total, page, totalPages }
}

/**
 * Add a new doctor to a hospital.
 * @param {string} hospitalId
 * @param {{ name: string, specialty: string, experience?: number, fee?: number, imageUrl?: string }} payload
 */
export async function addDoctor(hospitalId, payload) {
  const res = await apiClient.post(BASE(hospitalId), payload, { credentials: 'include' });
  return res.data.doctor;
}

/**
 * Update an existing doctor.
 * @param {string} hospitalId
 * @param {string} doctorId
 * @param {Partial<{ name: string, specialty: string, experience: number, fee: number, imageUrl: string }>} payload
 */
export async function updateDoctor(hospitalId, doctorId, payload) {
  const res = await apiClient.put(`${BASE(hospitalId)}/${doctorId}`, payload, { credentials: 'include' });
  return res.data.doctor;
}

/**
 * Delete a doctor from a hospital.
 * @param {string} hospitalId
 * @param {string} doctorId
 */
export async function deleteDoctor(hospitalId, doctorId) {
  return apiClient.delete(`${BASE(hospitalId)}/${doctorId}`, { credentials: 'include' });
}
