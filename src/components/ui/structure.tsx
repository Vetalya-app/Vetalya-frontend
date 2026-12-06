import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Panel({
  title,
  children,
  action,
  headingId,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  headingId?: string;
}) {
  return (
    <section className="panel" aria-labelledby={headingId}>
      <div className="panel-head">
        <h2 id={headingId}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon?: ReactNode;
}) {
  return (
    <div className="stat-card">
      <div>
        {label}
        {icon}
      </div>
      <strong>{value}</strong>
    </div>
  );
}

export function StatusBadge({ value }: { value: string }) {
  const tone = /rejected|cancelled|expired/i.test(value)
    ? "error"
    : /pending|draft|waiting|unread|trial/i.test(value)
      ? "warning"
      : /^(issued|active|paid|confirmed|recorded|approved|checked in|finalized)$/i.test(
            value,
          )
        ? "success"
        : "info";
  return <span className={`status-badge ${tone}`}>{value}</span>;
}
