import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LoginForm } from "../components/LoginForm";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error, isAuthenticated } = useAuth();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from || "/dashboard", { replace: true });
    }
  }, [from, isAuthenticated, navigate]);

  const handleLogin = async (email: string, password: string) => {
    await login(email, password);
    navigate(from || "/dashboard");
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.copy}>
          <span>Northstar Systems</span>
          <h1>Enterprise workspace</h1>
          <p>
            Existing auth flow extended with role-based routes, expiring fake JWTs,
            and an enterprise navigation shell.
          </p>
        </div>
        <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
}
