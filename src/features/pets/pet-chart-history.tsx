import { useState } from "react";
import type { PetChartRecord, PetChartResource } from "@/contracts/pet-chart";
import {
  CollectionFilters,
  filterChoices,
  matchesDateRange,
  matchesFilter,
  QuickFilter,
  useViewPreference,
  withFilter,
  type FilterValues,
} from "@/components/ui/collection-controls";
import { EmptyState } from "@/components/ui/feedback";
import { StatusBadge } from "@/components/ui/structure";
import {
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import styles from "./pet-chart.module.css";

export const historyLabels: Record<PetChartResource, string> = {
  appointments: "Appointment",
  consultations: "Consultation",
  prescriptions: "Prescription",
  billing: "Invoice",
};

export function historyTitle({ resource, record: { values } }: PetChartRecord) {
  switch (resource) {
    case "appointments":
      return values.service || "Appointment";
    case "consultations":
      return values.reason || "Consultation";
    case "prescriptions":
      return values.prescriptionId || "Prescription";
    case "billing":
      return values.invoice || "Invoice";
  }
}

export function historyDate({ resource, record: { values } }: PetChartRecord) {
  const value = resource === "appointments" ? values.date : values.recordedDate;
  return isAppointmentDate(value) ? value : "";
}

export function historyWhen(entry: PetChartRecord) {
  const date = historyDate(entry);
  const label = date
    ? formatAppointmentDate(date)
    : entry.resource === "appointments"
      ? "Unscheduled"
      : "Date unavailable";
  const time = entry.resource === "appointments" && entry.record.values.time;
  return time ? `${label} · ${formatAppointmentTime(time)}` : label;
}

export function historyOrder(first: PetChartRecord, second: PetChartRecord) {
  return (
    historyDate(second).localeCompare(historyDate(first)) ||
    (second.record.values.time ?? "").localeCompare(
      first.record.values.time ?? "",
    )
  );
}

function visitGroups(records: PetChartRecord[], matches: PetChartRecord[]) {
  const appointments = new Set(
    records
      .filter(({ resource }) => resource === "appointments")
      .map(({ record }) => record.id),
  );
  const consultations = new Map(
    records
      .filter(({ resource }) => resource === "consultations")
      .map(({ record }) => [record.id, record]),
  );
  const groups = new Map<string, PetChartRecord[]>();

  for (const entry of matches) {
    const { resource, record } = entry;
    const consultation = record.values.consultationId
      ? consultations.get(record.values.consultationId)
      : undefined;
    const appointmentId =
      resource === "appointments"
        ? record.id
        : (consultation?.values.appointmentId ?? record.values.appointmentId);
    const key =
      appointmentId && appointments.has(appointmentId)
        ? `appointments/${appointmentId}`
        : consultation
          ? `consultations/${consultation.id}`
          : `${resource}/${record.id}`;
    const visit = groups.get(key) ?? [];
    visit.push(entry);
    groups.set(key, visit);
  }

  return groups;
}

export function PetChartHistory({
  entries,
  location,
  onOpen,
}: {
  entries: PetChartRecord[];
  location?: string;
  onOpen: (entry: PetChartRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<FilterValues>({});
  const [range, setRange] = useState({ from: "", to: "" });
  const [sort, setSort] = useState("newest");
  const [view, setView] = useViewPreference(
    "pet-history",
    ["timeline", "list"] as const,
    "timeline",
  );
  const groups = [
    {
      name: "type",
      label: "Record type",
      options: [...new Set(entries.map(({ resource }) => resource))].map(
        (resource) => ({ value: resource, label: historyLabels[resource] }),
      ),
    },
    {
      name: "status",
      label: "Status",
      options: filterChoices([
        ...entries.map(({ record }) => record.values.status),
        ...(filters.status ?? []),
      ]),
    },
  ];
  const searchText = search.trim().toLocaleLowerCase("en-IN");
  const matches = entries.filter((entry) => {
    const date = historyDate(entry);
    const {
      doctor,
      medication,
      reason,
      service,
      status: state,
      invoice,
      prescriptionId,
    } = entry.record.values;
    return (
      matchesFilter(filters.type, entry.resource) &&
      matchesFilter(filters.status, state) &&
      matchesDateRange(range, date) &&
      (!searchText ||
        [
          doctor,
          medication,
          reason,
          service,
          state,
          invoice,
          prescriptionId,
        ].some((value) =>
          value?.toLocaleLowerCase("en-IN").includes(searchText),
        ))
    );
  });
  if (sort === "oldest") {
    matches.sort(
      (first, second) =>
        Number(!!historyDate(second)) - Number(!!historyDate(first)) ||
        historyOrder(second, first),
    );
  }
  const visits =
    view === "timeline" ? visitGroups(entries, matches) : undefined;
  const filtering = !!(
    search ||
    range.from ||
    range.to ||
    Object.values(filters).some(({ length }) => length)
  );
  function clear() {
    setSearch("");
    setFilters({});
    setRange({ from: "", to: "" });
  }

  return (
    <section aria-labelledby="pet-history">
      <h2 id="pet-history">Clinical history</h2>
      <div className={styles.filters}>
        <label>
          <span>Search history</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label>
          <span>View</span>
          <select
            value={view}
            onChange={(event) =>
              setView(event.target.value === "list" ? "list" : "timeline")
            }
          >
            <option value="timeline">Timeline</option>
            <option value="list">List</option>
          </select>
        </label>
        <label>
          <span>Sort</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
        {groups.map((group) => (
          <label key={group.name}>
            <span>{group.label}</span>
            <QuickFilter
              name={group.label}
              allLabel={
                group.name === "type" ? "All record types" : "All statuses"
              }
              options={group.options}
              selected={filters[group.name]}
              onChange={(values) =>
                setFilters(withFilter(filters, group.name, values))
              }
            />
          </label>
        ))}
        <label>
          <span>From date</span>
          <input
            type="date"
            value={range.from}
            max={range.to || undefined}
            onChange={(event) =>
              setRange({ ...range, from: event.target.value })
            }
          />
        </label>
        <label>
          <span>To date</span>
          <input
            type="date"
            value={range.to}
            min={range.from || undefined}
            onChange={(event) => setRange({ ...range, to: event.target.value })}
          />
        </label>
        <CollectionFilters
          groups={groups}
          values={filters}
          onChange={setFilters}
          range={range}
          onRange={setRange}
          onClear={clear}
        />
      </div>
      <p role="status">
        {matches.length} matching {matches.length === 1 ? "record" : "records"}
      </p>
      {matches.length === 0 ? (
        <EmptyState
          title={
            filtering
              ? "No history matches these filters"
              : "No linked history in this location"
          }
        >
          {filtering && (
            <button type="button" onClick={clear}>
              Reset search and filters
            </button>
          )}
        </EmptyState>
      ) : visits ? (
        <ol className={styles.timeline}>
          {[...visits].map(([key, visit]) => {
            const anchor =
              entries.find(
                ({ resource, record }) => `${resource}/${record.id}` === key,
              ) ?? visit[0];
            if (!anchor) return null;
            return (
              <li key={key}>
                <details open={filtering || undefined} className={styles.visit}>
                  <summary>
                    <strong>
                      {visit.length > 1
                        ? "Visit"
                        : historyLabels[anchor.resource]}{" "}
                      · {historyTitle(anchor)}
                    </strong>
                    <span>
                      {[historyWhen(anchor), location]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </summary>
                  <ul className={styles.recordList}>
                    {visit.map((entry) => (
                      <PetChartRecordRow
                        key={`${entry.resource}/${entry.record.id}`}
                        entry={entry}
                        onOpen={onOpen}
                      />
                    ))}
                  </ul>
                </details>
              </li>
            );
          })}
        </ol>
      ) : (
        <ul className={styles.recordList} aria-label="Clinical history list">
          {matches.map((entry) => (
            <PetChartRecordRow
              key={`${entry.resource}/${entry.record.id}`}
              entry={entry}
              onOpen={onOpen}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export function PetChartRecordRow({
  entry,
  onOpen,
}: {
  entry: PetChartRecord;
  onOpen: (entry: PetChartRecord) => void;
}) {
  const { doctor, status } = entry.record.values;
  const label = historyTitle(entry);
  const category = historyLabels[entry.resource];
  return (
    <li className={styles.record}>
      <div>
        <strong>{label}</strong>
        <p>
          {[category, historyWhen(entry), doctor].filter(Boolean).join(" · ")}
        </p>
      </div>
      {status && <StatusBadge value={status} />}
      <button
        type="button"
        aria-label={`Open ${category.toLocaleLowerCase("en-IN")} ${label}`}
        onClick={() => onOpen(entry)}
      >
        Open record
      </button>
    </li>
  );
}
