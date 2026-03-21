import { apiService } from "./apiService";
import { ManagedUser, UserFormValues } from "../types";

const seedUsers: ManagedUser[] = [
  {
    id: "usr-1001",
    name: "Ana Costa",
    email: "ana.costa@northstar.com",
    role: "admin",
    department: "Operations",
    status: "active",
    createdAt: "2025-08-14T09:30:00.000Z",
    lastActiveAt: "2026-03-20T10:00:00.000Z",
  },
  {
    id: "usr-1002",
    name: "Marcos Lima",
    email: "marcos.lima@northstar.com",
    role: "manager",
    department: "Revenue",
    status: "active",
    createdAt: "2025-10-03T12:15:00.000Z",
    lastActiveAt: "2026-03-20T09:10:00.000Z",
  },
  {
    id: "usr-1003",
    name: "Julia Pereira",
    email: "julia.pereira@northstar.com",
    role: "user",
    department: "Support",
    status: "invited",
    createdAt: "2026-01-11T15:00:00.000Z",
    lastActiveAt: "2026-03-18T16:45:00.000Z",
  },
];

let usersDb = [...seedUsers];

function sortUsers(users: ManagedUser[]): ManagedUser[] {
  return [...users].sort((left, right) => left.name.localeCompare(right.name));
}

function createUserPayload(values: UserFormValues): ManagedUser {
  const now = new Date().toISOString();

  return {
    id: `usr-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    lastActiveAt: now,
    ...values,
  };
}

function ensureUniqueEmail(email: string, ignoreId?: string) {
  const existingUser = usersDb.find(
    (user) => user.email.toLowerCase() === email.toLowerCase() && user.id !== ignoreId,
  );

  if (existingUser) {
    throw new Error("Já existe um usuário com este email.");
  }
}

export const userService = {
  async list(): Promise<ManagedUser[]> {
    const response = await apiService.simulateRequest(
      () => sortUsers(usersDb),
      550,
      "Não foi possível carregar usuários.",
    );

    if (!response.success || !response.data) {
      throw new Error(response.error || "Não foi possível carregar usuários.");
    }

    return response.data;
  },

  async getById(id: string): Promise<ManagedUser> {
    const response = await apiService.simulateRequest(
      () => {
        const user = usersDb.find((item) => item.id === id);
        if (!user) {
          throw new Error("Usuário não encontrado.");
        }
        return user;
      },
      350,
      "Não foi possível carregar o usuário.",
    );

    if (!response.success || !response.data) {
      throw new Error(response.error || "Não foi possível carregar o usuário.");
    }

    return response.data;
  },

  async create(values: UserFormValues): Promise<ManagedUser> {
    const response = await apiService.simulateRequest(
      () => {
        ensureUniqueEmail(values.email);
        const newUser = createUserPayload(values);
        usersDb = sortUsers([newUser, ...usersDb]);
        return newUser;
      },
      650,
      "Não foi possível criar o usuário.",
    );

    if (!response.success || !response.data) {
      throw new Error(response.error || "Não foi possível criar o usuário.");
    }

    return response.data;
  },

  async update(id: string, values: UserFormValues): Promise<ManagedUser> {
    const response = await apiService.simulateRequest(
      () => {
        ensureUniqueEmail(values.email, id);
        let updatedUser: ManagedUser | null = null;

        usersDb = usersDb.map((user) => {
          if (user.id !== id) {
            return user;
          }

          updatedUser = {
            ...user,
            ...values,
            lastActiveAt: new Date().toISOString(),
          };

          return updatedUser;
        });

        if (!updatedUser) {
          throw new Error("Usuário não encontrado.");
        }

        usersDb = sortUsers(usersDb);
        return updatedUser;
      },
      650,
      "Não foi possível atualizar o usuário.",
    );

    if (!response.success || !response.data) {
      throw new Error(response.error || "Não foi possível atualizar o usuário.");
    }

    return response.data;
  },

  async remove(id: string): Promise<void> {
    const response = await apiService.simulateRequest(
      () => {
        const exists = usersDb.some((user) => user.id === id);
        if (!exists) {
          throw new Error("Usuário não encontrado.");
        }

        usersDb = usersDb.filter((user) => user.id !== id);
      },
      500,
      "Não foi possível remover o usuário.",
    );

    if (!response.success) {
      throw new Error(response.error || "Não foi possível remover o usuário.");
    }
  },
};
