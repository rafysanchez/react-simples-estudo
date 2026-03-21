const isBrowser = typeof window !== 'undefined';

export const loadFromStorage = (key, fallback) => {
  if (!isBrowser) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error('Erro ao carregar storage', error);
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  if (!isBrowser) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Erro ao salvar storage', error);
  }
};
