import { Fragment } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { StatusBadge } from "@/components/ui/structure";
import { PetName } from "@/features/pets/pet-name";
import type { ResourceRecord } from "@/contracts/records";
import {
  formatAppointmentDate,
  formatAppointmentTime,
  suggestedAppointmentTimes,
} from "@/lib/formatting/appointment-date";
import {
  appointmentHour,
  formatCalendarWeekday,
  type CalendarView,
} from "./calendar-period";
import styles from "./calendar.module.css";

type CalendarViewsProps = {
  view: CalendarView;
  days: string[];
  selectedDate: string;
  today: string;
  appointmentsByDate: Map<string, ResourceRecord[]>;
  occupiedHoursByDate: Map<string, Set<string>>;
  returnTo: string;
  onOpen: (record: ResourceRecord) => void;
  onDay: (date: string) => void;
  onBook?: (date: string, time: string) => void;
};

const standardHours = suggestedAppointmentTimes.filter((time) =>
  time.endsWith(":00"),
);

function recordHour(record: ResourceRecord) {
  return appointmentHour(record.values.time);
}

function visibleHours(records: ResourceRecord[]) {
  const hours = [
    ...new Set([...standardHours, ...records.map(recordHour)]),
  ].sort();
  return hours.filter(Boolean).concat(hours.includes("") ? [""] : []);
}

export function AppointmentCard({
  record,
  onOpen,
  returnTo,
}: {
  record: ResourceRecord;
  onOpen: (record: ResourceRecord) => void;
  returnTo: string;
}) {
  const { pet = "Appointment", time = "", status = "" } = record.values;
  return (
    <div className={styles.appointment} data-status={status}>
      <PetName
        name={pet}
        petId={record.values.petId}
        returnTo={returnTo}
        appointmentId={record.id}
        className={styles.pet}
      />
      <button
        type="button"
        className={styles.appointmentDetails}
        aria-label={`Appointment details for ${pet}`}
        onClick={() => onOpen(record)}
      >
        <span className={styles.cardTime}>
          {time ? formatAppointmentTime(time) : "Time unspecified"}
        </span>
        {status && <StatusBadge value={status} />}
        <span className={styles.cardTime}>Details</span>
        <ChevronRight size={13} aria-hidden="true" />
      </button>
    </div>
  );
}

function SlotButton({
  day,
  time,
  onBook,
  compact = false,
}: {
  day: string;
  time: string;
  onBook: (date: string, time: string) => void;
  compact?: boolean;
}) {
  const label = `Book ${formatAppointmentTime(time)} on ${formatAppointmentDate(day)}`;
  return (
    <button
      type="button"
      className={styles.openSlot}
      aria-label={label}
      title={compact ? label : undefined}
      onClick={() => onBook(day, time)}
    >
      <Plus size={15} aria-hidden="true" />
      {!compact && "Book this time"}
    </button>
  );
}

function TimeCell({
  day,
  time,
  records,
  occupied,
  returnTo,
  onOpen,
  onBook,
  compact = false,
}: {
  day: string;
  time: string;
  records: ResourceRecord[];
  occupied: boolean;
  returnTo: string;
  onOpen: CalendarViewsProps["onOpen"];
  onBook?: CalendarViewsProps["onBook"];
  compact?: boolean;
}) {
  return (
    <div className={styles.timeCell}>
      {records.map((record) => (
        <AppointmentCard
          key={record.id}
          record={record}
          returnTo={returnTo}
          onOpen={onOpen}
        />
      ))}
      {!occupied && onBook && time && (
        <SlotButton day={day} time={time} onBook={onBook} compact={compact} />
      )}
    </div>
  );
}

function WeekView({
  days,
  selectedDate,
  today,
  appointmentsByDate,
  occupiedHoursByDate,
  returnTo,
  onOpen,
  onBook,
  onDay,
}: CalendarViewsProps) {
  const hours = visibleHours(
    days.flatMap((day) => appointmentsByDate.get(day) ?? []),
  );

  return (
    <div
      className={styles.scrollGrid}
      role="region"
      aria-label="Weekly appointment calendar"
      tabIndex={0}
    >
      <div className={styles.weekGrid}>
        <div className={styles.columnHeader}>Time</div>
        {days.map((day) => (
          <div
            className={styles.columnHeader}
            key={day}
            data-current={day === today}
          >
            <button
              type="button"
              className={styles.dayHeading}
              aria-label={`Show ${formatAppointmentDate(day)} in Day view`}
              aria-current={day === today ? "date" : undefined}
              data-selected={day === selectedDate}
              onClick={() => onDay(day)}
            >
              <span>{formatCalendarWeekday(day)}</span>
              <strong>{Number(day.slice(-2))}</strong>
            </button>
          </div>
        ))}
        {hours.map((hour) => (
          <Fragment key={hour}>
            <div className={styles.hourLabel}>
              {hour ? formatAppointmentTime(hour) : "Other"}
            </div>
            {days.map((day) => (
              <TimeCell
                key={day}
                day={day}
                time={hour}
                records={(appointmentsByDate.get(day) ?? []).filter(
                  (entry) => recordHour(entry) === hour,
                )}
                occupied={occupiedHoursByDate.get(day)?.has(hour) ?? false}
                onOpen={onOpen}
                returnTo={returnTo}
                onBook={onBook}
                compact
              />
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function DayView({
  selectedDate,
  appointmentsByDate,
  occupiedHoursByDate,
  returnTo,
  onOpen,
  onBook,
}: CalendarViewsProps) {
  const appointments = appointmentsByDate.get(selectedDate) ?? [];
  return (
    <div
      className={styles.dayAgenda}
      aria-label="Daily appointment agenda"
      role="region"
    >
      {visibleHours(appointments).map((hour) => (
        <div key={hour} className={styles.agendaRow}>
          <div className={styles.hourLabel}>
            {hour ? formatAppointmentTime(hour) : "Other"}
          </div>
          <TimeCell
            day={selectedDate}
            time={hour}
            records={appointments.filter((entry) => recordHour(entry) === hour)}
            occupied={occupiedHoursByDate.get(selectedDate)?.has(hour) ?? false}
            onOpen={onOpen}
            returnTo={returnTo}
            onBook={onBook}
          />
        </div>
      ))}
    </div>
  );
}

function MonthView({
  days,
  today,
  selectedDate,
  appointmentsByDate,
  returnTo,
  onOpen,
  onDay,
}: CalendarViewsProps) {
  return (
    <div
      className={styles.scrollGrid}
      role="region"
      aria-label="Monthly appointment calendar"
      tabIndex={0}
    >
      <div className={styles.monthGrid}>
        {days.slice(0, 7).map((day) => (
          <span key={day} className={styles.columnHeader}>
            {formatCalendarWeekday(day)}
          </span>
        ))}
        {days.map((day) => {
          const appointments = appointmentsByDate.get(day) ?? [];
          const more = appointments.length - 2;
          return (
            <div
              className={styles.monthCell}
              key={day}
              data-outside={day.slice(0, 7) !== selectedDate.slice(0, 7)}
              data-current={day === today}
            >
              <button
                type="button"
                className={styles.monthDay}
                aria-label={`Show ${formatAppointmentDate(day)} in Day view`}
                aria-current={day === today ? "date" : undefined}
                data-selected={day === selectedDate}
                onClick={() => onDay(day)}
              >
                {Number(day.slice(-2))}
              </button>
              {appointments.slice(0, 2).map((record) => (
                <AppointmentCard
                  key={record.id}
                  record={record}
                  onOpen={onOpen}
                  returnTo={returnTo}
                />
              ))}
              {more > 0 && (
                <button
                  type="button"
                  className={styles.more}
                  onClick={() => onDay(day)}
                  aria-label={`Show ${more} more appointments on ${formatAppointmentDate(day)}`}
                >
                  +{more} more
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CalendarViews(props: CalendarViewsProps) {
  if (props.view === "day") return <DayView {...props} />;
  if (props.view === "month") return <MonthView {...props} />;
  return <WeekView {...props} />;
}
