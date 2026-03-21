import { api } from './apiClient';

export const submitCheckout = (payload) => api('/checkout', { method: 'POST', body: payload });
