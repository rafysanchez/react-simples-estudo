import { useMemo, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { config } from "../../utils/constants";
import { ThemeToggle } from "../common/ThemeToggle";
import styles from "./AppLayout.module.css";

interface MenuItem {
  label: string;
  to: string;
  roles?: Array<"admin" | "manager" | "user">;
}

const menuGroups: Array<{ title: string; items: MenuItem[] }> = [
  {
    title: "Workspace",
    items: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Products", to: "/products" },
      { label: "Orders", to: "/orders" },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Users", to: "/users", roles: ["admin"] },
      { label: "Reports", to: "/reports", roles: ["admin", "manager"] },
    ],
  },
  {
    title: "Preferences",
    items: [
      { label: "Settings", to: "/settings" },
      { label: "Profile", to: "/profile" },
    ],
  },
];

export function AppLayout() {
  const { user, logout, expiresAt } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleGroups = useMemo(
    () =>
      menuGroups
        .map((group) => ({
          ...group,
          items: group.items.filter(
            (item) =>
              !item.roles || (user ? item.roles.includes(user.role) : false),
          ),
        }))
        .filter((group) => group.items.length > 0),
    [user],
  );

  const sessionLabel = useMemo(() => {
    if (!expiresAt) {
      return "No session";
    }

    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(expiresAt));
  }, [expiresAt]);

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
        <div className={styles.brand}>
          <span className={styles.brandBadge}>NS</span>
          <div>
            <strong>{config.COMPANY_NAME}</strong>
            <p>Enterprise Console</p>
          </div>
        </div>

        <nav className={styles.nav}>
          {visibleGroups.map((group) => (
            <div key={group.title} className={styles.navGroup}>
              <p className={styles.groupTitle}>{group.title}</p>
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ""}`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div className={styles.contentArea}>
        <header className={styles.header}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setSidebarOpen((current) => !current)}
          >
            Menu
          </button>

          <div className={styles.headerInfo}>
            <div>
              <strong>{user?.name}</strong>
              <p>
                {user?.title} · {user?.role}
              </p>
            </div>
            <div className={styles.meta}>
              <ThemeToggle />
              <span>Session until {sessionLabel}</span>
              <button
                type="button"
                className={styles.logoutButton}
                onClick={() => logout()}
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className={styles.main}>
          <Outlet />
        </main>

        <footer className={styles.footer}>
          <span>
            {config.COMPANY_NAME} · Version {config.APP_VERSION}
          </span>
          <div className={styles.footerLinks}>
            <a
              href="https://example.com/status"
              target="_blank"
              rel="noreferrer"
            >
              Status
            </a>
            <a
              href="https://example.com/support"
              target="_blank"
              rel="noreferrer"
            >
              Support
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
