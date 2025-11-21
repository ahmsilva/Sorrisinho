import axios from 'axios';

// Configurar URL base da API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido ou expirado
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ====================================================================
// SERVIÇOS DE AUTENTICAÇÃO
// ====================================================================

export const authService = {
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (data) => {
    const response = await api.post('/auth/login', data);
    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// ====================================================================
// SERVIÇOS DE CLÍNICAS
// ====================================================================

export const clinicService = {
  getAll: async () => {
    const response = await api.get('/clinics');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/clinics/${id}`);
    return response.data;
  },

  getAvailability: async (id) => {
    const response = await api.get(`/clinics/${id}/availability`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/clinics', data);
    return response.data;
  },
};

// ====================================================================
// SERVIÇOS DE PACIENTES
// ====================================================================

export const patientService = {
  getAll: async () => {
    const response = await api.get('/patients');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/patients', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/patients/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },
};

// ====================================================================
// SERVIÇOS DE AGENDAMENTOS
// ====================================================================

export const appointmentService = {
  getAll: async () => {
    const response = await api.get('/appointments');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/appointments', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/appointments/${id}`, data);
    return response.data;
  },

  cancel: async (id, motivo) => {
    const response = await api.delete(`/appointments/${id}`, {
      data: { motivo_cancelamento: motivo },
    });
    return response.data;
  },

  getAvailableSlots: async (clinicId, dentistId, date) => {
    const response = await api.get('/appointments/available-slots', {
      params: {
        clinic_id: clinicId,
        dentist_id: dentistId,
        date: date,
      },
    });
    return response.data;
  },
};

export default api;

