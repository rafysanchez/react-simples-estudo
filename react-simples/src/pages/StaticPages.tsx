import { Link, useLocation } from "react-router-dom";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import styles from "./PageShell.module.css";

interface ModulePageProps {
  title: string;
  description: string;
  badge: string;
  highlights: string[];
}

function ModulePage({ title, description, badge, highlights }: ModulePageProps) {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.pill}>{badge}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.stack}>
          {highlights.map((item) => (
            <article key={item} className={styles.listItem}>
              <strong>{item}</strong>
              <p>Incremental placeholder module ready to be replaced by real feature work.</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ProductsPage() {
  return (
    <ModulePage
      title="Products"
      badge="Catalog"
      description="Product operations live behind the shared enterprise layout and service boundaries."
      highlights={["Catalog governance", "Price updates", "Availability insights"]}
    />
  );
}

export function OrdersPage() {
  return (
    <ModulePage
      title="Orders"
      badge="Fulfillment"
      description="Track order workflow, delivery risk, and operational handoff points."
      highlights={["Pending approvals", "Shipment windows", "Escalation queue"]}
    />
  );
}

export function ReportsPage() {
  return (
    <ModulePage
      title="Reports"
      badge="Manager+"
      description="A protected module intended for admins and managers, using the permission guard."
      highlights={["Revenue summary", "Team utilization", "Weekly export"]}
    />
  );
}

export function SettingsPage() {
  return (
    <ModulePage
      title="Settings"
      badge="Workspace"
      description="Workspace settings live here as an authenticated module."
      highlights={["Environment controls", "Notification defaults", "Workspace branding"]}
    />
  );
}

export function ProfilePage() {
  return (
    <ModulePage
      title="Profile"
      badge="Account"
      description="Users can inspect and eventually update their own profile settings from here."
      highlights={["Personal details", "Security activity", "Notification preferences"]}
    />
  );
}

export function UnauthorizedPage() {
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;

  return (
    <EmptyState
      title="Unauthorized"
      description={`You do not have access to ${from || "this area"}.`}
      action={
        <Link to="/dashboard">
          <Button>Return to dashboard</Button>
        </Link>
      }
    />
  );
}

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The requested route does not exist in this enterprise workspace."
      action={
        <Link to="/dashboard">
          <Button>Go to dashboard</Button>
        </Link>
      }
    />
  );
}
