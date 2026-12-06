import Link from "next/link";
import { CalendarDays, Clock3, Plus, Search } from "lucide-react";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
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
  isAppointmentTime,
} from "@/lib/formatting/appointment-date";
import styles from "./today-schedule.module.css";

const skeletonFields = ["search", "view", "sort", "doctor", "status"] as const;

function ScheduleSkeleton() {
  return (
    <>
      <p className="sr-only" role="status">
        Loading today’s appointments…
      </p>
      <div aria-hidden="true">
        <div className={styles.filters}>
          {skeletonFields.map((field) => (
            <div className={styles.fieldSkeleton} key={field}>
              <span className={styles.skeletonLabel} />
              <span className={styles.controlSkeleton} />
            </div>
          ))}
          <div
            className={`${styles.controlSkeleton} ${styles.filterButtonSkeleton}`}
          />
        </div>
        <div className={styles.skeletonResult}>
          <span className={styles.skeletonLabel} />
          <span className={styles.skeletonLabel} />
        </div>
        <div className={styles.columnLabels}>
          {skeletonFields.map((field) => (
            <span className={styles.skeletonLabel} key={field} />
          ))}
        </div>
        <div className={styles.appointments}>
          <div className={styles.appointment}>
            <span className={styles.time}>
              <span className={styles.skeletonLabel} />
            </span>
            <span className={styles.petEntry}>
              <span className={styles.skeletonLabel} />
            </span>
            <span className={styles.doctor}>
              <span className={styles.skeletonLabel} />
            </span>
            <span className={styles.status}>
              <span className={styles.skeletonLabel} />
            </span>
            <span className={styles.rowActions}>
              <span className={styles.controlSkeleton} />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export function TodaySchedule({
  today,
  now,
  nextId,
  records,
  controls,
  onControls,
  onOpen,
  onCheckIn,
  onBook,
  pendingId,
  feedback,
  isLoading,
  isReady,
}: {
  today: string;
  now: string;
  nextId?: string;
  records: ResourceRecord[];
  controls: ScheduleControls;
  onControls: (controls: Partial<ScheduleControls>) => void;
  onOpen: (record: ResourceRecord) => void;
  onCheckIn?: (record: ResourceRecord) => void;
  onBook?: () => void;
  pendingId?: string;
  feedback?: ReactNode;
  isLoading?: boolean;
  isReady: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const checkInTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const trigger = checkInTrigger.current;
    if (pendingId || !trigger) return;
    checkInTrigger.current = null;
    if (document.activeElement !== document.body) return;
    if (trigger.isConnected && !trigger.disabled) trigger.focus();
    else heading.current?.focus();
  }, [pendingId]);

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
  const hasSelections = !!(filters.doctor?.length || filters.status?.length);
  const filtered = Boolean(searchTerm) || hasSelections;
  const showTimeline = view === "list" && sort === "time";
  const firstUpcomingIndex = showTimeline
    ? visible.findIndex(
        ({ values }) => isAppointmentTime(values.time) && values.time >= now,
      )
    : -1;
  const showNowInList = showTimeline && visible.length > 0;
  const nowLabel = (
    <span className={styles.nowLabel}>
      Now <span aria-hidden="true">·</span>{" "}
      <time dateTime={now}>{formatAppointmentTime(now)}</time> IST
    </span>
  );
  const calendarHref = `/calendar?date=${today}&view=day`;

  function clearFilters() {
    onControls({ filters: {}, search: "" });
  }

  return (
    <section
      className={`panel ${styles.schedule}`}
      data-view={view}
      aria-labelledby="today-schedule"
    >
      <div className={styles.scheduleHeader}>
        <div>
          <h2 id="today-schedule" ref={heading} tabIndex={-1}>
            Today’s schedule
          </h2>
          <p className={styles.zone}>
            <Clock3 size={14} aria-hidden="true" />
            {appointmentTimeZone} (IST)
          </p>
        </div>
        <Link className={`button ${styles.calendarLink}`} href={calendarHref}>
          <CalendarDays size={16} aria-hidden="true" />
          Calendar
        </Link>
      </div>
      {isLoading && <ScheduleSkeleton />}
      {isReady && (
        <div className={styles.filters}>
          <label className={styles.search}>
            <span>Search schedule</span>
            <span className={styles.searchField}>
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => onControls({ search: event.target.value })}
              />
            </span>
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
            onClear={clearFilters}
          />
        </div>
      )}
      {isReady && (
        <div className={styles.resultRow}>
          <p role="status">
            {visible.length} matching{" "}
            {visible.length === 1 ? "appointment" : "appointments"}
          </p>
          {!showNowInList && nowLabel}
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
              role="list"
            >
              {visible.map((record, index) => {
                const {
                  pet = "Appointment",
                  time,
                  doctor,
                  status,
                } = record.values;
                const isNext = nextId === record.id;
                return (
                  <Fragment key={record.id}>
                    {index === firstUpcomingIndex && (
                      <li className={styles.nowMarker} role="presentation">
                        {nowLabel}
                      </li>
                    )}
                    <li
                      className={styles.appointment}
                      data-next={isNext || undefined}
                    >
                      <div className={styles.time}>
                        {isAppointmentTime(time) ? (
                          <time dateTime={time}>
                            {formatAppointmentTime(time)}
                          </time>
                        ) : (
                          time || "Time unspecified"
                        )}
                        {isNext && (
                          <span className={styles.nextLabel}>Next</span>
                        )}
                      </div>
                      <div className={styles.petEntry}>
                        <PetName
                          name={pet}
                          petId={record.values.petId}
                          returnTo="/dashboard"
                          appointmentId={record.id}
                          className={styles.pet}
                        />
                      </div>
                      <span className={styles.doctor}>
                        {doctor || "Veterinarian unassigned"}
                      </span>
                      <div className={styles.status}>
                        <StatusBadge value={status || "Status unspecified"} />
                      </div>
                      <div className={styles.rowActions}>
                        <button
                          type="button"
                          aria-label={`Open appointment: ${pet}`}
                          className="text-button"
                          onClick={() => onOpen(record)}
                        >
                          Details
                        </button>
                        {onCheckIn && canCheckIn(status) && (
                          <button
                            type="button"
                            className={styles.checkIn}
                            aria-label={`Check in ${pet}`}
                            disabled={pendingId !== undefined}
                            onClick={(event) => {
                              if (
                                document.activeElement === event.currentTarget
                              ) {
                                checkInTrigger.current = event.currentTarget;
                              }
                              onCheckIn(record);
                            }}
                          >
                            {pendingId === record.id
                              ? "Checking in…"
                              : "Check in"}
                          </button>
                        )}
                      </div>
                    </li>
                  </Fragment>
                );
              })}
              {showNowInList && firstUpcomingIndex === -1 && (
                <li className={styles.nowMarker} role="presentation">
                  {nowLabel}
                </li>
              )}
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
                : "Use the calendar to review another day."}
            </EmptyState>
            {filtered ? (
              !hasSelections && (
                <button type="button" onClick={clearFilters}>
                  Clear filters
                </button>
              )
            ) : onBook ? (
              <button
                type="button"
                aria-label="Book appointment for today"
                onClick={onBook}
              >
                <Plus size={16} aria-hidden="true" />
                Book appointment
              </button>
            ) : (
              <Link className="button" href={calendarHref}>
                Browse calendar
              </Link>
            )}
          </div>
        ))}
    </section>
  );
}
