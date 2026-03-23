import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor para inyectar token JWT si existe
api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('esfm_auth_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar respuestas y errores globales
api.interceptors.response.use(
  (response) => {
    // Si la respuesta viene envuelta por el TransformInterceptor del backend
    if (response.data && response.data.success) {
      return response.data.data;
    }
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('esfm_auth_token');
      }
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

export default api;
