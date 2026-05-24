import styles from "./LoadingSpinner.module.css";

interface LoadingSpinnerProps {
  message?: string;
  fullPage?: boolean;
}

export function LoadingSpinner({
  message = "Loading...",
  fullPage = false,
}: LoadingSpinnerProps) {
  return (
    <div className={fullPage ? styles.fullPage : styles.inline}>
      <span className={styles.spinner} />
      <p>{message}</p>
    </div>
  );
}
