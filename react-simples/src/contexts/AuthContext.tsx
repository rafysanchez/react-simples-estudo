import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from "react";
import { User } from "../types";
import { authService } from "../services/authService";
import { AuthContext } from "./auth-context";
import { storage } from "../utils/storage";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const expirationTimerRef = useRef<number | null>(null);

  const clearExpirationTimer = useCallback(() => {
    if (expirationTimerRef.current) {
      window.clearTimeout(expirationTimerRef.current);
      expirationTimerRef.current = null;
    }
  }, []);

  const logout = useCallback(
    (reason?: string) => {
      clearExpirationTimer();
      setUser(null);
      setToken(null);
      setExpiresAt(null);
      setError(reason || null);
      storage.clear();
    },
    [clearExpirationTimer],
  );

  useEffect(() => {
    const session = storage.getSession();

    if (session && !authService.isTokenExpired(session.token, session.expiresAt)) {
      const normalizedSession = authService.normalizeSession(session);
      setUser(normalizedSession.user);
      setToken(normalizedSession.token);
      setExpiresAt(normalizedSession.expiresAt);
      storage.setSession(normalizedSession);
    } else if (session) {
      storage.clear();
      setError("Sua sessão expirou. Faça login novamente.");
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    clearExpirationTimer();

    if (!token || !expiresAt) {
      return undefined;
    }

    const remainingTime = expiresAt - Date.now();

    if (remainingTime <= 0) {
      logout("Sua sessão expirou. Faça login novamente.");
      return undefined;
    }

    expirationTimerRef.current = window.setTimeout(() => {
      logout("Sua sessão expirou. Faça login novamente.");
    }, remainingTime);

    return () => {
      clearExpirationTimer();
    };
  }, [token, expiresAt, clearExpirationTimer, logout]);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.login({ email, password });
      setUser(response.user);
      setToken(response.token);
      setExpiresAt(response.expiresAt);
      storage.setSession(response);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Erro ao fazer login";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const hasRole = useCallback(
    (roles: User["role"] | User["role"][]) => {
      if (!user) {
        return false;
      }

      const allowedRoles = Array.isArray(roles) ? roles : [roles];
      return allowedRoles.includes(user.role);
    },
    [user],
  );

  const value = useMemo(
    () => ({
      user,
      token,
      expiresAt,
      isAuthenticated: !!user && !!token,
      isLoading,
      error,
      login,
      logout,
      clearError,
      hasRole,
    }),
    [user, token, expiresAt, isLoading, error, login, logout, clearError, hasRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
