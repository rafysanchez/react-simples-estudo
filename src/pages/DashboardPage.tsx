import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useAsync } from "../hooks/useAsync";
import { authService } from "../services/authService";
import { UserCard } from "../components/UserCard";
import { Alert, Loading, EmptyState } from "../components/Alert";
import { Post } from "../types";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const { user, logout } = useAuth();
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

  useEffect(() => {
    if (user?.id) {
      execute();
    }
  }, [user?.id, execute]);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <header className={styles.header}>
          <h1>Dashboard</h1>
          <p>Bem-vindo de volta!</p>
        </header>

        <UserCard user={user} onLogout={logout} />

        <section className={styles.section}>
          <h2>Posts do Usuário</h2>

          {error && (
            <Alert type="error" message={`Erro ao carregar posts: ${error}`} />
          )}

          {loading && <Loading message="Carregando posts..." />}

          {!loading && !error && (!posts || posts.length === 0) && (
            <EmptyState
              title="Nenhum post encontrado"
              description="Este usuário ainda não tem posts."
              action={{
                label: "Tentar novamente",
                onClick: () => execute(),
              }}
            />
          )}

          {!loading && !error && posts && posts.length > 0 && (
            <div className={styles.postList}>
              {posts.slice(0, 5).map((post) => (
                <article key={post.id} className={styles.post}>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <small>Post #{post.id}</small>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
