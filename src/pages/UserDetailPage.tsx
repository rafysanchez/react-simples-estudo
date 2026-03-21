import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert } from "../components/Alert";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { userService } from "../services/userService";
import { ManagedUser } from "../types";
import styles from "./PageShell.module.css";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

export function UserDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState<ManagedUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    userService
      .getById(id)
      .then((response) => setUser(response))
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load user.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <LoadingSpinner message="Loading user details..." />;
  }

  if (error) {
    return <Alert type="error" message={error} onClose={() => setError(null)} />;
  }

  if (!user) {
    return (
      <EmptyState
        title="No data found"
        description="The selected user does not exist in the mocked dataset."
        action={
          <Link to="/users">
            <Button>Back to users</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.pill}>{user.role}</span>
          <h1>{user.name}</h1>
          <p>Inspect the mocked user record and navigate to edit when needed.</p>
        </div>

        <div className={styles.heroActions}>
          <Button variant="secondary" onClick={() => navigate("/users")}>
            Back
          </Button>
          <Link to={`/users/${user.id}/edit`}>
            <Button>Edit user</Button>
          </Link>
        </div>
      </section>

      <section className={styles.detailCard}>
        <div className={styles.detailGrid}>
          <div className={styles.detailItem}>
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>
          <div className={styles.detailItem}>
            <span>Department</span>
            <strong>{user.department}</strong>
          </div>
          <div className={styles.detailItem}>
            <span>Status</span>
            <strong>{user.status}</strong>
          </div>
          <div className={styles.detailItem}>
            <span>Created</span>
            <strong>{formatDate(user.createdAt)}</strong>
          </div>
          <div className={styles.detailItem}>
            <span>Last active</span>
            <strong>{formatDate(user.lastActiveAt)}</strong>
          </div>
        </div>
      </section>
    </div>
  );
}
