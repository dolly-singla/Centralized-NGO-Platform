// ============================================================
// API CONFIGURATION
// ============================================================
const API_BASE = 'https://centralized-ngo-platform.vercel.app/api';

// ============================================================
// HTTP REQUEST HELPER
// ============================================================
const apiRequest = async (endpoint, method = 'GET', body = null, isFormData = false) => {
  const token = localStorage.getItem('ngo_token');

  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (!isFormData) headers['Content-Type'] = 'application/json';

  const options = { method, headers };
  if (body) options.body = isFormData ? body : JSON.stringify(body);

  const response = await fetch(`${API_BASE}${endpoint}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

// ============================================================
// AUTH API
// ============================================================
const authAPI = {
  register: (userData) => apiRequest('/auth/register', 'POST', userData),
  login: (credentials) => apiRequest('/auth/login', 'POST', credentials),
  getProfile: () => apiRequest('/auth/profile')
};

// ============================================================
// NGO API
// ============================================================
const ngoAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/ngos${query ? '?' + query : ''}`);
  },
  getById: (id) => apiRequest(`/ngos/${id}`),
  updateProfile: (formData) => apiRequest('/ngos/profile', 'PUT', formData, true)
};

// ============================================================
// CAMPAIGN API
// ============================================================
const campaignAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/campaigns${query ? '?' + query : ''}`);
  },
  getById: (id) => apiRequest(`/campaigns/${id}`),
  create: (formData) => apiRequest('/campaigns', 'POST', formData, true),
  update: (id, formData) => apiRequest(`/campaigns/${id}`, 'PUT', formData, true),
  delete: (id) => apiRequest(`/campaigns/${id}`, 'DELETE')
};

// ============================================================
// DONATION API
// ============================================================
const donationAPI = {
  donate: (data) => apiRequest('/donations', 'POST', data),
  getHistory: () => apiRequest('/donations/history'),
  toggleFavourite: (ngoId) => apiRequest('/donations/favourite', 'POST', { ngoId }),
  getFavourites: () => apiRequest('/donations/favourites')
};

// ============================================================
// ADMIN API
// ============================================================
const adminAPI = {
  getDashboard: () => apiRequest('/admin/dashboard'),
  getUsers: () => apiRequest('/admin/users'),
  getNGOs: () => apiRequest('/admin/ngos'),
  getCampaigns: () => apiRequest('/admin/campaigns'),
  verifyNGO: (id) => apiRequest(`/admin/verify/${id}`, 'PUT'),
  removeNGO: (id) => apiRequest(`/admin/remove-ngo/${id}`, 'DELETE')
};
