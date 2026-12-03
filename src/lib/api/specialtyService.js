import apiClient from './apiClient';

export const specialtyService = {
  getAllSpecialties: async () => {
    return await apiClient.get('/api/v1/specialties');
  },
  createSpecialty: async (data) => {
    return await apiClient.post('/api/v1/specialties', data);
  },
  updateSpecialty: async (id, data) => {
    return await apiClient.put(`/api/v1/specialties/${id}`, data);
  },
  deleteSpecialty: async (id) => {
    return await apiClient.delete(`/api/v1/specialties/${id}`);
  }
};

export default specialtyService;
