import { apiRequest } from '../../utils/api';

export const extractAuthUser = (response) => response?.data?.user || response?.data || null;

export const getDashboardPath = (role = 'buyer') => {
  if (role === 'seller') {
    return '/seller/dashboard';
  }

  if (role === 'admin') {
    return '/admin/dashboard';
  }

  return '/buyer/dashboard';
};

export const authService = {
  register: (payload) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: payload
    }),
  login: (payload) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: payload
    }),
  logout: () =>
    apiRequest('/auth/logout', {
      method: 'POST'
    }),
  getSession: () => apiRequest('/auth/session'),
  refresh: () =>
    apiRequest('/auth/refresh', {
      method: 'POST'
    })
};
