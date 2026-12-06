import type { ResourceRecord } from "@/contracts/records";
import { resources } from "@/features/records/resource-config";
import {
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
  isAppointmentTime,
} from "@/lib/formatting/appointment-date";

export type AppointmentListPreset = {
  date: string;
  status?: string;
  from?: string;
};

export function parseAppointmentListPreset(
  searchParams: URLSearchParams,
): AppointmentListPreset | undefined {
  const date = searchParams.get("date") ?? undefined;
  if (date !== "unscheduled" && !isAppointmentDate(date)) return;

  const status = searchParams.get("status") ?? undefined;
  const from = searchParams.get("from") ?? undefined;
  const statusOptions = resources.appointments.fields.find(
    (field) => field.name === "status",
  )?.options;
  return {
    date,
    status: status && statusOptions?.includes(status) ? status : undefined,
    from: date !== "unscheduled" && isAppointmentTime(from) ? from : undefined,
  };
}

export function describeAppointmentListPreset({
  date,
  from,
}: AppointmentListPreset) {
  if (date === "unscheduled") return "Unscheduled appointments";
  const day = formatAppointmentDate(date);
  return from ? `${day} · From ${formatAppointmentTime(from)}` : day;
}

export function scopeAppointmentRecords(
  records: ResourceRecord[],
  preset: AppointmentListPreset,
) {
  return records.filter(({ values }) => {
    if (preset.date === "unscheduled") return !isAppointmentDate(values.date);
    return (
      values.date === preset.date &&
      (!preset.from ||
        (isAppointmentTime(values.time) && values.time >= preset.from))
    );
  });
}
