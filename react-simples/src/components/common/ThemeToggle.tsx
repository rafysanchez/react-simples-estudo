import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [isReady, setIsReady] = useState(false);

  // Detectar preferência inicial do sistema
  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    setIsDark(prefersDark);
    setIsReady(true);
  }, []);

  // Aplicar o tema alterando uma classe no document
  const handleToggle = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);

    // Armazenar preferência no localStorage
    localStorage.setItem("theme-preference", newDarkMode ? "dark" : "light");

    // Aplicar tema ao elemento raiz
    if (newDarkMode) {
      document.documentElement.classList.add("dark-mode-override");
      document.documentElement.style.colorScheme = "dark";
    } else {
      document.documentElement.classList.remove("dark-mode-override");
      document.documentElement.style.colorScheme = "light";
    }
  };

  if (!isReady) {
    return null; // Evita hydration mismatch
  }

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={handleToggle}
      title={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
    >
      {isDark ? (
        <span className={styles.icon}>☀️</span>
      ) : (
        <span className={styles.icon}>🌙</span>
      )}
      <span className={styles.label}>{isDark ? "Claro" : "Escuro"}</span>
    </button>
  );
}
