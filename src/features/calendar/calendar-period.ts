import {
  appointmentDateValue,
  formatAppointmentDate,
  isAppointmentDate,
  shiftAppointmentDate,
} from "@/lib/formatting/appointment-date";

export type CalendarView = "day" | "week" | "month";

const weekday = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  timeZone: "UTC",
});
const weekDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const monthLabel = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function monday(date: string) {
  const day = appointmentDateValue(date).getUTCDay();
  return shiftAppointmentDate(date, -((day + 6) % 7));
}

export function moveCalendar(
  date: string,
  view: CalendarView,
  direction: -1 | 1,
) {
  if (view !== "month")
    return shiftAppointmentDate(
      date,
      view === "week" ? direction * 7 : direction,
    );

  const value = appointmentDateValue(date);
  const day = value.getUTCDate();
  value.setUTCDate(1);
  value.setUTCMonth(value.getUTCMonth() + direction);
  const end = new Date(value);
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  value.setUTCDate(Math.min(day, end.getUTCDate()));
  return value.toISOString().split("T")[0] ?? date;
}

export function calendarDays(date: string, view: CalendarView) {
  if (view === "day") return [date];
  if (view === "week")
    return Array.from({ length: 7 }, (_, index) =>
      shiftAppointmentDate(monday(date), index),
    ).filter(isAppointmentDate);

  const first = `${date.slice(0, 7)}-01`;
  const firstVisible = monday(first);
  const nextMonth = moveCalendar(first, "month", 1);
  const end = shiftAppointmentDate(
    monday(shiftAppointmentDate(nextMonth, -1)),
    6,
  );
  const count =
    Math.round(
      (appointmentDateValue(end).getTime() -
        appointmentDateValue(firstVisible).getTime()) /
        86_400_000,
    ) + 1;
  return Array.from({ length: count }, (_, index) =>
    shiftAppointmentDate(firstVisible, index),
  ).filter(isAppointmentDate);
}

export function formatCalendarPeriod(
  date: string,
  view: CalendarView,
  days: string[],
) {
  if (view === "day") return formatAppointmentDate(date);
  if (view === "month") return monthLabel.format(appointmentDateValue(date));

  const first = days[0] ?? date;
  const last = days.at(-1) ?? date;
  const startLabel =
    first.slice(0, 4) === last.slice(0, 4)
      ? weekDate.format(appointmentDateValue(first))
      : formatAppointmentDate(first);
  return `${startLabel} – ${formatAppointmentDate(last)}`;
}

export function formatCalendarWeekday(date: string) {
  return weekday.format(appointmentDateValue(date));
}

export function appointmentHour(time = "") {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? `${time.slice(0, 2)}:00` : "";
}
