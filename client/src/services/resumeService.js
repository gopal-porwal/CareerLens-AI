import api from './api';

export const resumeService = {
  // Uses the existing backend endpoint
  uploadResume: async (file, role) => {
    const formData = new FormData();
    formData.append('resume', file);
    if (role) {
      formData.append('role', role);
    }

    const response = await api.post('/api/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};
