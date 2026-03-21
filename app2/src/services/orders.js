import { api } from './apiClient';

export const listOrders = () => api('/orders');
export const getOrder = (id) => api(`/orders/${id}`);
export const createOrder = (payload) => api('/orders', { method: 'POST', body: payload });
export const updateOrder = (id, payload) => api(`/orders/${id}`, { method: 'PATCH', body: payload });
