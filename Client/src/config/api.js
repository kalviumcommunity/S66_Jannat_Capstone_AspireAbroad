export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://jannat-aspireabroad.onrender.com';

export const apiUrl = (path) => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${cleanPath}`;
};

export const getAuthHeaders = (extra = {}) => {
  const token = localStorage.getItem('Token');
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
};
