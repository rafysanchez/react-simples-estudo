import styles from "./UserCard.module.css";
import { User } from "../types";

interface UserCardProps {
  user: User | null;
  onLogout: () => void;
}

export function UserCard({ user, onLogout }: UserCardProps) {
  if (!user) return null;

  return (
    <div className={styles.card}>
      <img src={user.avatar} alt={user.name} className={styles.avatar} />
      <div className={styles.info}>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
      <button className={styles.logoutBtn} onClick={onLogout}>
        Sair
      </button>
    </div>
  );
}
