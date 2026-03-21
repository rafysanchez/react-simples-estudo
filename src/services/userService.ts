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
  {
    id: "usr-1004",
    name: "Camila Rocha",
    email: "camila.rocha@northstar.com",
    role: "user",
    department: "Customer Success",
    status: "active",
    createdAt: "2025-11-21T13:40:00.000Z",
    lastActiveAt: "2026-03-20T14:20:00.000Z",
  },
  {
    id: "usr-1005",
    name: "Felipe Nunes",
    email: "felipe.nunes@northstar.com",
    role: "manager",
    department: "Sales",
    status: "active",
    createdAt: "2025-09-09T08:15:00.000Z",
    lastActiveAt: "2026-03-21T08:05:00.000Z",
  },
  {
    id: "usr-1006",
    name: "Bruna Martins",
    email: "bruna.martins@northstar.com",
    role: "user",
    department: "Finance",
    status: "active",
    createdAt: "2025-12-04T10:10:00.000Z",
    lastActiveAt: "2026-03-19T18:35:00.000Z",
  },
  {
    id: "usr-1007",
    name: "Diego Almeida",
    email: "diego.almeida@northstar.com",
    role: "user",
    department: "Operations",
    status: "disabled",
    createdAt: "2025-07-18T11:30:00.000Z",
    lastActiveAt: "2026-02-26T12:00:00.000Z",
  },
  {
    id: "usr-1008",
    name: "Larissa Gomes",
    email: "larissa.gomes@northstar.com",
    role: "user",
    department: "Product",
    status: "active",
    createdAt: "2026-02-08T09:55:00.000Z",
    lastActiveAt: "2026-03-21T09:45:00.000Z",
  },
  {
    id: "usr-1009",
    name: "Renato Souza",
    email: "renato.souza@northstar.com",
    role: "manager",
    department: "Support",
    status: "active",
    createdAt: "2025-10-28T14:50:00.000Z",
    lastActiveAt: "2026-03-20T20:15:00.000Z",
  },
  {
    id: "usr-1010",
    name: "Patricia Melo",
    email: "patricia.melo@northstar.com",
    role: "user",
    department: "People",
    status: "invited",
    createdAt: "2026-03-03T16:20:00.000Z",
    lastActiveAt: "2026-03-17T11:30:00.000Z",
  },
  {
    id: "usr-1011",
    name: "Thiago Ribeiro",
    email: "thiago.ribeiro@northstar.com",
    role: "user",
    department: "Engineering",
    status: "active",
    createdAt: "2025-11-30T17:10:00.000Z",
    lastActiveAt: "2026-03-21T07:20:00.000Z",
  },
  {
    id: "usr-1012",
    name: "Vivian Duarte",
    email: "vivian.duarte@northstar.com",
    role: "user",
    department: "Marketing",
    status: "active",
    createdAt: "2026-01-24T12:35:00.000Z",
    lastActiveAt: "2026-03-20T15:55:00.000Z",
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
