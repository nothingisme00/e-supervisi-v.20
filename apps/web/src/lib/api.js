import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  withCredentials: true, // Important for session cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Get user from localStorage and add auth headers
    const savedUser = localStorage.getItem('esupervisi_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        // Add user info to headers for development auth
        config.headers['X-User-Id'] = user.id;
        config.headers['X-User-Role'] = user.role;
        config.headers['X-User-Name'] = user.name;
      } catch (e) {
        // Ignore parse errors
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      const { status, data } = error.response;
      
      // Log error for debugging
      console.error(`API Error ${status}:`, data);
      
      // Don't auto-redirect on 401 - let AuthContext handle it
      // This avoids redirect loop issues
      
      // Return error message from API
      return Promise.reject(data?.message || 'An error occurred');
    }
    
    return Promise.reject('Network error');
  }
);

// API endpoints
export const userApi = {
  getAll: (params) => api.get('/api/users', { params }),
  getById: (id) => api.get(`/api/users/${id}`),
  getMe: () => api.get('/api/users/me'),
  getTeachers: (params) => api.get('/api/users/teachers', { params }),
  getStats: () => api.get('/api/users/stats'),
  create: (data) => api.post('/api/users', data),
  update: (id, data) => api.put(`/api/users/${id}`, data),
  delete: (id) => api.delete(`/api/users/${id}`),
  resetPassword: (id) => api.post(`/api/users/${id}/reset-password`),
};

export const subjectApi = {
  getAll: (params) => api.get('/api/subjects', { params }),
  getById: (id) => api.get(`/api/subjects/${id}`),
  create: (data) => api.post('/api/subjects', data),
  update: (id, data) => api.put(`/api/subjects/${id}`, data),
  delete: (id) => api.delete(`/api/subjects/${id}`),
};

export const levelApi = {
  getAll: (params) => api.get('/api/levels', { params }),
  getById: (id) => api.get(`/api/levels/${id}`),
  getCategories: () => api.get('/api/levels/categories'),
  create: (data) => api.post('/api/levels', data),
  update: (id, data) => api.put(`/api/levels/${id}`, data),
  delete: (id) => api.delete(`/api/levels/${id}`),
};

export const supervisionApi = {
  getAll: (params) => api.get('/api/supervisions', { params }),
  getPending: (params) => api.get('/api/supervisions/pending', { params }),
  getById: (id) => api.get(`/api/supervisions/${id}`),
  getStats: () => api.get('/api/supervisions/stats'),
  create: (data) => api.post('/api/supervisions', data),
  submit: (id) => api.post(`/api/supervisions/${id}/submit`),
  review: (id, data) => api.post(`/api/supervisions/${id}/review`, data),
  requestRevision: (id, note) => api.post(`/api/supervisions/${id}/request-revision`, { note }),
};

export const healthApi = {
  check: () => api.get('/api/health'),
};

export default api;
