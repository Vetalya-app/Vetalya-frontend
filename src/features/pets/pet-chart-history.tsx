import { useState } from "react";
import type { PetChartRecord, PetChartResource } from "@/contracts/pet-chart";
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
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const types = [...new Set(entries.map(({ resource }) => resource))];
  const statuses = [
    ...new Set(
      entries.flatMap(({ record }) =>
        record.values.status ? [record.values.status] : [],
      ),
    ),
  ].sort();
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
      (!type || type === entry.resource) &&
      (!status || status === state) &&
      (!from || date >= from) &&
      (!to || (!!date && date <= to)) &&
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
  const groups = visitGroups(entries, matches);
  const filtering = !!(search || type || status || from || to);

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
          <span>Record type</span>
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="">All record types</option>
            {types.map((resource) => (
              <option key={resource} value={resource}>
                {historyLabels[resource]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Status</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            {statuses.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          <span>From date</span>
          <input
            type="date"
            value={from}
            max={to || undefined}
            onChange={(event) => setFrom(event.target.value)}
          />
        </label>
        <label>
          <span>To date</span>
          <input
            type="date"
            value={to}
            min={from || undefined}
            onChange={(event) => setTo(event.target.value)}
          />
        </label>
        {filtering && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setType("");
              setStatus("");
              setFrom("");
              setTo("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {groups.size === 0 ? (
        <EmptyState
          title={
            filtering
              ? "No history matches these filters"
              : "No linked history in this location"
          }
        />
      ) : (
        <ol className={styles.timeline}>
          {[...groups].map(([key, visit]) => {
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
