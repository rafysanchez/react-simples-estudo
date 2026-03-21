export function KpiCard({ title, value, subtitle, icon }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex flex-column gap-2">
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted text-uppercase small">{title}</span>
          {icon && <span className="fs-4 text-primary" aria-hidden="true">{icon}</span>}
        </div>
        <span className="display-6 fw-semibold">{value}</span>
        {subtitle && <span className="text-success small">{subtitle}</span>}
      </div>
    </div>
  );
}
