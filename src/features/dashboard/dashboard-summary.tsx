import Link from "next/link";
import { CalendarDays, CalendarMinus, CircleCheck, Timer } from "lucide-react";
import { StatCard } from "@/components/ui/structure";
import type { ResourceRecord } from "@/contracts/records";
import { dashboardSummaryCounts } from "./dashboard-data";
import styles from "./dashboard.module.css";

export function DashboardSummary({
  today,
  records,
  unscheduled,
  isLoading,
}: {
  today: string;
  records: ResourceRecord[];
  unscheduled: number;
  isLoading: boolean;
}) {
  const counts = dashboardSummaryCounts(records, unscheduled);
  const day = `/appointments?date=${today}`;
  const summaries = [
    { title: "Today", count: counts.today, href: day, Icon: CalendarDays },
    {
      title: "Waiting",
      count: counts.waiting,
      href: `${day}&status=Waiting`,
      Icon: Timer,
    },
    {
      title: "Checked in",
      count: counts.checkedIn,
      href: `${day}&status=Checked%20in`,
      Icon: CircleCheck,
    },
    {
      title: "Unscheduled",
      count: counts.unscheduled,
      href: "/appointments?date=unscheduled",
      Icon: CalendarMinus,
    },
  ];

  return (
    <section className={styles.summary} aria-label="Today’s appointment counts">
      {isLoading && (
        <span className="sr-only" role="status">
          Loading appointment counts…
        </span>
      )}
      {summaries.map(({ title, count, href, Icon }) => {
        const card = (
          <StatCard
            label={title}
            value={isLoading ? "" : count}
            icon={<Icon size={19} aria-hidden="true" />}
          />
        );
        return isLoading ? (
          <div
            className={styles.summaryPlaceholder}
            key={title}
            aria-hidden="true"
          >
            {card}
          </div>
        ) : (
          <Link
            className={`stat-link ${styles.summaryLink}`}
            href={href}
            key={title}
          >
            {card}
          </Link>
        );
      })}
    </section>
  );
}
