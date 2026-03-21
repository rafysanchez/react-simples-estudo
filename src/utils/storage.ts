import { STORAGE_KEYS } from "../utils/constants";
import { AuthSession, User } from "../types";

function parseSession(rawSession: string | null): AuthSession | null {
  if (!rawSession) {
    return null;
  }

  try {
    return JSON.parse(rawSession) as AuthSession;
  } catch {
    return null;
  }
}

export const storage = {
  setSession: (session: AuthSession): void => {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  },

  getSession: (): AuthSession | null => {
    return parseSession(localStorage.getItem(STORAGE_KEYS.SESSION));
  },

  getUser: (): User | null => {
    return storage.getSession()?.user ?? null;
  },

  getToken: (): string | null => {
    return storage.getSession()?.token ?? null;
  },

  getExpiresAt: (): number | null => {
    return storage.getSession()?.expiresAt ?? null;
  },

  clear: (): void => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },

  hasSession: (): boolean => {
    return !!storage.getSession();
  },
};
