"use client";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Plus,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import {
  ErrorState,
  LoadingSkeleton,
  RestrictedState,
} from "@/components/ui/feedback";
import { PageHeader } from "@/components/ui/structure";
import type { RecordValues, ResourceRecord } from "@/contracts/records";
import { useScheduleFilters } from "@/features/pets/pet-chart-navigation-state";
import { RecordForm } from "@/features/records/record-form";
import { useRecordAccess } from "@/features/records/use-records";
import {
  appointmentTimeZone,
  appointmentToday,
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { AppointmentDetails } from "./appointment-details";
import {
  appointmentHour,
  calendarDays,
  formatCalendarPeriod,
  moveCalendar,
  type CalendarView,
} from "./calendar-period";
import { AppointmentCard, CalendarViews } from "./calendar-views";
import { useAppointments } from "@/features/appointments/use-appointments";
import styles from "./calendar.module.css";

const views = [
  ["day", "Day"],
  ["week", "Week"],
  ["month", "Month"],
] as const;
const narrowViewport = "(max-width: 760px)";

function subscribeToViewport(callback: () => void) {
  const viewport = window.matchMedia(narrowViewport);
  viewport.addEventListener("change", callback);
  return () => viewport.removeEventListener("change", callback);
}

function matchesNarrowViewport() {
  return window.matchMedia(narrowViewport).matches;
}

type Editor =
  | { kind: "create"; defaults: RecordValues }
  | { kind: "edit"; record: ResourceRecord };

export function CalendarScreen() {
  const params = useSearchParams();
  const narrow = useSyncExternalStore(
    subscribeToViewport,
    matchesNarrowViewport,
    () => false,
  );
  const today = appointmentToday();
  const requestedDate = params.get("date") ?? undefined;
  const selectedDate = isAppointmentDate(requestedDate) ? requestedDate : today;
  const requestedView = params.get("view");
  const view =
    views.find(([value]) => value === requestedView)?.[0] ??
    (narrow ? "day" : "week");
  const days = calendarDays(selectedDate, view);
  const previous = moveCalendar(selectedDate, view, -1);
  const next = moveCalendar(selectedDate, view, 1);
  const [filters, setFilters] = useScheduleFilters("calendar");
  const { doctor, status } = filters;
  const [editor, setEditor] = useState<Editor>();
  const [details, setDetails] = useState<ResourceRecord>();
  const [notice, setNotice] = useState("");
  const access = useRecordAccess("appointments");
  const appointments = useAppointments();

  if (!access.read) return <RestrictedState />;

  const records = appointments.data ?? [];
  const doctorOptions = [
    ...new Set(
      [doctor, ...records.map((record) => record.values.doctor)].filter(
        Boolean,
      ),
    ),
  ].sort();
  const statusOptions = [
    ...new Set(
      [status, ...records.map((record) => record.values.status)].filter(
        Boolean,
      ),
    ),
  ].sort();
  const appointmentsByDate = new Map<string, ResourceRecord[]>();
  const occupiedHoursByDate = new Map<string, Set<string>>();
  const unscheduled: ResourceRecord[] = [];
  for (const record of records) {
    if (doctor && record.values.doctor !== doctor) continue;
    const date = record.values.date;
    if (isAppointmentDate(date) && record.values.status !== "Cancelled") {
      const hours = occupiedHoursByDate.get(date) ?? new Set<string>();
      hours.add(appointmentHour(record.values.time));
      occupiedHoursByDate.set(date, hours);
    }
    if (status && record.values.status !== status) continue;
    if (!isAppointmentDate(date)) {
      unscheduled.push(record);
      continue;
    }
    const entries = appointmentsByDate.get(date) ?? [];
    entries.push(record);
    appointmentsByDate.set(date, entries);
  }
  for (const entries of appointmentsByDate.values()) {
    entries.sort((left, right) =>
      (left.values.time ?? "").localeCompare(right.values.time ?? ""),
    );
  }
  const visibleCount = days.reduce(
    (count, day) => count + (appointmentsByDate.get(day)?.length ?? 0),
    0,
  );

  function changePeriod(date: string, nextView?: CalendarView) {
    if (!isAppointmentDate(date)) return;
    const url = new URL(window.location.href);
    url.searchParams.set("date", date);
    if (nextView) url.searchParams.set("view", nextView);
    window.history.replaceState(null, "", url);
  }

  function openBooking(date: string, time = "") {
    setNotice("");
    setEditor({ kind: "create", defaults: { date, time, doctor } });
  }

  function appointmentSaved(record: ResourceRecord) {
    setEditor(undefined);
    const { date, time } = record.values;
    if (isAppointmentDate(date)) {
      changePeriod(date);
      setFilters({
        doctor: doctor === record.values.doctor ? doctor : "",
        status: status === record.values.status ? status : "",
      });
      setNotice(
        `Appointment saved for ${formatAppointmentDate(date)}${time ? ` at ${formatAppointmentTime(time)}` : ""}.`,
      );
    } else {
      setNotice("Appointment saved.");
    }
  }

  return (
    <>
      <PageHeader
        title="Appointment calendar"
        action={
          access.create && (
            <button
              type="button"
              className="primary"
              onClick={() => openBooking(selectedDate)}
            >
              <Plus size={16} aria-hidden="true" />
              Book appointment
            </button>
          )
        }
      />
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}

      <section className={styles.calendar} aria-labelledby="calendar-period">
        <div className={styles.controls}>
          <div className={styles.dateControls}>
            <button
              type="button"
              onClick={() => changePeriod(appointmentToday())}
            >
              Today
            </button>
            <div className={styles.navigation}>
              <button
                type="button"
                aria-label="Previous"
                disabled={!isAppointmentDate(previous)}
                onClick={() => changePeriod(previous)}
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next"
                disabled={!isAppointmentDate(next)}
                onClick={() => changePeriod(next)}
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
            <label className={styles.control}>
              <span>Jump to date</span>
              <DatePicker
                value={selectedDate}
                onChange={(event) => changePeriod(event.target.value)}
              />
            </label>
          </div>
          <div className={styles.views} role="group" aria-label="Calendar view">
            {views.map(([value, label]) => (
              <button
                type="button"
                key={value}
                aria-pressed={view === value}
                onClick={() => changePeriod(selectedDate, value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.period}>
          <div>
            <h2 id="calendar-period">
              <CalendarDays size={20} aria-hidden="true" />
              {formatCalendarPeriod(selectedDate, view, days)}
              {view === "day" && selectedDate === today && (
                <span className={styles.todayTag} aria-current="date">
                  Today
                </span>
              )}
            </h2>
            {appointments.isSuccess && (
              <p>
                {visibleCount}{" "}
                {visibleCount === 1 ? "appointment" : "appointments"}
              </p>
            )}
          </div>
          <div className={styles.filters}>
            <label className={styles.control}>
              <span>Veterinarian</span>
              <select
                value={doctor}
                onChange={(event) =>
                  setFilters({ ...filters, doctor: event.target.value })
                }
              >
                <option value="">All veterinarians</option>
                {doctorOptions.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <label className={styles.control}>
              <span>Status</span>
              <select
                value={status}
                onChange={(event) =>
                  setFilters({ ...filters, status: event.target.value })
                }
              >
                <option value="">All statuses</option>
                {statusOptions.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <p className={styles.timezone}>
          <Clock3 size={15} aria-hidden="true" /> {appointmentTimeZone} (IST)
        </p>

        {appointments.isPending ? (
          <div className={styles.feedback}>
            <LoadingSkeleton label="Loading appointments" />
          </div>
        ) : appointments.error ? (
          <div className={styles.feedback}>
            <ErrorState
              error={appointments.error}
              retry={() => void appointments.refetch()}
            />
          </div>
        ) : (
          <CalendarViews
            view={view}
            days={days}
            selectedDate={selectedDate}
            today={today}
            appointmentsByDate={appointmentsByDate}
            occupiedHoursByDate={occupiedHoursByDate}
            onOpen={setDetails}
            onDay={(date) => changePeriod(date, "day")}
            onBook={access.create ? openBooking : undefined}
          />
        )}
      </section>

      {appointments.isSuccess && unscheduled.length > 0 && (
        <section
          className={styles.unscheduled}
          aria-labelledby="unscheduled-appointments"
        >
          <div>
            <h2 id="unscheduled-appointments">Unscheduled appointments</h2>
            {access.update && (
              <p>Assign a date to place an appointment on the calendar.</p>
            )}
          </div>
          <div className={styles.unscheduledList}>
            {unscheduled.map((record) => (
              <AppointmentCard
                record={record}
                key={record.id}
                onOpen={setDetails}
              />
            ))}
          </div>
        </section>
      )}

      {details && (
        <AppointmentDetails
          record={details}
          returnTo={`/calendar?${new URLSearchParams({ date: selectedDate, view })}`}
          onClose={() => setDetails(undefined)}
          onEdit={
            access.update
              ? () => {
                  setNotice("");
                  setEditor({ kind: "edit", record: details });
                  setDetails(undefined);
                }
              : undefined
          }
        />
      )}
      {editor && (
        <RecordForm
          resource="appointments"
          record={editor.kind === "edit" ? editor.record : undefined}
          defaults={editor.kind === "create" ? editor.defaults : undefined}
          onSaved={appointmentSaved}
          onClose={() => setEditor(undefined)}
        />
      )}
    </>
  );
}
