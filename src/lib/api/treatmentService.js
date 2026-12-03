import apiClient from './apiClient.js';

/**
 * Fetch the public list of all treatments (with specialty info).
 * No authentication required.
 * @param {{ page?, limit?, search? }} params
 * @returns {Promise<{ treatments, total, page, totalPages }>}
 */
export async function getPublicTreatments(params = {}) {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
  ).toString();
  const res = await apiClient.get(`/api/v1/treatments${query ? `?${query}` : ''}`);
  return res.data; // { treatments, total, page, totalPages }
}
