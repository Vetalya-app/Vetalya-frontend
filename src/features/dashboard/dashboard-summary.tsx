import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  CalendarDays,
  CircleCheck,
  Clock3,
  Timer,
} from "lucide-react";
import type { ResourceRecord } from "@/contracts/records";
import { isAppointmentTime } from "@/lib/formatting/appointment-date";
import styles from "./dashboard.module.css";

export function DashboardSummary({
  today,
  now,
  records,
  unscheduled,
}: {
  today: string;
  now: string;
  records: ResourceRecord[];
  unscheduled: number;
}) {
  const summaries = [
    {
      title: "Today’s bookings",
      count: records.length,
      params: { date: today },
      icon: CalendarDays,
    },
    {
      title: "Checked in",
      count: records.filter(({ values }) => values.status === "Checked in")
        .length,
      params: { date: today, status: "Checked in" },
      icon: CircleCheck,
    },
    {
      title: "Waiting",
      count: records.filter(({ values }) => values.status === "Waiting").length,
      params: { date: today, status: "Waiting" },
      icon: Timer,
    },
    {
      title: "Upcoming",
      count: records.filter(
        ({ values }) =>
          values.status === "Confirmed" &&
          isAppointmentTime(values.time) &&
          values.time >= now,
      ).length,
      params: { date: today, status: "Confirmed", from: now },
      icon: Clock3,
    },
  ];

  return (
    <section className={styles.summary} aria-label="Today’s appointment counts">
      <div className={styles.summaryGrid}>
        {summaries.map(({ title, count, icon: Icon, params }) => (
          <Link
            key={title}
            className={styles.summaryItem}
            href={`/appointments?${new URLSearchParams(Object.entries(params))}`}
          >
            <div className={styles.summaryIcons} aria-hidden="true">
              <span>
                <Icon size={17} />
              </span>
              <ArrowUpRight size={15} />
            </div>
            <strong>{count}</strong>
            <span>{title}</span>
          </Link>
        ))}
      </div>
      <Link
        className={styles.unscheduled}
        href="/appointments?date=unscheduled"
      >
        <CalendarCheck aria-hidden="true" size={15} />
        Unscheduled <span>({unscheduled})</span>
        <ArrowUpRight aria-hidden="true" size={14} />
      </Link>
    </section>
  );
}
