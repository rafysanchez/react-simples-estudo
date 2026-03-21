import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { useAuth } from "../hooks/useAuth";
import { authService } from "../services/authService";
import { userService } from "../services/userService";
import { Alert } from "../components/Alert";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { Post } from "../types";
import styles from "./PageShell.module.css";

export function DashboardPage() {
  const { user, expiresAt, hasRole } = useAuth();
  const {
    data: posts,
    loading,
    error,
    execute,
  } = useAsync<Post[]>(() => {
    if (!user?.id) {
      return Promise.resolve([]);
    }
    return authService.fetchUserPosts(user.id);
  }, false);

  const {
    data: teamMembers,
    loading: usersLoading,
    execute: loadUsers,
  } = useAsync(userService.list, false);

  useEffect(() => {
    if (user?.id) {
      execute();
      loadUsers().catch(() => undefined);
    }
  }, [user?.id, execute, loadUsers]);

  const metrics = useMemo(
    () => [
      {
        label: "Role",
        value: user?.role || "-",
        hint: `${user?.department || "No department"} team`,
      },
      {
        label: "Users",
        value: `${teamMembers?.length || 0}`,
        hint: "Mocked directory records",
      },
      {
        label: "Reports access",
        value: hasRole(["admin", "manager"]) ? "Enabled" : "Restricted",
        hint: "Controlled by permission guard",
      },
      {
        label: "Session",
        value: expiresAt
          ? new Intl.DateTimeFormat("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }).format(new Date(expiresAt))
          : "--",
        hint: "Automatic logout on expiration",
      },
    ],
    [expiresAt, hasRole, teamMembers?.length, user?.department, user?.role],
  );

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.pill}>Authenticated overview</span>
          <h1>Dashboard</h1>
          <p>
            Welcome back, {user?.name}. This view combines role-aware access, mocked
            enterprise stats, and an external posts feed behind the service layer.
          </p>
        </div>

        <div className={styles.heroActions}>
          {hasRole("admin") ? (
            <Link to="/users">
              <Button>Manage users</Button>
            </Link>
          ) : null}
          {hasRole(["admin", "manager"]) ? (
            <Link to="/reports">
              <Button variant="secondary">Open reports</Button>
            </Link>
          ) : null}
        </div>
      </section>

      <section className={styles.statsGrid}>
        {metrics.map((metric) => (
          <article key={metric.label} className={styles.statCard}>
            <span className={styles.statLabel}>{metric.label}</span>
            <div className={styles.statValue}>{metric.value}</div>
            <p className={styles.statHint}>{metric.hint}</p>
          </article>
        ))}
      </section>

      <section className={styles.contentGrid}>
        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2>Recent posts</h2>
              <p>Fetched through the existing auth service.</p>
            </div>
          </div>

          {error ? <Alert type="error" message={`Erro ao carregar posts: ${error}`} /> : null}

          {loading ? <LoadingSpinner message="Loading activity..." /> : null}

          {!loading && !error && (!posts || posts.length === 0) ? (
            <EmptyState
              title="No data found"
              description="This user does not have any posts in the mocked dashboard feed."
              action={
                <Button variant="secondary" onClick={() => execute()}>
                  Reload
                </Button>
              }
            />
          ) : null}

          {!loading && !error && posts?.length ? (
            <div className={styles.list}>
              {posts.slice(0, 5).map((post) => (
                <article key={post.id} className={styles.listItem}>
                  <strong>{post.title}</strong>
                  <p>{post.body}</p>
                </article>
              ))}
            </div>
          ) : null}
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2>Workspace notes</h2>
              <p>Shared navigation and protection rules are active.</p>
            </div>
          </div>

          {usersLoading && !teamMembers ? (
            <LoadingSpinner message="Loading workspace stats..." />
          ) : (
            <div className={styles.stack}>
              <div className={styles.listItem}>
                <strong>Role-based routing</strong>
                <span>Users is admin-only. Reports is limited to admins and managers.</span>
              </div>
              <div className={styles.listItem}>
                <strong>Session persistence</strong>
                <span>localStorage stays in sync with the simulated JWT and expiry.</span>
              </div>
              <div className={styles.listItem}>
                <strong>Reusable UI system</strong>
                <span>Buttons, inputs, table, modal, empty state, and loading are shared.</span>
              </div>
            </div>
          )}
        </article>
      </section>
    </div>
  );
}
