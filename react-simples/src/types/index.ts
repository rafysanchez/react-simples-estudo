export type Role = "admin" | "manager" | "user";

export type UserStatus = "active" | "invited" | "disabled";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: Role;
  department: string;
  title: string;
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  status: UserStatus;
  createdAt: string;
  lastActiveAt: string;
}

export interface UserFormValues {
  name: string;
  email: string;
  role: Role;
  department: string;
  status: UserStatus;
}

export interface AuthResponse {
  user: User;
  token: string;
  expiresAt: number;
}

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: number;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  expiresAt: number | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: (reason?: string) => void;
  clearError: () => void;
  hasRole: (roles: Role | Role[]) => boolean;
}
