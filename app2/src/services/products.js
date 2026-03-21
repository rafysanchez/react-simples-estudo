import { api, buildQueryString } from './apiClient';

export const getProducts = (params = {}) => api(`/products${buildQueryString(params)}`);
export const getProductById = (id) => api(`/products/${id}`);
export const getProductBySlug = (slug) => api(`/products/slug/${slug}`);
export const createProduct = (payload) => api('/products', { method: 'POST', body: payload });
export const updateProduct = (id, payload) => api(`/products/${id}`, { method: 'PUT', body: payload });
export const deleteProduct = (id) => api(`/products/${id}`, { method: 'DELETE' });
