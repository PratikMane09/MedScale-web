export class ApiError extends Error {
  constructor(message, statusCode, status) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.status = status;
  }
}

/**
 * Standard fetch dispatcher supporting unified headers, body formatting, and API error handling
 */
async function request(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Attach token from localStorage if available (client-side only)
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('medscale_auth_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const config = {
    ...options,
    headers,
    credentials: 'include', // Automatically send HttpOnly cookies
  };

  if (options.body && typeof options.body === 'object') {
    if (options.body instanceof FormData) {
      // Don't stringify FormData, pass it exactly as is
      config.body = options.body;
      // The browser MUST automatically set the Content-Type header with the boundary
      // If we manually set it, it will break multer (Boundary not found error)
      delete config.headers['Content-Type'];
    } else {
      // Standard JSON request
      config.body = JSON.stringify(options.body);
    }
  }

  // Prepend the backend URL if it is configured, so it shows in the Network tab
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
  const fullUrl = endpoint.startsWith('http') ? endpoint : `${baseUrl}${endpoint}`;

  try {
    const response = await fetch(fullUrl, config);

    let data = null;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    }

    if (!response.ok) {
      const errorMessage = data?.message || 'An unexpected error occurred';
      throw new ApiError(errorMessage, response.status, data?.status || 'error');
    }

    return data;
  } catch (error) {
    if (error.name === 'ApiError') throw error;
    
    // Handle network errors gracefully
    throw new ApiError(
      'Network connection failed. Please ensure backend services are running.',
      0,
      'network_error'
    );
  }
}

export const apiClient = {
  get: (endpoint, options) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options) => request(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options) => request(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options) => request(endpoint, { ...options, method: 'PATCH', body }),
  delete: (endpoint, options) => request(endpoint, { ...options, method: 'DELETE' }),
};

export default apiClient;
