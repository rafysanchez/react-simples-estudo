import { useCallback, useState } from "react";
import { ManagedUser, UserFormValues } from "../types";
import { userService } from "../services/userService";

export function useUsers() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await userService.list();
      setUsers(response);
      return response;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Não foi possível carregar usuários.";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = useCallback(async (values: UserFormValues) => {
    setLoading(true);
    setError(null);

    try {
      const createdUser = await userService.create(values);
      setUsers((currentUsers) =>
        [...currentUsers, createdUser].sort((left, right) =>
          left.name.localeCompare(right.name),
        ),
      );
      return createdUser;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Não foi possível criar o usuário.";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUser = useCallback(async (id: string, values: UserFormValues) => {
    setLoading(true);
    setError(null);

    try {
      const updatedUser = await userService.update(id, values);
      setUsers((currentUsers) =>
        currentUsers
          .map((user) => (user.id === id ? updatedUser : user))
          .sort((left, right) => left.name.localeCompare(right.name)),
      );
      return updatedUser;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Não foi possível atualizar o usuário.";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteUser = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      await userService.remove(id);
      setUsers((currentUsers) => currentUsers.filter((user) => user.id !== id));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Não foi possível remover o usuário.";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    users,
    loading,
    error,
    setError,
    loadUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
