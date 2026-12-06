"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { DataTable } from "@/components/ui/data-table";
import type {
  ListOptions,
  ResourceId,
  ResourceRecord,
} from "@/contracts/records";
import {
  formatAppointmentDate,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { directoryFields } from "./directory-results";
import { RecordFieldValue } from "./record-field";
import { resources } from "./resource-config";
import styles from "./record-views.module.css";

export const directoryViews = ["table", "cards"] as const;
export const appointmentViews = ["table", "cards", "agenda"] as const;
export type RecordView = (typeof appointmentViews)[number];

export function RecordTable({
  resource,
  records,
  sort,
  onSort,
  onOpen,
  actions,
  returnTo,
  view,
}: {
  resource: ResourceId;
  records: ResourceRecord[];
  sort?: ListOptions["sort"];
  onSort?: (field: string) => void;
  onOpen?: (record: ResourceRecord) => void;
  actions?: (record: ResourceRecord) => ReactNode;
  returnTo: string;
  view: RecordView;
}) {
  const { title } = resources[resource];
  const fields = directoryFields(resource);

  function recordActions(record: ResourceRecord) {
    if (!actions && !onOpen) return null;
    const label = fields[0] && record.values[fields[0].name];
    return (
      <div className="actions">
        {actions?.(record)}
        {onOpen && (
          <button
            type="button"
            className="icon-btn"
            aria-label={`Open record: ${label ?? record.id}`}
            onClick={() => onOpen(record)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    );
  }

  function cards(rows: ResourceRecord[]) {
    const primary = fields.find((field) => field.name === "pet") ?? fields[0];
    return (
      <ul className={styles.cards} aria-label={`${title} cards`}>
        {rows.map((record) => (
          <li key={record.id} className={styles.card}>
            <h3>
              {primary && (
                <RecordFieldValue
                  resource={resource}
                  record={record}
                  field={primary}
                  returnTo={returnTo}
                />
              )}
            </h3>
            <dl>
              {fields
                .filter((field) => field !== primary)
                .map((field) => (
                  <div key={field.name}>
                    <dt>{field.label}</dt>
                    <dd>
                      <RecordFieldValue
                        resource={resource}
                        record={record}
                        field={field}
                        returnTo={returnTo}
                      />
                    </dd>
                  </div>
                ))}
            </dl>
            {recordActions(record)}
          </li>
        ))}
      </ul>
    );
  }

  if (view === "cards") return cards(records);
  if (view === "agenda") {
    const groups = new Map<string, ResourceRecord[]>();
    for (const record of records) {
      const date = isAppointmentDate(record.values.date)
        ? record.values.date
        : "";
      const group = groups.get(date) ?? [];
      group.push(record);
      groups.set(date, group);
    }
    return (
      <div
        className={styles.agenda}
        aria-label="Appointments agenda"
        role="region"
      >
        {[...groups].map(([date, group]) => (
          <section
            key={date}
            aria-label={date ? formatAppointmentDate(date) : "Unscheduled"}
          >
            <h3>{date ? formatAppointmentDate(date) : "Unscheduled"}</h3>
            {cards(group)}
          </section>
        ))}
      </div>
    );
  }

  const columns: ColumnDef<ResourceRecord>[] = fields.map((field) => ({
    id: field.name,
    header: field.label,
    accessorFn: ({ values }) => values[field.name],
    cell: ({ row }) => (
      <RecordFieldValue
        resource={resource}
        record={row.original}
        field={field}
        returnTo={returnTo}
      />
    ),
  }));
  if (onOpen || actions)
    columns.push({
      id: "actions",
      header: "Actions",
      cell: ({ row }) => recordActions(row.original),
    });
  return (
    <DataTable
      label={title}
      rows={records}
      columns={columns}
      sort={sort}
      onSort={onSort}
    />
  );
}
