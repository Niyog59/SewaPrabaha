/**
 * SewaPrabaha — Frontend API Client
 *
 * Axios instance pre-configured to talk to the backend.
 * All components/hooks import this instead of raw axios.
 *
 * Features:
 * - Automatically attaches JWT token from localStorage
 * - Base URL reads from NEXT_PUBLIC_API_URL env var
 * - Request/response interceptors for error handling
 *
 * Usage:
 *   import api from '@/lib/api';
 *   const { data } = await api.get('/services');
 */

import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Request Interceptor ─────────────────────────────────
// Attaches JWT token to every request if available
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('sewaprabaha_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Response Interceptor ────────────────────────────────
// Handles common error patterns (401 redirect, toast errors)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        // TODO (M2): Clear auth context and redirect to /auth/login
        if (typeof window !== 'undefined') {
          localStorage.removeItem('sewaprabaha_token');
          // window.location.href = '/auth/login';
        }
      }
    }
    return Promise.reject(error);
  },
);

export default api;
