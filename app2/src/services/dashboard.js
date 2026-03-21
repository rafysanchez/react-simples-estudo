import { api } from './apiClient';

export const getDashboardData = () => api('/dashboard');
