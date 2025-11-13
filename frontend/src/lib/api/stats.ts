import { apiClient } from './client';

export const statsApi = {
  getStats: async () => {
    const response = await apiClient.get('/analytics/stats');
    return response.data;
  },
};