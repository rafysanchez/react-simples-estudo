import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Alert } from "../components/Alert";
import { ConfirmDialog } from "../components/common/ConfirmDialog";
import { Button } from "../components/common/Button";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { Table, TableColumn } from "../components/common/Table";
import { useUsers } from "../hooks/useUsers";
import { ManagedUser } from "../types";
import styles from "./PageShell.module.css";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

export function UsersPage() {
  const { users, loading, error, setError, loadUsers, deleteUser } = useUsers();
  const [pendingUser, setPendingUser] = useState<ManagedUser | null>(null);

  useEffect(() => {
    loadUsers().catch(() => undefined);
  }, [loadUsers]);

  const handleDelete = useCallback(async () => {
    if (!pendingUser) {
      return;
    }

    try {
      await deleteUser(pendingUser.id);
      setPendingUser(null);
    } catch {
      return;
    }
  }, [deleteUser, pendingUser]);

  const columns = useMemo<TableColumn<ManagedUser>[]>(
    () => [
      {
        id: "user",
        header: "User",
        render: (user) => (
          <div>
            <strong>{user.name}</strong>
            <div className={styles.meta}>{user.email}</div>
          </div>
        ),
      },
      {
        id: "role",
        header: "Role",
        render: (user) => user.role,
      },
      {
        id: "department",
        header: "Department",
        render: (user) => user.department,
      },
      {
        id: "status",
        header: "Status",
        render: (user) => (
          <span className={`${styles.status} ${styles[user.status]}`}>{user.status}</span>
        ),
      },
      {
        id: "active",
        header: "Last active",
        render: (user) => formatDate(user.lastActiveAt),
      },
      {
        id: "actions",
        header: "Actions",
        render: (user) => (
          <div className={styles.rowActions}>
            <Link to={`/users/${user.id}`}>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </Link>
            <Link to={`/users/${user.id}/edit`}>
              <Button variant="secondary" size="sm">
                Edit
              </Button>
            </Link>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setPendingUser(user)}
            >
              Delete
            </Button>
          </div>
        ),
      },
    ],
    [],
  );

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.pill}>Admin only</span>
          <h1>Users</h1>
          <p>Manage team members, roles, and account lifecycle from one place.</p>
        </div>

        <Link to="/users/new">
          <Button size="lg">New user</Button>
        </Link>
      </section>

      {error ? <Alert type="error" message={error} onClose={() => setError(null)} /> : null}

      {loading && users.length === 0 ? (
        <LoadingSpinner message="Loading users..." />
      ) : (
        <Table
          columns={columns}
          data={users}
          rowKey={(user) => user.id}
          emptyTitle="No data found"
          emptyDescription="Create the first team member to start the mocked CRUD flow."
        />
      )}

      <ConfirmDialog
        open={!!pendingUser}
        title="Delete user"
        description={`Remove ${pendingUser?.name} from the mocked directory?`}
        confirmLabel="Delete"
        onCancel={() => setPendingUser(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
