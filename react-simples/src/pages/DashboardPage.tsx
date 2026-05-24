import { useCallback, useMemo } from "react";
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

function formatTime(value: number | string) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function DashboardPage() {
  const { user, expiresAt, hasRole } = useAuth();

  const loadPosts = useCallback(() => {
    if (!user?.id) {
      return Promise.resolve([]);
    }

    return authService.fetchUserPosts(user.id);
  }, [user?.id]);

  const {
    data: posts,
    loading,
    error,
    execute,
  } = useAsync<Post[]>(loadPosts, true);

  const loadTeamMembers = useCallback(() => userService.list(), []);
  const {
    data: teamMembers,
    loading: usersLoading,
    error: usersError,
  } = useAsync(
    loadTeamMembers,
    true,
  );

  const directoryMetrics = useMemo(() => {
    const members = teamMembers || [];
    const activeMembers = members.filter((member) => member.status === "active");
    const invitedMembers = members.filter((member) => member.status === "invited");
    const leadership = members.filter((member) =>
      ["admin", "manager"].includes(member.role),
    );
    const departments = new Set(members.map((member) => member.department));
    const disabledMembers = members.filter((member) => member.status === "disabled");

    const departmentLoad = members.reduce<Record<string, number>>(
      (accumulator, member) => {
        accumulator[member.department] = (accumulator[member.department] || 0) + 1;
        return accumulator;
      },
      {},
    );

    const busiestDepartment =
      Object.entries(departmentLoad).sort((left, right) => right[1] - left[1])[0] ||
      null;

    const recentlyActive = members
      .slice()
      .sort(
        (left, right) =>
          new Date(right.lastActiveAt).getTime() -
          new Date(left.lastActiveAt).getTime(),
      )
      .slice(0, 4);

    return {
      totalMembers: members.length,
      activeMembers: activeMembers.length,
      invitedMembers: invitedMembers.length,
      leadershipCount: leadership.length,
      departmentCount: departments.size,
      disabledCount: disabledMembers.length,
      busiestDepartment,
      recentlyActive,
    };
  }, [teamMembers]);

  const metrics = useMemo(
    () => [
      {
        label: "Team members",
        value: `${directoryMetrics.totalMembers}`,
        hint: `${directoryMetrics.activeMembers} active, ${directoryMetrics.invitedMembers} invited`,
      },
      {
        label: "Departments",
        value: `${directoryMetrics.departmentCount}`,
        hint: directoryMetrics.busiestDepartment
          ? `${directoryMetrics.busiestDepartment[0]} has ${directoryMetrics.busiestDepartment[1]} people`
          : "Directory data is still loading",
      },
      {
        label: "Leadership coverage",
        value: `${directoryMetrics.leadershipCount}`,
        hint:
          directoryMetrics.disabledCount > 0
            ? `${directoryMetrics.disabledCount} account requires attention`
            : "No blocked accounts right now",
      },
      {
        label: "Session ends",
        value: expiresAt ? formatTime(expiresAt) : "--",
        hint: user?.title || `${user?.department || "Workspace"} access`,
      },
    ],
    [directoryMetrics, expiresAt, user?.department, user?.title],
  );

  const recentPosts = useMemo(
    () =>
      (posts || []).slice(0, 4).map((post, index) => ({
        ...post,
        title: `Update ${index + 1}: ${post.title}`,
      })),
    [posts],
  );

  const workspaceNotes = useMemo(
    () => [
      {
        title: "Directory health",
        description: `${directoryMetrics.activeMembers} active collaborators are distributed across ${directoryMetrics.departmentCount} departments.`,
      },
      {
        title: "Invitations pending",
        description:
          directoryMetrics.invitedMembers > 0
            ? `${directoryMetrics.invitedMembers} invited users still need onboarding follow-up.`
            : "There are no pending invitations in the current mock directory.",
      },
      {
        title: "Most recent activity",
        description:
          directoryMetrics.recentlyActive[0]
            ? `${directoryMetrics.recentlyActive[0].name} was last seen at ${formatTime(
                directoryMetrics.recentlyActive[0].lastActiveAt,
              )}.`
            : "Recent activity will appear after the directory loads.",
      },
    ],
    [directoryMetrics],
  );

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.pill}>Operations overview</span>
          <h1>Dashboard</h1>
          <p>
            Welcome back, {user?.name}. This view now combines live session
            context, a more realistic team directory, and a user feed that
            resolves against valid records.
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

      {usersError ? (
        <Alert type="error" message={`Erro ao carregar usuários: ${usersError}`} />
      ) : null}

      <section className={styles.statsGrid}>
        {usersLoading ? (
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Carregando métricas...</span>
          </div>
        ) : (
          metrics.map((metric) => (
            <article key={metric.label} className={styles.statCard}>
              <span className={styles.statLabel}>{metric.label}</span>
              <div className={styles.statValue}>{metric.value}</div>
              <p className={styles.statHint}>{metric.hint}</p>
            </article>
          ))
        )}
      </section>

      <section className={styles.contentGrid}>
        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2>Activity feed</h2>
              <p>Loaded through the existing auth service with a valid user id.</p>
            </div>
          </div>

          {error ? (
            <Alert type="error" message={`Erro ao carregar posts: ${error}`} />
          ) : null}

          {loading ? <LoadingSpinner message="Loading activity..." /> : null}

          {!loading && !error && recentPosts.length === 0 ? (
            <EmptyState
              title="No activity found"
              description="This profile does not have recent items in the current feed."
              action={
                <Button variant="secondary" onClick={() => execute()}>
                  Reload
                </Button>
              }
            />
          ) : null}

          {!loading && !error && recentPosts.length > 0 ? (
            <div className={styles.list}>
              {recentPosts.map((post) => (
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
              <h2>Team snapshot</h2>
              <p>Mocked directory data is now used to summarize workforce health.</p>
            </div>
          </div>

          {usersLoading && !teamMembers ? (
            <LoadingSpinner message="Loading workspace stats..." />
          ) : (
            <div className={styles.stack}>
              {workspaceNotes.map((note) => (
                <div key={note.title} className={styles.listItem}>
                  <strong>{note.title}</strong>
                  <span>{note.description}</span>
                </div>
              ))}
              <div className={styles.listItem}>
                <strong>Reports access</strong>
                <span>
                  {hasRole(["admin", "manager"])
                    ? "This session can access management reports."
                    : "This session is limited to the standard workspace."}
                </span>
              </div>
            </div>
          )}
        </article>
      </section>
    </div>
  );
}
