import apiClient from './apiClient.js';

export const adminService = {
  loginAdmin: (payload) => apiClient.post('/api/v1/admin/login', payload),
  logoutAdmin: () => apiClient.post('/api/v1/admin/logout'),
  
  listHospitals: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const url = query ? `/api/v1/admin/hospitals?${query}` : '/api/v1/admin/hospitals';
    return apiClient.get(url, { credentials: 'include' });
  },

  updateHospitalStatus: (id, status) => {
    return apiClient.patch(`/api/v1/admin/hospitals/${id}/status`, { status }, { credentials: 'include' });
  },

  deleteHospital: (id) => {
    return apiClient.delete(`/api/v1/admin/hospitals/${id}`, { credentials: 'include' });
  },

  listDoctors: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const url = query ? `/api/v1/admin/doctors?${query}` : '/api/v1/admin/doctors';
    return apiClient.get(url, { credentials: 'include' });
  },

  getDoctor: (id) => {
    return apiClient.get(`/api/v1/admin/doctors/${id}`, { credentials: 'include' });
  },

  updateDoctor: (id, data) => {
    return apiClient.patch(`/api/v1/admin/doctors/${id}`, data, { credentials: 'include' });
  },

  // Treatments
  listTreatments: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const url = query ? `/api/v1/treatments?${query}` : '/api/v1/treatments';
    return apiClient.get(url, { credentials: 'include' });
  },
  createTreatment: (data) => apiClient.post('/api/v1/treatments', data, { credentials: 'include' }),
  updateTreatment: (id, data) => apiClient.put(`/api/v1/treatments/${id}`, data, { credentials: 'include' }),
  deleteTreatment: (id) => apiClient.delete(`/api/v1/treatments/${id}`, { credentials: 'include' }),
};

export default adminService;
