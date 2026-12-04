import type {
  ListOptions,
  RecordPage,
  ResourceRecord,
} from "@/contracts/records";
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

export function appointmentPresetPage(
  records: ResourceRecord[],
  preset: AppointmentListPreset,
  options: ListOptions,
): RecordPage {
  const scoped = records.filter(({ values }) => {
    if (preset.date === "unscheduled") return !isAppointmentDate(values.date);
    return (
      values.date === preset.date &&
      (!preset.from ||
        (isAppointmentTime(values.time) && values.time >= preset.from))
    );
  });
  const statuses = [
    ...new Set(
      scoped.flatMap(({ values }) => (values.status ? [values.status] : [])),
    ),
  ];
  const search = options.search?.trim().toLowerCase();
  const filtered = scoped.filter(
    ({ values }) =>
      (!options.status || values.status === options.status) &&
      (!search ||
        Object.values(values).some((value) =>
          value.toLowerCase().includes(search),
        )),
  );
  const sort = options.sort;
  if (sort) {
    filtered.sort(
      (left, right) =>
        (left.values[sort.field] ?? "").localeCompare(
          right.values[sort.field] ?? "",
          "en-IN",
          { numeric: true },
        ) * (sort.direction === "asc" ? 1 : -1),
    );
  }

  const pageSize = options.pageSize ?? 10;
  const page = Math.min(
    options.page ?? 1,
    Math.max(1, Math.ceil(filtered.length / pageSize)),
  );
  return {
    items: filtered.slice((page - 1) * pageSize, page * pageSize),
    total: filtered.length,
    page,
    pageSize,
    statuses,
  };
}
