import type {
  DateRange,
  FilterValues,
} from "@/components/ui/collection-controls";
import {
  filterChoices,
  matchesDateRange,
  matchesFilter,
} from "@/components/ui/collection-controls";
import type {
  ListOptions,
  ResourceId,
  ResourceRecord,
} from "@/contracts/records";
import { resources, type Field } from "./resource-config";

const additionalFilters: Partial<Record<ResourceId, Record<string, string>>> = {
  team: { role: "Role", specialty: "Specialty" },
  pets: { species: "Species" },
  appointments: { doctor: "Veterinarian" },
  consultations: { doctor: "Veterinarian" },
  prescriptions: { doctor: "Veterinarian" },
  scheduling: { doctor: "Veterinarian", day: "Day" },
  "admin/organizations": { plan: "Plan" },
  "admin/veterinarians": { council: "Council" },
};

export const emptyRange: DateRange = { from: "", to: "" };

export function directoryDateField(resource: ResourceId) {
  if (resource === "appointments") return "date";
  if (["consultations", "prescriptions", "billing"].includes(resource))
    return "recordedDate";
}

export function directoryFields(resource: ResourceId): readonly Field[] {
  const fields = resources[resource].fields;
  return directoryDateField(resource) === "recordedDate"
    ? [
        ...fields,
        { name: "recordedDate", label: "Recorded date", type: "date" },
      ]
    : fields;
}

function filterValue({ values }: ResourceRecord, field: string) {
  return field === "species"
    ? values.speciesBreed?.split("/", 1)[0]?.trim()
    : values[field];
}

export function directoryFilterGroups(
  resource: ResourceId,
  records: ResourceRecord[],
  filters: FilterValues,
) {
  const fields = {
    ...additionalFilters[resource],
    ...(resources[resource].fields.some(({ name }) => name === "status")
      ? { status: "Status" }
      : {}),
  };
  return Object.entries(fields).map(([name, label]) => ({
    name,
    label,
    options: filterChoices([
      ...records.map((record) => filterValue(record, name)),
      ...(filters[name] ?? []),
    ]),
  }));
}

export function directoryResults(
  records: ResourceRecord[],
  resource: ResourceId,
  {
    search,
    filters,
    range,
    sort,
    page,
  }: {
    search: string;
    filters: FilterValues;
    range: DateRange;
    sort?: ListOptions["sort"];
    page: number;
  },
) {
  const searchTerm = search.trim().toLocaleLowerCase("en-IN");
  const dateField = directoryDateField(resource);
  const matches = records.filter(
    (record) =>
      Object.entries(filters).every(([field, selected]) =>
        matchesFilter(selected, filterValue(record, field)),
      ) &&
      (!dateField || matchesDateRange(range, record.values[dateField])) &&
      (!searchTerm ||
        Object.values(record.values).some((value) =>
          value.toLocaleLowerCase("en-IN").includes(searchTerm),
        )),
  );
  if (sort) {
    const direction = sort.direction === "asc" ? 1 : -1;
    const numeric = directoryFields(resource).some(
      ({ name, type }) => name === sort.field && type === "amount",
    );
    matches.sort(({ values: first }, { values: second }) => {
      const left = first[sort.field] ?? "";
      const right = second[sort.field] ?? "";
      if (
        numeric &&
        left &&
        right &&
        Number.isFinite(Number(left)) &&
        Number.isFinite(Number(right))
      )
        return direction * (Number(left) - Number(right));
      return direction * left.localeCompare(right, "en-IN", { numeric: true });
    });
  }
  const pageSize = 10;
  const visiblePage = Math.min(
    page,
    Math.max(1, Math.ceil(matches.length / pageSize)),
  );
  return {
    total: matches.length,
    page: visiblePage,
    pageSize,
    items: matches.slice((visiblePage - 1) * pageSize, visiblePage * pageSize),
  };
}
