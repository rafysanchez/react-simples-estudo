const ADMIN_STORAGE_KEY = 'nutri-admin';

export function setAdminSession(value) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ADMIN_STORAGE_KEY, value ? 'true' : 'false');
}

export function getAdminSession() {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(ADMIN_STORAGE_KEY) === 'true';
}
