import { api } from '../apiClient';

export const createCardPayment = (order) => api('/payments/card', { method: 'POST', body: order });
export const createPixPayment = (order) => api('/payments/pix', { method: 'POST', body: order });
export const getPaymentStatus = (paymentId) => api(`/payments/${paymentId}`);
