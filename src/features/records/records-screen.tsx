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
import { prescriptionDraftFields } from "@/contracts/pet-chart";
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
import { petChartLink } from "@/features/pets/pet-chart-navigation";
import { useDirectoryControls } from "@/features/pets/pet-chart-navigation-state";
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
  returnTo,
}: {
  resource: ResourceId;
  title?: string;
  description?: string;
  children?: ReactNode;
  appointmentPreset?: AppointmentListPreset;
  returnTo?: string;
}) {
  const config = resources[resource];
  const { isMock } = useWorkspace();
  const linkableResource =
    resource === "appointments" || resource === "consultations";
  const [{ search, status, page, sort }, updateControls] = useDirectoryControls(
    resource === "pets" || linkableResource
      ? (returnTo ?? `/${resource}`)
      : undefined,
    {
      search: "",
      status: appointmentPreset?.status ?? "",
      page: 1,
      sort: appointmentPreset ? { field: "time", direction: "asc" } : undefined,
    },
  );
  const [editor, setEditor] = useState<Editor>();
  const [notice, setNotice] = useState("");
  const [cancelling, setCancelling] = useState<ResourceRecord>();
  const access = useRecordAccess(resource);
  const petAccess = useRecordAccess("pets");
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
  const editPetHref = editing && linkedPetHref(editing);

  function linkedPetHref(record: ResourceRecord) {
    if (!linkableResource || !petAccess.read) return;
    return petChartLink(
      record.values.petId,
      returnTo ?? `/${resource}`,
      resource === "appointments"
        ? { appointmentId: record.id }
        : { consultationId: record.id },
    );
  }

  function changeAppointmentStatus(
    record: ResourceRecord,
    next: "Checked in" | "Cancelled",
  ) {
    setNotice("");
    transition.mutate(appointmentStatusWrite(record, next), {
      onSuccess: () => {
        setCancelling(undefined);
        setNotice(
          next === "Cancelled" ? "Appointment cancelled." : "Pet checked in.",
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
            onChange={(value) => updateControls({ search: value, page: 1 })}
          />
          {config.fields.some(({ name }) => name === "status") && (
            <select
              aria-label="Filter status"
              value={status}
              onChange={(event) =>
                updateControls({ status: event.target.value, page: 1 })
              }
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
              onSort={(field) =>
                updateControls({
                  sort: {
                    field,
                    direction:
                      sort?.field === field && sort.direction === "asc"
                        ? "desc"
                        : "asc",
                  },
                  page: 1,
                })
              }
              onOpen={
                canOpen
                  ? (record) => setEditor({ kind: "open", record })
                  : undefined
              }
              actions={
                linkableResource
                  ? (record) => {
                      const petHref = linkedPetHref(record);
                      const canUpdateAppointment =
                        resource === "appointments" && access.update;
                      return (
                        <>
                          {petHref && (
                            <Link className="text-button" href={petHref}>
                              Open Pet
                            </Link>
                          )}
                          {canUpdateAppointment &&
                            canCheckIn(record.values.status) && (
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
                          {canUpdateAppointment &&
                            canCancelAppointment(record.values.status) && (
                              <button
                                type="button"
                                disabled={transition.isPending}
                                onClick={() => setCancelling(record)}
                              >
                                Cancel appointment
                              </button>
                            )}
                        </>
                      );
                    }
                  : undefined
              }
            />
            <Pagination
              page={data.page}
              pageSize={data.pageSize}
              total={data.total}
              onChange={(page) => updateControls({ page })}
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
          The appointment for {cancelling.values.pet} will stay in the directory
          with the Cancelled status.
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
          contextLink={
            editPetHref ? { href: editPetHref, label: "Open Pet" } : undefined
          }
          onClose={() => setEditor(undefined)}
          onSaved={() => {
            setEditor(undefined);
            setNotice(isMock ? "Demo record saved." : "Record saved.");
            if (editor.kind === "create") updateControls({ page: 1 });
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
            {resource === "prescriptions" &&
              prescriptionDraftFields.map(({ name, label }) =>
                editing.values[name] ? (
                  <div key={name}>
                    <dt>{label}</dt>
                    <dd>{editing.values[name]}</dd>
                  </div>
                ) : null,
              )}
          </dl>
          {editPetHref && (
            <div className="actions">
              <Link className="text-button" href={editPetHref}>
                Open Pet
              </Link>
            </div>
          )}
          {resource === "prescriptions" &&
            editing.values.status === "Draft" && (
              <p className="banner">DRAFT — NOT VALID FOR DISPENSING</p>
            )}
        </DetailDrawer>
      )}
    </>
  );
}
