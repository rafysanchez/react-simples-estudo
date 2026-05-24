import { FormEvent, useState } from "react";
import { Button } from "./common/Button";
import { Input } from "./common/Input";
import styles from "./LoginForm.module.css";
import { Alert } from "./Alert";
import { LoadingSpinner } from "./common/LoadingSpinner";

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

export function LoginForm({
  onSubmit,
  isLoading = false,
  error,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocalError(null);

    if (!email || !password) {
      setLocalError("Email e senha são obrigatórios");
      return;
    }

    try {
      await onSubmit(email, password);
      setEmail("");
      setPassword("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Erro ao fazer login";
      setLocalError(message);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Fazendo login..." />;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Login</h2>

      {(error || localError) && (
        <Alert
          type="error"
          message={error || localError || ""}
          onClose={() => setLocalError(null)}
        />
      )}

      <div className={styles.group}>
        <Input
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@northstar.com"
          disabled={isLoading}
        />
      </div>

      <div className={styles.group}>
        <Input
          id="password"
          label="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          disabled={isLoading}
        />
      </div>

      <Button type="submit" className={styles.submitBtn} disabled={isLoading} fullWidth>
        Entrar
      </Button>

      <p className={styles.hint}>
        Dica: use `admin@...`, `manager@...` ou qualquer outro email para simular os perfis.
      </p>
    </form>
  );
}
