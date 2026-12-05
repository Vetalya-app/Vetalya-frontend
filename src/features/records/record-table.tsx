"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/structure";
import { getPetChartHref } from "@/contracts/pet-chart";
import type {
  ListOptions,
  ResourceId,
  ResourceRecord,
} from "@/contracts/records";
import {
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { formatAuditTime, formatInr } from "@/lib/formatting/india";
import { resources } from "./resource-config";

export function RecordTable({
  resource,
  records,
  sort,
  onSort,
  onOpen,
  actions,
}: {
  resource: ResourceId;
  records: ResourceRecord[];
  sort?: ListOptions["sort"];
  onSort?: (field: string) => void;
  onOpen?: (record: ResourceRecord) => void;
  actions?: (record: ResourceRecord) => ReactNode;
}) {
  const config = resources[resource];
  const columns: ColumnDef<ResourceRecord>[] = config.fields.map((field) => ({
    id: field.name,
    header: field.label,
    accessorFn: ({ values }) => values[field.name],
    cell: ({ row }) => {
      const value = row.original.values[field.name] ?? "";
      if (resource === "pets" && field.name === "pet") {
        const href = getPetChartHref(row.original.id);
        if (href) {
          return (
            <Link className="text-button" href={href}>
              {value || row.original.id}
            </Link>
          );
        }
      }
      if (field.name === "status") return <StatusBadge value={value} />;
      if (resource === "appointments" && field.name === "date")
        return isAppointmentDate(value)
          ? formatAppointmentDate(value)
          : "Date not assigned";
      if (resource === "appointments" && field.name === "time" && value)
        return formatAppointmentTime(value);
      if (
        field.type === "amount" ||
        (resource === "admin/plans" && field.name === "price")
      )
        return formatInr(value);
      if (resource === "admin/audit" && field.name === "time")
        return formatAuditTime(value);
      return value || "—";
    },
  }));
  if (onOpen || actions)
    columns.push({
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const record = row.original;
        const firstField = config.fields[0];
        const label = firstField ? record.values[firstField.name] : undefined;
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
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        );
      },
    });
  return (
    <DataTable
      label={config.title}
      rows={records}
      columns={columns}
      sort={sort}
      onSort={onSort}
    />
  );
}
