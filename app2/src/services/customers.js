import { api } from './apiClient';

export const listCustomers = () => api('/customers');
export const getCustomer = (id) => api(`/customers/${id}`);
