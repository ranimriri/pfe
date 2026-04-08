import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// JWT interceptor
api.interceptors.request.use((config) => {
  const tokens = JSON.parse(localStorage.getItem('tokens') || '{}');
  if (tokens.access) {
    config.headers.Authorization = `Bearer ${tokens.access}`;
  }
  return config;
});

// Refresh token on 401
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const tokens = JSON.parse(localStorage.getItem('tokens') || '{}');
      if (tokens.refresh) {
        try {
          const { data } = await axios.post(`${API_BASE}/accounts/token/refresh/`, {
            refresh: tokens.refresh,
          });
          localStorage.setItem('tokens', JSON.stringify({ ...tokens, access: data.access }));
          originalRequest.headers.Authorization = `Bearer ${data.access}`;
          return api(originalRequest);
        } catch {
          localStorage.removeItem('tokens');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
      } else {
        localStorage.removeItem('tokens');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  login: (data) => api.post('/accounts/login/', data),
  register: (data) => api.post('/accounts/register/', data),
  getProfile: () => api.get('/accounts/profile/'),
  updateProfile: (data) => api.patch('/accounts/profile/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  changePassword: (data) => api.post('/accounts/profile/change-password/', data),
  getUsers: (params) => api.get('/accounts/users/', { params }),
  getDoctors: () => api.get('/accounts/doctors/'),
  deleteUser: (id) => api.delete(`/accounts/users/${id}/`),
};

// Clinics
export const clinicAPI = {
  list: () => api.get('/clinics/'),
  get: (id) => api.get(`/clinics/${id}/`),
  create: (data) => api.post('/clinics/', data),
  update: (id, data) => api.patch(`/clinics/${id}/`, data),
  delete: (id) => api.delete(`/clinics/${id}/`),
};

// Treatments
export const treatmentAPI = {
  list: (params) => api.get('/treatments/', { params }),
  get: (id) => api.get(`/treatments/${id}/`),
  create: (data) => api.post('/treatments/', data),
  update: (id, data) => api.patch(`/treatments/${id}/`, data),
  delete: (id) => api.delete(`/treatments/${id}/`),
};

// Appointments
export const appointmentAPI = {
  list: (params) => api.get('/appointments/', { params }),
  get: (id) => api.get(`/appointments/${id}/`),
  create: (data) => api.post('/appointments/', data),
  approve: (id) => api.post(`/appointments/${id}/approve/`),
  complete: (id) => api.post(`/appointments/${id}/complete/`),
  cancel: (id) => api.post(`/appointments/${id}/cancel/`),
  availableSlots: (params) => api.get('/appointments/available_slots/', { params }),
};

// Invoices
export const invoiceAPI = {
  list: (params) => api.get('/invoices/', { params }),
  get: (id) => api.get(`/invoices/${id}/`),
  markPaid: (id) => api.post(`/invoices/${id}/mark_paid/`),
  refund: (id) => api.post(`/invoices/${id}/refund/`),
};

// Reviews
export const reviewAPI = {
  list: (params) => api.get('/reviews/', { params }),
  create: (data) => api.post('/reviews/', data),
};

// Analytics
export const analyticsAPI = {
  dashboard: () => api.get('/analytics/dashboard/'),
  revenue: (params) => api.get('/analytics/revenue/', { params }),
  topTreatments: () => api.get('/analytics/top-treatments/'),
  patientGrowth: () => api.get('/analytics/patient-growth/'),
};

// Skin Analysis
export const skinAPI = {
  analyze: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/skin/analyze/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Inventory
export const inventoryAPI = {
  products: (params) => api.get('/inventory/products/', { params }),
  createProduct: (data) => api.post('/inventory/products/', data),
  addStock: (id, data) => api.post(`/inventory/products/${id}/add_stock/`, data),
  useStock: (id, data) => api.post(`/inventory/products/${id}/use_stock/`, data),
  lowStock: () => api.get('/inventory/products/low_stock/'),
  transactions: (params) => api.get('/inventory/transactions/', { params }),
};

// Medical Records
export const recordAPI = {
  list: (params) => api.get('/records/', { params }),
  get: (id) => api.get(`/records/${id}/`),
  create: (data) => api.post('/records/', data),
  update: (id, data) => api.patch(`/records/${id}/`, data),
};

export default api;
