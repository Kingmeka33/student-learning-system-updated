import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function saveAuthSession(authResponse) {
  localStorage.setItem('accessToken', authResponse.accessToken);
  localStorage.setItem('currentUser', JSON.stringify(authResponse.user));
}

export function getCurrentUser() {
  const value = localStorage.getItem('currentUser');
  return value ? JSON.parse(value) : null;
}

export function clearAuthSession() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('currentUser');
}

export function getErrorMessage(error, fallback = 'Something went wrong.') {
  const data = error?.response?.data;
  const message = data?.message;

  if (Array.isArray(message)) return message.join(', ');

  if (message && typeof message === 'object') {
    const parts = [message.message, message.code, message.detail].filter(Boolean);
    return parts.length ? parts.join(' | ') : fallback;
  }

  return message || data?.error || fallback;
}
