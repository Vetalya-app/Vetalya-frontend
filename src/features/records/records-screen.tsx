"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useState, type ReactNode } from "react";
import { SearchInput, FilterBar, Pagination } from "@/components/ui/data-table";
import {
  CollectionFilters,
  QuickFilter,
  useViewPreference,
  withFilter,
} from "@/components/ui/collection-controls";
import { ConfirmationDialog, DetailDrawer } from "@/components/ui/dialog";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  RestrictedState,
} from "@/components/ui/feedback";
import { PageHeader, Panel } from "@/components/ui/structure";
import { prescriptionDraftFields } from "@/contracts/pet-chart";
import type { ResourceId, ResourceRecord } from "@/contracts/records";
import { isAppointmentDate } from "@/lib/formatting/appointment-date";
import {
  scopeAppointmentRecords,
  describeAppointmentListPreset,
  type AppointmentListPreset,
} from "@/features/appointments/appointment-list-preset";
import { appointmentStatusWrite } from "@/features/appointments/appointment-status";
import { useDirectoryControls } from "@/features/pets/pet-chart-navigation-state";
import { RecordForm } from "./record-form";
import { canCancelAppointment, canCheckIn, isLocked } from "./record-rules";
import {
  appointmentViews,
  directoryViews,
  RecordTable,
  type RecordView,
} from "./record-table";
import {
  directoryDateField,
  directoryFields,
  directoryFilterGroups,
  directoryResults,
  emptyRange,
} from "./directory-results";
import { RecordFieldValue } from "./record-field";
import styles from "./record-views.module.css";
import { resources } from "./resource-config";
import { useWorkspace } from "@/providers/workspace-provider";
import { useAllRecords, useRecordAccess, useWriteRecord } from "./use-records";

type Editor = { kind: "create" } | { kind: "open"; record: ResourceRecord };

export function RecordsScreen({
  resource,
  title,
  description,
  panelTitle,
  recordActions,
  children,
  appointmentPreset,
  returnTo,
}: {
  resource: ResourceId;
  title?: string;
  description?: string;
  panelTitle?: string;
  recordActions?: (record: ResourceRecord) => ReactNode;
  children?: ReactNode;
  appointmentPreset?: AppointmentListPreset;
  returnTo?: string;
}) {
  const config = resources[resource];
  const { isMock } = useWorkspace();
  const isAppointment = resource === "appointments";
  const source = returnTo ?? `/${resource}`;
  const [{ search, filters, range, page, sort }, updateControls] =
    useDirectoryControls(source, {
      search: "",
      filters: appointmentPreset?.status
        ? { status: [appointmentPreset.status] }
        : {},
      range: emptyRange,
      page: 1,
      sort: appointmentPreset ? { field: "time", direction: "asc" } : undefined,
    });
  const views = isAppointment ? appointmentViews : directoryViews;
  const [view, setView] = useViewPreference<RecordView>(
    resource,
    views,
    "table",
    isAppointment ? "agenda" : "cards",
  );
  const [editor, setEditor] = useState<Editor>();
  const [notice, setNotice] = useState("");
  const [cancelling, setCancelling] = useState<ResourceRecord>();
  const access = useRecordAccess(resource);
  const searchTerm = useDeferredValue(search);
  const result = useAllRecords(resource);
  const transition = useWriteRecord(resource);

  if (!access.read) return <RestrictedState />;
  const records = result.data ?? [];
  const scoped = appointmentPreset
    ? scopeAppointmentRecords(records, appointmentPreset)
    : records;
  const groups = directoryFilterGroups(resource, scoped, filters);
  const statusFilter = groups.find(({ name }) => name === "status");
  const fields = directoryFields(resource);
  const data = directoryResults(scoped, resource, {
    search: searchTerm,
    filters,
    range,
    page,
    sort,
  });
  const active = !!(
    search ||
    range.from ||
    range.to ||
    Object.values(filters).some(({ length }) => length)
  );
  const editing = editor?.kind === "open" ? editor.record : undefined;
  const canEdit =
    editing && access.update && !isLocked(resource, editing.values);
  const canOpen =
    resource !== "admin/audit" && resource !== "subscription-plans";
  const heading = title ?? config.title;
  const dates = directoryDateField(resource) ? range : undefined;
  const clearFilters = () =>
    updateControls({ filters: {}, range: emptyRange, page: 1 });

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
          panelTitle ??
          (resource === "verification" ? "Submissions" : `${heading} records`)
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
          <label className={styles.toolbarControl}>
            <span>View</span>
            <select
              value={view}
              onChange={(event) => {
                const next = views.find(
                  (option) => option === event.target.value,
                );
                if (next) setView(next);
              }}
            >
              <option value="table">{isAppointment ? "List" : "Table"}</option>
              <option value="cards">Cards</option>
              {isAppointment && <option value="agenda">Agenda</option>}
            </select>
          </label>
          <label className={styles.toolbarControl}>
            <span>Sort</span>
            <select
              value={sort ? `${sort.field}:${sort.direction}` : ""}
              onChange={(event) => {
                const [field, direction] = event.target.value.split(":");
                updateControls({
                  sort:
                    field && (direction === "asc" || direction === "desc")
                      ? { field, direction }
                      : undefined,
                  page: 1,
                });
              }}
            >
              <option value="">Default order</option>
              {fields.flatMap(({ name, label }) => [
                <option key={`${name}:asc`} value={`${name}:asc`}>
                  {label} ascending
                </option>,
                <option key={`${name}:desc`} value={`${name}:desc`}>
                  {label} descending
                </option>,
              ])}
            </select>
          </label>
          {statusFilter && (
            <QuickFilter
              name="Filter status"
              allLabel="All statuses"
              options={statusFilter.options}
              selected={filters.status}
              onChange={(status) =>
                updateControls({
                  filters: withFilter(filters, "status", status),
                  page: 1,
                })
              }
            />
          )}
          <CollectionFilters
            groups={groups}
            values={filters}
            onChange={(next) => updateControls({ filters: next, page: 1 })}
            range={dates}
            onRange={(next) => updateControls({ range: next, page: 1 })}
            onClear={clearFilters}
          />
        </FilterBar>
        {result.isSuccess && (
          <p className={styles.resultCount} role="status">
            {data.total}{" "}
            {data.total === 1 ? "matching record" : "matching records"}
          </p>
        )}
        {result.isPending ? (
          <LoadingSkeleton />
        ) : result.error ? (
          <ErrorState
            error={result.error}
            retry={() => void result.refetch()}
          />
        ) : data.items.length === 0 ? (
          <>
            <EmptyState>
              {active || appointmentPreset
                ? "Try a different search or filter."
                : "Records will appear here as they are added."}
            </EmptyState>
            {active && (
              <button
                type="button"
                onClick={() =>
                  updateControls({
                    search: "",
                    filters: {},
                    range: emptyRange,
                    page: 1,
                  })
                }
              >
                Reset search and filters
              </button>
            )}
          </>
        ) : (
          <>
            <RecordTable
              resource={resource}
              records={data.items}
              returnTo={source}
              view={view}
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
                isAppointment && access.update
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
                  : recordActions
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
          returnTo={source}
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
            {fields.map((field) => (
              <div key={field.name}>
                <dt>{field.label}</dt>
                <dd>
                  <RecordFieldValue
                    resource={resource}
                    field={field}
                    record={editing}
                    returnTo={source}
                  />
                </dd>
              </div>
            ))}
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
          {resource === "prescriptions" &&
            editing.values.status === "Draft" && (
              <p className="banner">DRAFT — NOT VALID FOR DISPENSING</p>
            )}
        </DetailDrawer>
      )}
    </>
  );
}
