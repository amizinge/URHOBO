import { apiClient } from './client';
import { User } from '@/types/user';

interface LoginResponse {
  id: string;
  email: string;
  role: string;
  token: string;
}

interface RegisterResponse extends LoginResponse {}

export const authApi = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },

  register: async (data: {
    email: string;
    password: string;
    phone?: string;
    preferredLanguage?: string;
  }) => {
    const response = await apiClient.post<RegisterResponse>('/auth/register', data);
    return response.data;
  },

  logout: async (token: string) => {
    const response = await apiClient.post('/auth/logout', {}, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  refreshToken: async (token: string) => {
    const response = await apiClient.post<{ token: string }>('/auth/refresh', {}, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  verifyToken: async (token: string) => {
    const response = await apiClient.get('/auth/verify', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  getMe: async () => {
    const response = await apiClient.get<User>('/users/me');
    return response.data;
  },

  updateMe: async (data: Partial<User>) => {
    const response = await apiClient.put<User>('/users/me', data);
    return response.data;
  },
};