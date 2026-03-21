import { FormEvent, useState } from "react";
import styles from "./LoginForm.module.css";
import { Alert, Loading } from "./Alert";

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
    return <Loading message="Fazendo login..." />;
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
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          disabled={isLoading}
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="password">Senha</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="sua senha"
          disabled={isLoading}
        />
      </div>

      <button type="submit" className={styles.submitBtn} disabled={isLoading}>
        Entrar
      </button>

      <p className={styles.hint}>
        Dica: Use qualquer email para entrar (ex: user@example.com)
      </p>
    </form>
  );
}
