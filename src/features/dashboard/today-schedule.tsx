import Link from "next/link";
import { CalendarDays, ChevronRight, Clock3 } from "lucide-react";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/ui/feedback";
import { StatusBadge } from "@/components/ui/structure";
import type { ResourceRecord } from "@/contracts/records";
import type { ScheduleFilters } from "@/features/pets/pet-chart-navigation-state";
import { canCheckIn } from "@/features/records/record-rules";
import {
  appointmentTimeZone,
  formatAppointmentTime,
} from "@/lib/formatting/appointment-date";
import styles from "./dashboard.module.css";

export function TodaySchedule({
  today,
  records,
  filters,
  onFilters,
  onOpen,
  petHref,
  onCheckIn,
  pendingId,
  feedback,
  isReady,
}: {
  today: string;
  records: ResourceRecord[];
  filters: ScheduleFilters;
  onFilters: (filters: ScheduleFilters) => void;
  onOpen: (record: ResourceRecord) => void;
  petHref?: (record: ResourceRecord) => string | undefined;
  onCheckIn?: (record: ResourceRecord) => void;
  pendingId?: string;
  feedback?: ReactNode;
  isReady: boolean;
}) {
  const doctors = choices(
    records.map((record) => record.values.doctor),
    filters.doctor,
  );
  const statuses = choices(
    records.map((record) => record.values.status),
    filters.status,
  );
  const visible = records.filter(
    ({ values }) =>
      (!filters.doctor || values.doctor === filters.doctor) &&
      (!filters.status || values.status === filters.status),
  );
  const filtered = !!(filters.doctor || filters.status);

  return (
    <section className={styles.schedule} aria-labelledby="today-schedule">
      <div className={styles.scheduleHeader}>
        <div>
          <h2 id="today-schedule">Today’s schedule</h2>
          <p className={styles.zone}>
            <Clock3 size={14} aria-hidden="true" />
            {appointmentTimeZone} (IST)
          </p>
        </div>
        <Link
          className={styles.secondaryLink}
          href={`/calendar?date=${today}&view=day`}
        >
          <CalendarDays size={16} aria-hidden="true" />
          Calendar
        </Link>
      </div>
      {isReady && (
        <div className={styles.filters}>
          <label>
            <span>Veterinarian</span>
            <select
              value={filters.doctor}
              onChange={(event) =>
                onFilters({ ...filters, doctor: event.target.value })
              }
            >
              <option value="">All veterinarians</option>
              {doctors.map((doctor) => (
                <option key={doctor}>{doctor}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Status</span>
            <select
              value={filters.status}
              onChange={(event) =>
                onFilters({ ...filters, status: event.target.value })
              }
            >
              <option value="">All statuses</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
          {filtered && (
            <button
              type="button"
              className={styles.clearFilters}
              onClick={() => onFilters({ doctor: "", status: "" })}
            >
              Clear filters
            </button>
          )}
        </div>
      )}
      {feedback && <div className={styles.scheduleFeedback}>{feedback}</div>}
      {isReady &&
        (visible.length > 0 ? (
          <>
            <div className={styles.columnLabels} aria-hidden="true">
              <span>Time</span>
              <span>Pet</span>
              <span>Veterinarian</span>
              <span>Status</span>
            </div>
            <ul
              className={styles.appointments}
              aria-label="Today’s appointments"
            >
              {visible.map((record) => {
                const {
                  pet = "Appointment",
                  time,
                  doctor,
                  status,
                } = record.values;
                const href = petHref?.(record);
                return (
                  <li className={styles.appointment} key={record.id}>
                    <span className={styles.time}>
                      {time ? formatAppointmentTime(time) : "Time unspecified"}
                    </span>
                    <div className={styles.petEntry}>
                      <button
                        type="button"
                        aria-label={`Open appointment: ${pet}`}
                        className={styles.pet}
                        onClick={() => onOpen(record)}
                      >
                        <span>{pet}</span>
                        <ChevronRight size={15} aria-hidden="true" />
                      </button>
                      {href && (
                        <Link
                          className={styles.petChartLink}
                          href={href}
                          aria-label={`Open Pet: ${pet}`}
                        >
                          Open Pet
                        </Link>
                      )}
                    </div>
                    <span className={styles.doctor}>
                      {doctor || "Veterinarian unassigned"}
                    </span>
                    <div className={styles.status}>
                      {status && <StatusBadge value={status} />}
                    </div>
                    {onCheckIn && canCheckIn(status) && (
                      <button
                        type="button"
                        className={styles.checkIn}
                        aria-label={`Check in ${pet}`}
                        disabled={pendingId !== undefined}
                        onClick={() => onCheckIn(record)}
                      >
                        {pendingId === record.id ? "Checking in…" : "Check in"}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <div className={styles.scheduleFeedback}>
            <EmptyState
              title={
                filtered
                  ? "No appointments match these filters"
                  : "No appointments scheduled for today"
              }
            >
              {filtered
                ? "Clear or change the filters to see more appointments."
                : undefined}
            </EmptyState>
          </div>
        ))}
    </section>
  );
}

function choices(values: (string | undefined)[], current: string) {
  return [
    ...new Set(
      [...values, current].filter((value): value is string => !!value),
    ),
  ].sort((first, second) => first.localeCompare(second, "en-IN"));
}
