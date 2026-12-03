import apiClient from './apiClient.js';

export const uploadService = {
  /**
   * Uploads an image file to the backend
   * @param {File} file 
   * @returns {Promise<string>} The uploaded image URL
   */
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await apiClient.post('/api/v1/upload', formData);

    return response.data.imageUrl;
  }
};
