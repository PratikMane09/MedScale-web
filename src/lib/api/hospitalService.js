import apiClient from './apiClient.js';

export const hospitalService = {
  /**
   * Fetches the public paginated list of approved hospitals.
   * No authentication required.
   * @param {{ page?, limit?, search? }} params
   */
  getPublicHospitals: (params = {}) => {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
    ).toString();
    return apiClient.get(`/api/v1/hospitals${query ? `?${query}` : ''}`);
  },

  /**
   * Step 1: Sends registration data to backend, triggers OTP email.
   * Returns a temporary registrationToken (not saved to DB yet).
   * @param {Object} payload - Combined hospital and admin details
   * @returns {Promise<{registrationToken: string}>}
   */
  sendRegistrationOtp: (payload) => apiClient.post('/api/v1/hospitals/send-otp', payload),

  /**
   * Step 2: Verifies the OTP and completes the registration.
   * @param {Object} payload - { registrationToken, otp }
   * @returns {Promise<Object>} - Final hospital and admin data
   */
  verifyAndRegister: (payload) => apiClient.post('/api/v1/hospitals/verify-and-register', payload),

  loginHospital: (payload) => apiClient.post('/api/v1/hospitals/login', payload),
  logoutHospital: () => apiClient.post('/api/v1/hospitals/logout'),

  /**
   * Sends a password reset link to the user's email
   * @param {string} email
   * @returns {Promise<Object>}
   */
  forgotPassword: (email) => apiClient.post('/api/v1/hospitals/forgot-password', { email }),

  /**
   * Resets the user's password using the provided token
   * @param {Object} payload - { token, userId, newPassword }
   * @returns {Promise<Object>}
   */
  resetPassword: (payload) => apiClient.post('/api/v1/hospitals/reset-password', payload),

  /**
   * Updates hospital profile details.
   * @param {string} id
   * @param {Object} payload
   * @returns {Promise<Object>}
   */
  updateHospital: (id, payload) => apiClient.patch(`/api/v1/hospitals/${id}`, payload, { credentials: 'include' }),
};

export default hospitalService;
