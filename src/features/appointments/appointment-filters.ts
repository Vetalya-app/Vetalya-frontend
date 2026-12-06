import {
  filterChoices,
  matchesFilter,
  type FilterValues,
} from "@/components/ui/collection-controls";
import type { ResourceRecord } from "@/contracts/records";

export function appointmentFilterGroups(
  records: ResourceRecord[],
  filters: FilterValues,
) {
  return [
    {
      name: "doctor",
      label: "Veterinarian",
      options: filterChoices([
        ...records.map(({ values }) => values.doctor),
        ...(filters.doctor ?? []),
      ]),
    },
    {
      name: "status",
      label: "Status",
      options: filterChoices([
        ...records.map(({ values }) => values.status),
        ...(filters.status ?? []),
      ]),
    },
  ];
}

export function includeSavedAppointment(
  filters: FilterValues,
  record: ResourceRecord,
) {
  return {
    doctor: matchesFilter(filters.doctor, record.values.doctor)
      ? (filters.doctor ?? [])
      : [],
    status: matchesFilter(filters.status, record.values.status)
      ? (filters.status ?? [])
      : [],
  };
}
