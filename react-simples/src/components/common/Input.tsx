import { ChangeEvent, HTMLInputTypeAttribute } from "react";
import styles from "./Input.module.css";

interface InputOption {
  label: string;
  value: string;
}

interface BaseInputProps {
  label?: string;
  error?: string | null;
  hint?: string;
  kind?: "input" | "select" | "textarea";
  options?: InputOption[];
  id?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  type?: HTMLInputTypeAttribute;
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  className?: string;
}

export function Input({
  label,
  error,
  hint,
  kind = "input",
  options = [],
  className = "",
  id,
  ...props
}: BaseInputProps) {
  const inputId = id || props.name;

  return (
    <label className={styles.field} htmlFor={inputId}>
      {label && <span className={styles.label}>{label}</span>}

      {kind === "textarea" ? (
        <textarea
          id={inputId}
          className={[styles.control, styles.textarea, className].join(" ")}
          {...props}
        />
      ) : kind === "select" ? (
        <select
          id={inputId}
          className={[styles.control, styles.select, className].join(" ")}
          value={props.value}
          onChange={props.onChange}
          name={props.name}
          disabled={props.disabled}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={inputId}
          className={[styles.control, className].join(" ")}
          {...props}
        />
      )}

      {error ? <span className={styles.error}>{error}</span> : null}
      {!error && hint ? <span className={styles.hint}>{hint}</span> : null}
    </label>
  );
}
