import Link from "next/link";
import { CalendarDays, Clock3 } from "lucide-react";
import type { ReactNode } from "react";
import {
  CollectionFilters,
  matchesFilter,
  QuickFilter,
  useViewPreference,
  withFilter,
} from "@/components/ui/collection-controls";
import { EmptyState } from "@/components/ui/feedback";
import { StatusBadge } from "@/components/ui/structure";
import type { ResourceRecord } from "@/contracts/records";
import { appointmentFilterGroups } from "@/features/appointments/appointment-filters";
import type { ScheduleControls } from "@/features/pets/pet-chart-navigation-state";
import { PetName } from "@/features/pets/pet-name";
import { canCheckIn } from "@/features/records/record-rules";
import {
  appointmentTimeZone,
  formatAppointmentTime,
} from "@/lib/formatting/appointment-date";
import styles from "./dashboard.module.css";

export function TodaySchedule({
  today,
  records,
  controls,
  onControls,
  onOpen,
  onCheckIn,
  pendingId,
  feedback,
  isReady,
}: {
  today: string;
  records: ResourceRecord[];
  controls: ScheduleControls;
  onControls: (controls: Partial<ScheduleControls>) => void;
  onOpen: (record: ResourceRecord) => void;
  onCheckIn?: (record: ResourceRecord) => void;
  pendingId?: string;
  feedback?: ReactNode;
  isReady: boolean;
}) {
  const [view, setView] = useViewPreference(
    "dashboard-schedule",
    ["list", "cards"] as const,
    "list",
    "cards",
    "(max-width: 620px)",
  );
  const { filters, search, sort } = controls;
  const groups = appointmentFilterGroups(records, filters);
  const searchTerm = search.trim().toLocaleLowerCase("en-IN");
  const visible = records.filter(
    ({ values }) =>
      matchesFilter(filters.doctor, values.doctor) &&
      matchesFilter(filters.status, values.status) &&
      (!searchTerm ||
        [values.pet, values.doctor, values.service].some((value) =>
          value?.toLocaleLowerCase("en-IN").includes(searchTerm),
        )),
  );
  if (sort === "latest") visible.reverse();
  if (sort === "pet")
    visible.sort((left, right) =>
      (left.values.pet ?? "").localeCompare(right.values.pet ?? "", "en-IN"),
    );
  const filtered = !!(
    searchTerm ||
    filters.doctor?.length ||
    filters.status?.length
  );

  return (
    <section
      className={styles.schedule}
      data-view={view}
      aria-labelledby="today-schedule"
    >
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
            <span>Search schedule</span>
            <input
              type="search"
              value={search}
              onChange={(event) => onControls({ search: event.target.value })}
            />
          </label>
          <label>
            <span>View</span>
            <select
              value={view}
              onChange={(event) =>
                setView(event.target.value === "cards" ? "cards" : "list")
              }
            >
              <option value="list">List</option>
              <option value="cards">Cards</option>
            </select>
          </label>
          <label>
            <span>Sort</span>
            <select
              value={sort}
              onChange={(event) => {
                const value = event.target.value;
                onControls({
                  sort: value === "latest" || value === "pet" ? value : "time",
                });
              }}
            >
              <option value="time">Earliest first</option>
              <option value="latest">Latest first</option>
              <option value="pet">Pet name</option>
            </select>
          </label>
          {groups.map((group) => (
            <label key={group.name}>
              <span>{group.label}</span>
              <QuickFilter
                name={group.label}
                allLabel={
                  group.name === "doctor" ? "All veterinarians" : "All statuses"
                }
                options={group.options}
                selected={filters[group.name]}
                onChange={(values) =>
                  onControls({
                    filters: withFilter(filters, group.name, values),
                  })
                }
              />
            </label>
          ))}
          <CollectionFilters
            groups={groups}
            values={filters}
            onChange={(next) => onControls({ filters: next })}
            onClear={() => onControls({ filters: {}, search: "" })}
          />
        </div>
      )}
      {isReady && (
        <p className={styles.resultCount}>
          {visible.length} matching{" "}
          {visible.length === 1 ? "appointment" : "appointments"}
        </p>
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
                return (
                  <li className={styles.appointment} key={record.id}>
                    <span className={styles.time}>
                      {time ? formatAppointmentTime(time) : "Time unspecified"}
                    </span>
                    <div className={styles.petEntry}>
                      <PetName
                        name={pet}
                        petId={record.values.petId}
                        returnTo="/dashboard"
                        appointmentId={record.id}
                        className={styles.pet}
                      />
                      <button
                        type="button"
                        aria-label={`Open appointment: ${pet}`}
                        className={styles.detailsButton}
                        onClick={() => onOpen(record)}
                      >
                        Details
                      </button>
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
