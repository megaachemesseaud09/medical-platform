import axios from 'axios';

// Base Axios instance configured for your future backend API.
// Update VITE_API_URL in a .env file when your server is ready.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example API functions ready to replace fake JSON data later:

export const patientsApi = {
  getAll: () => api.get('/patients'),
  create: (data) => api.post('/patients', data),
  update: (id, data) => api.put(`/patients/${id}`, data),
  remove: (id) => api.delete(`/patients/${id}`),
};

export const appointmentsApi = {
  getAll: () => api.get('/appointments'),
  create: (data) => api.post('/appointments', data),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  remove: (id) => api.delete(`/appointments/${id}`),
};

export const consultationsApi = {
  getAll: () => api.get('/consultations'),
  create: (data) => api.post('/consultations', data),
  update: (id, data) => api.put(`/consultations/${id}`, data),
  remove: (id) => api.delete(`/consultations/${id}`),
};

export const doctorsApi = {
  getAll: () => api.get('/doctors'),
  create: (data) => api.post('/doctors', data),
  update: (id, data) => api.put(`/doctors/${id}`, data),
  remove: (id) => api.delete(`/doctors/${id}`),
};

export const medicinesApi = {
  getAll: () => api.get('/medicines'),
  create: (data) => api.post('/medicines', data),
  update: (id, data) => api.put(`/medicines/${id}`, data),
  remove: (id) => api.delete(`/medicines/${id}`),
};

export const prescriptionsApi = {
  getAll: () => api.get('/prescriptions'),
  create: (data) => api.post('/prescriptions', data),
  update: (id, data) => api.put(`/prescriptions/${id}`, data),
  remove: (id) => api.delete(`/prescriptions/${id}`),
};

export default api;
