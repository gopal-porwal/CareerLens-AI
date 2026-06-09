import api from './api';

export const authService = {
  // NOTE: These endpoints DO NOT exist in the backend yet.
  // They will return 404 until implemented on the server.
  
  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  },

  register: async (name, email, password) => {
    const response = await api.post('/api/auth/register', { name, email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/api/user/profile');
    return response.data;
  }
};
