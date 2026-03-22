import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        const { accessToken } = response.data;
        localStorage.setItem('accessToken', accessToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.post('/auth/change-password', data),
};

// Flight API
export const flightApi = {
  search: (params) => api.post('/flights/search', params),
  getById: (id) => api.get(`/flights/${id}`),
  getByNumber: (number) => api.get(`/flights/number/${number}`),
  getUpcoming: (params) => api.get('/flights/upcoming', { params }),
  getAirports: () => api.get('/flights/airports'),
  getCities: () => api.get('/flights/cities'),
};

// Booking API
export const bookingApi = {
  create: (data) => api.post('/bookings', data),
  getAll: () => api.get('/bookings'),
  getById: (id) => api.get(`/bookings/${id}`),
  getByReference: (reference) => api.get(`/bookings/reference/${reference}`),
  retrieve: (data) => api.post('/bookings/retrieve', data),
  getUpcoming: () => api.get('/bookings/upcoming'),
  confirm: (id) => api.post(`/bookings/${id}/confirm`),
  cancel: (id, data) => api.post(`/bookings/${id}/cancel`, data),
};

// Payment API
export const paymentApi = {
  initiate: (data) => api.post('/payments/initiate', data),
  confirm: (data) => api.post('/payments/confirm', data),
  getStatus: (transactionId) => api.get(`/payments/${transactionId}/status`),
  refund: (data) => api.post('/payments/refund', data),
};

export default api;
