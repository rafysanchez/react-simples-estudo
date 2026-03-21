const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const defaultHeaders = { 'Content-Type': 'application/json' };

export async function api(path, options = {}) {
  const config = {
    method: 'GET',
    headers: { ...defaultHeaders, ...(options.headers || {}) },
    ...options,
  };

  if (config.body && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body);
  }

  if (BASE_URL === '/api') {
    const { handleMockRequest } = await import('./mockServer');
    return handleMockRequest(path, config);
  }

  const response = await fetch(`${BASE_URL}${path}`, config);
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `HTTP ${response.status}`);
  }
  return response.json();
}

export function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value)) {
      value.forEach((item) => searchParams.append(key, item));
    } else {
      searchParams.set(key, value);
    }
  });
  const query = searchParams.toString();
  return query ? `?${query}` : '';
}
