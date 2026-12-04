import { displayTimeZone } from "./india";

export const appointmentTimeZone = displayTimeZone;

const indiaDateParts = new Intl.DateTimeFormat("en-IN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: appointmentTimeZone,
});
const indiaClock = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: appointmentTimeZone,
});

const dateLabel = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const timeLabel = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

export function appointmentToday(now = new Date()) {
  const parts = indiaDateParts.formatToParts(now);
  const part = (type: "year" | "month" | "day") =>
    parts.find((entry) => entry.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function appointmentClockTime(now = new Date()) {
  return indiaClock.format(now);
}

export function appointmentDateValue(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

export function isAppointmentDate(date?: string): date is string {
  if (!date || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const value = appointmentDateValue(date);
  return (
    Number.isFinite(value.getTime()) &&
    value.toISOString().slice(0, 10) === date
  );
}

export function shiftAppointmentDate(date: string, days: number) {
  const value = appointmentDateValue(date);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().split("T")[0] ?? date;
}

export function formatAppointmentDate(date: string) {
  return isAppointmentDate(date)
    ? dateLabel.format(appointmentDateValue(date))
    : date;
}

export function isAppointmentTime(time?: string): time is string {
  return !!time && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

export function formatAppointmentTime(time: string) {
  if (!isAppointmentTime(time)) return time;
  return timeLabel.format(new Date(`2000-01-01T${time}:00Z`));
}

export const suggestedAppointmentTimes = Array.from(
  { length: 36 },
  (_, index) =>
    `${String(9 + Math.floor(index / 4)).padStart(2, "0")}:${String((index % 4) * 15).padStart(2, "0")}`,
);
