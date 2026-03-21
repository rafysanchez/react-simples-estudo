import { config } from "../utils/constants";
import { apiService } from "./apiService";
import {
  ApiResponse,
  AuthResponse,
  AuthSession,
  LoginPayload,
  Post,
  Role,
} from "../types";

const roleProfiles: Record<Role, { department: string; title: string }> = {
  admin: {
    department: "Operations",
    title: "Platform Operations Lead",
  },
  manager: {
    department: "Revenue",
    title: "Revenue Team Manager",
  },
  user: {
    department: "Customer Success",
    title: "Customer Operations Specialist",
  },
};

function unwrapResponse<T>(response: ApiResponse<T>, fallbackMessage: string): T {
  if (response.success && response.data !== undefined) {
    return response.data;
  }

  throw new Error(response.error || response.message || fallbackMessage);
}

function determineRole(email: string): Role {
  if (email.toLowerCase().includes("admin")) {
    return "admin";
  }

  if (email.toLowerCase().includes("manager")) {
    return "manager";
  }

  return "user";
}

function formatNameFromEmail(email: string): string {
  return email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase())
    .join(" ");
}

function mapEmailToExternalUserId(email: string): string {
  const normalized = email.trim().toLowerCase();
  const total = [...normalized].reduce(
    (accumulator, character) => accumulator + character.charCodeAt(0),
    0,
  );

  return String((total % 10) + 1);
}

function buildUserProfile(email: string, role: Role) {
  const profile = roleProfiles[role];

  return {
    id: mapEmailToExternalUserId(email),
    name: formatNameFromEmail(email),
    email,
    avatar: `https://i.pravatar.cc/150?u=${email}`,
    role,
    department: profile.department,
    title: profile.title,
  };
}

function createFakeJwt(email: string, role: Role, expiresAt: number): string {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      sub: email,
      role,
      exp: Math.floor(expiresAt / 1000),
    }),
  );

  return `${header}.${payload}.fake-signature`;
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      window.setTimeout(() => {
        if (!payload.email.includes("@")) {
          reject(new Error("Email inválido"));
          return;
        }

        if (payload.password.trim().length < 3) {
          reject(new Error("A senha precisa ter pelo menos 3 caracteres."));
          return;
        }

        const role = determineRole(payload.email);
        const expiresAt = Date.now() + config.SESSION_DURATION_MS;

        resolve({
          user: buildUserProfile(payload.email, role),
          token: createFakeJwt(payload.email, role, expiresAt),
          expiresAt,
        });
      }, 900);
    });
  },

  isTokenExpired(token: string, expiresAt?: number | null): boolean {
    if (expiresAt) {
      return Date.now() >= expiresAt;
    }

    try {
      const [, payload] = token.split(".");
      const parsed = JSON.parse(atob(payload)) as { exp: number };
      return Date.now() >= parsed.exp * 1000;
    } catch {
      return true;
    }
  },

  async fetchUserProfile(userId: string): Promise<unknown> {
    const response = await apiService.get(`/users/${userId}`, true);
    return unwrapResponse(response, "Erro ao carregar perfil do usuário.");
  },

  async fetchUserPosts(userId: string): Promise<Post[]> {
    const response = await apiService.get<Post[]>(`/posts?userId=${userId}`, true);
    return unwrapResponse(response, "Erro ao carregar posts do usuário.");
  },

  normalizeSession(session: AuthSession): AuthSession {
    const role = session.user?.role || determineRole(session.user.email);

    return {
      ...session,
      user: buildUserProfile(session.user.email, role),
    };
  },
};
