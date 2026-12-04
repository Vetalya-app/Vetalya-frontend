"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useState, type ReactNode } from "react";
import { SearchInput, FilterBar, Pagination } from "@/components/ui/data-table";
import { ConfirmationDialog, DetailDrawer } from "@/components/ui/dialog";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  RestrictedState,
} from "@/components/ui/feedback";
import { PageHeader, Panel, StatusBadge } from "@/components/ui/structure";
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
import {
  appointmentPresetPage,
  describeAppointmentListPreset,
  type AppointmentListPreset,
} from "@/features/appointments/appointment-list-preset";
import { appointmentStatusWrite } from "@/features/appointments/appointment-status";
import { useAppointments } from "@/features/appointments/use-appointments";
import { RecordForm } from "./record-form";
import { canCancelAppointment, canCheckIn, isLocked } from "./record-rules";
import { RecordTable } from "./record-table";
import { resources } from "./resource-config";
import { useWorkspace } from "@/providers/workspace-provider";
import { useRecordAccess, useRecords, useWriteRecord } from "./use-records";

type Editor = { kind: "create" } | { kind: "open"; record: ResourceRecord };

export function RecordsScreen({
  resource,
  title,
  description,
  children,
  appointmentPreset,
}: {
  resource: ResourceId;
  title?: string;
  description?: string;
  children?: ReactNode;
  appointmentPreset?: AppointmentListPreset;
}) {
  const config = resources[resource];
  const { isMock } = useWorkspace();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(appointmentPreset?.status ?? "");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<ListOptions["sort"]>(
    appointmentPreset ? { field: "time", direction: "asc" } : undefined,
  );
  const [editor, setEditor] = useState<Editor>();
  const [notice, setNotice] = useState("");
  const [cancelling, setCancelling] = useState<ResourceRecord>();
  const access = useRecordAccess(resource);
  const options: ListOptions = {
    search: useDeferredValue(search),
    status,
    page,
    sort,
    pageSize: 10,
  };
  const directory = useRecords(resource, options, !appointmentPreset);
  const scopedAppointments = useAppointments(!!appointmentPreset);
  const result = appointmentPreset ? scopedAppointments : directory;
  const data = appointmentPreset
    ? appointmentPresetPage(
        scopedAppointments.data ?? [],
        appointmentPreset,
        options,
      )
    : directory.data;
  const transition = useWriteRecord(resource);

  if (!access.read) return <RestrictedState />;
  const editing = editor?.kind === "open" ? editor.record : undefined;
  const canEdit =
    editing && access.update && !isLocked(resource, editing.values);
  const canOpen = resource !== "admin/audit";
  const heading = title ?? config.title;

  function changeAppointmentStatus(
    record: ResourceRecord,
    next: "Checked in" | "Cancelled",
  ) {
    setNotice("");
    transition.mutate(appointmentStatusWrite(record, next), {
      onSuccess: () => {
        setCancelling(undefined);
        setNotice(
          next === "Cancelled"
            ? "Appointment cancelled."
            : "Patient checked in.",
        );
      },
      onError: () => setCancelling(undefined),
    });
  }

  return (
    <>
      <PageHeader
        title={heading}
        description={description ?? config.description}
        action={
          access.create && (
            <button
              type="button"
              className="primary"
              onClick={() => setEditor({ kind: "create" })}
            >
              <Plus size={17} aria-hidden="true" />
              Add record
            </button>
          )
        }
      />
      {children}
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      {transition.error && <ErrorState error={transition.error} />}
      <Panel
        title={
          resource === "verification" ? "Submissions" : `${heading} records`
        }
        action={
          appointmentPreset && (
            <Link href="/appointments">Show all appointments</Link>
          )
        }
      >
        {appointmentPreset && (
          <p className="helper">
            {describeAppointmentListPreset(appointmentPreset)}
          </p>
        )}
        <FilterBar>
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
          {config.fields.some(({ name }) => name === "status") && (
            <select
              aria-label="Filter status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All statuses</option>
              {[
                ...new Set([
                  ...(data?.statuses ?? []),
                  ...(status ? [status] : []),
                ]),
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          )}
        </FilterBar>
        {result.isPending ? (
          <LoadingSkeleton />
        ) : result.error ? (
          <ErrorState
            error={result.error}
            retry={() => void result.refetch()}
          />
        ) : !data || data.items.length === 0 ? (
          <EmptyState>
            {search || status || appointmentPreset
              ? "Try a different search or filter."
              : "Records will appear here as they are added."}
          </EmptyState>
        ) : (
          <>
            <RecordTable
              resource={resource}
              records={data.items}
              sort={sort}
              onSort={(field) => {
                setSort({
                  field,
                  direction:
                    sort?.field === field && sort.direction === "asc"
                      ? "desc"
                      : "asc",
                });
                setPage(1);
              }}
              onOpen={
                canOpen
                  ? (record) => setEditor({ kind: "open", record })
                  : undefined
              }
              actions={
                resource === "appointments" && access.update
                  ? (record) => (
                      <>
                        {canCheckIn(record.values.status) && (
                          <button
                            type="button"
                            disabled={transition.isPending}
                            onClick={() =>
                              changeAppointmentStatus(record, "Checked in")
                            }
                          >
                            Check in
                          </button>
                        )}
                        {canCancelAppointment(record.values.status) && (
                          <button
                            type="button"
                            disabled={transition.isPending}
                            onClick={() => setCancelling(record)}
                          >
                            Cancel appointment
                          </button>
                        )}
                      </>
                    )
                  : undefined
              }
            />
            <Pagination
              page={data.page}
              pageSize={data.pageSize}
              total={data.total}
              onChange={setPage}
            />
          </>
        )}
      </Panel>
      {cancelling && (
        <ConfirmationDialog
          title="Cancel appointment?"
          confirmLabel="Cancel appointment"
          busy={transition.isPending}
          onClose={() => setCancelling(undefined)}
          onConfirm={() => changeAppointmentStatus(cancelling, "Cancelled")}
        >
          The appointment for {cancelling.values.patient} will stay in the
          directory with the Cancelled status.
        </ConfirmationDialog>
      )}
      {editor && (editor.kind === "create" || canEdit) && (
        <RecordForm
          resource={resource}
          record={editing}
          defaults={
            isAppointmentDate(appointmentPreset?.date)
              ? { date: appointmentPreset.date }
              : undefined
          }
          onClose={() => setEditor(undefined)}
          onSaved={() => {
            setEditor(undefined);
            setNotice(isMock ? "Demo record saved." : "Record saved.");
            if (editor.kind === "create") setPage(1);
          }}
        />
      )}
      {editing && !canEdit && (
        <DetailDrawer
          title={`${heading} record`}
          onClose={() => setEditor(undefined)}
        >
          <dl className="details">
            {config.fields.map(({ name, label }) => {
              const value = editing.values[name] ?? "";
              let display = value || "—";
              if (resource === "appointments") {
                if (name === "date")
                  display = isAppointmentDate(value)
                    ? formatAppointmentDate(value)
                    : "Date not assigned";
                if (name === "time" && value)
                  display = formatAppointmentTime(value);
              }
              return (
                <div key={name}>
                  <dt>{label}</dt>
                  <dd>
                    {name === "status" ? (
                      <StatusBadge value={value} />
                    ) : (
                      display
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
          {resource === "prescriptions" &&
            editing.values.status === "Draft" && (
              <p className="banner">DRAFT — NOT VALID FOR DISPENSING</p>
            )}
        </DetailDrawer>
      )}
    </>
  );
}
