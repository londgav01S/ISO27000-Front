// API base URL
import { reportFrontendApiFailure } from './frontendMonitoring';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');

/**
 * Realiza una solicitud GET
 */
export const apiGet = async (endpoint) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      let errData = null;
      try {
        errData = await response.json();
      } catch (_) {
        errData = null;
      }
      const error = new Error(errData?.error || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      throw error;
    }

    return await response.json();
  } catch (error) {
    reportFrontendApiFailure(error?.status, endpoint);
    console.error('GET request error:', error);
    throw error;
  }
};

/**
 * Realiza una solicitud POST
 */
export const apiPost = async (endpoint, data) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errData = null;
      try {
        errData = await response.json();
      } catch (_) {
        errData = null;
      }
      const error = new Error(errData?.error || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      throw error;
    }

    return await response.json();
  } catch (error) {
    reportFrontendApiFailure(error?.status, endpoint);
    console.error('POST request error:', error);
    throw error;
  }
};

/**
 * Realiza una solicitud DELETE
 */
export const apiDelete = async (endpoint, extraHeaders = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...extraHeaders,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers,
    });

    if (!response.ok) {
      let errData = null;
      try {
        errData = await response.json();
      } catch (_) {
        errData = null;
      }
      const error = new Error(errData?.error || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      throw error;
    }

    return response.ok ? { message: 'Deleted successfully' } : null;
  } catch (error) {
    reportFrontendApiFailure(error?.status, endpoint);
    console.error('DELETE request error:', error);
    throw error;
  }
};

/**
 * Servicio de Autenticación
 */
export const authService = {
  register: (username, password, captchaToken) => {
    return apiPost('/auth/register', { username, password, role: 'ROLE_USER', captchaToken });
  },

  login: (username, password, captchaToken) => {
    return apiPost('/auth/login', { username, password, captchaToken });
  },

  stepUpAuthenticate: (password) => {
    return apiPost('/auth/step-up', { password });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getToken: () => localStorage.getItem('token'),
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => !!localStorage.getItem('token'),
  isAdmin: () => {
    const user = localStorage.getItem('user');
    if (!user) return false;
    const userData = JSON.parse(user);
    return userData.role === 'ROLE_ADMIN';
  },
};

/**
 * Servicio de Usuarios
 */
export const userService = {
  listUsers: () => apiGet('/users'),
  deleteUser: (id, stepUpToken) => apiDelete(`/users/${id}`, { 'X-Step-Up-Token': stepUpToken }),
  getLogAnalysis: (limit = 150) => apiGet(`/admin/logs/analysis?limit=${limit}`),
};
