"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  ClipboardPlus,
  MapPin,
  PawPrint,
  Stethoscope,
} from "lucide-react";
import { useState } from "react";
import { ConfirmationDialog, DetailDrawer } from "@/components/ui/dialog";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  RestrictedState,
} from "@/components/ui/feedback";
import { StatusBadge } from "@/components/ui/structure";
import type { PetChartRecord } from "@/contracts/pet-chart";
import type { ResourceRecord } from "@/contracts/records";
import { appointmentStatusWrite } from "@/features/appointments/appointment-status";
import { RecordForm } from "@/features/records/record-form";
import {
  canCancelAppointment,
  canCheckIn,
  isLocked,
} from "@/features/records/record-rules";
import { resources } from "@/features/records/resource-config";
import {
  useRecordAccess,
  useWriteRecord,
} from "@/features/records/use-records";
import {
  appointmentClockTime,
  appointmentToday,
} from "@/lib/formatting/appointment-date";
import { formatInr } from "@/lib/formatting/india";
import { useWorkspace } from "@/providers/workspace-provider";
import {
  historyDate,
  historyLabels,
  historyOrder,
  historyTitle,
  historyWhen,
  PetChartHistory,
  PetChartRecordRow,
} from "./pet-chart-history";
import styles from "./pet-chart.module.css";
import { usePetChart } from "./use-pet-chart";

const sections = ["Overview", "History", "Prescriptions"] as const;
type Section = (typeof sections)[number];

type ChartContext = {
  back: { href: string; label: string };
  appointmentId?: string;
  consultationId?: string;
};

type Editor =
  | {
      resource: "appointments";
      record?: ResourceRecord;
      sourceConsultationId?: string;
    }
  | {
      resource: "consultations";
      record?: ResourceRecord;
      appointmentId?: string;
    }
  | {
      resource: "prescriptions";
      record?: ResourceRecord;
      consultationId?: string;
    };

export function PetChartScreen({
  petId,
  ...context
}: ChartContext & { petId: string }) {
  const access = useRecordAccess("pets");
  const { pet, history } = usePetChart(petId);

  return (
    <div className={styles.chart}>
      <Link className={styles.back} href={context.back.href}>
        <ArrowLeft size={17} aria-hidden="true" />
        {context.back.label}
      </Link>
      {!access.read ? (
        <RestrictedState />
      ) : pet.error ? (
        <ErrorState error={pet.error} retry={() => void pet.refetch()} />
      ) : pet.isPending ? (
        <LoadingSkeleton label="Loading Pet chart" />
      ) : !pet.data ? (
        <EmptyState title="Pet unavailable in this workspace">
          Open the Pets directory to find records available in this
          organization.
        </EmptyState>
      ) : (
        <PetChartContent
          key={pet.data.id}
          pet={pet.data}
          appointmentId={context.appointmentId}
          consultationId={context.consultationId}
          entries={history.data}
          pending={history.isPending}
          error={history.error}
          retry={() => void history.refetch()}
        />
      )}
    </div>
  );
}

function PetChartContent({
  pet,
  appointmentId,
  consultationId,
  entries,
  pending,
  error,
  retry,
}: {
  pet: ResourceRecord;
  appointmentId?: string;
  consultationId?: string;
  entries?: PetChartRecord[];
  pending: boolean;
  error: Error | null;
  retry: () => void;
}) {
  const { scope, membership, isMock } = useWorkspace();
  const location =
    scope?.kind === "workspace"
      ? membership?.locations.find(({ id }) => id === scope.locationId)?.name
      : undefined;
  const appointments = useRecordAccess("appointments");
  const consultations = useRecordAccess("consultations");
  const prescriptions = useRecordAccess("prescriptions");
  const transition = useWriteRecord("appointments");
  const [section, setSection] = useState<Section>("Overview");
  const [editor, setEditor] = useState<Editor>();
  const [detail, setDetail] = useState<PetChartRecord>();
  const [cancelling, setCancelling] = useState<ResourceRecord>();
  const [notice, setNotice] = useState("");
  const records = [...(entries ?? [])].sort(historyOrder);
  const consults = records.filter(
    ({ resource }) => resource === "consultations",
  );
  const prescriptionRows = records.filter(
    ({ resource }) => resource === "prescriptions",
  );
  const originatingAppointment = records.find(
    ({ resource, record }) =>
      resource === "appointments" && record.id === appointmentId,
  );
  const originatingConsultation = consults.find(
    ({ record }) => record.id === consultationId,
  );
  const drafts = consults.filter(({ record }) => {
    if (isLocked("consultations", record.values)) return false;
    if (consultationId) return record.id === originatingConsultation?.record.id;
    if (appointmentId)
      return (
        !!originatingAppointment &&
        record.values.appointmentId === appointmentId
      );
    return true;
  });
  const draft = drafts.length === 1 ? drafts[0] : undefined;
  const prescriptionVisit =
    originatingConsultation ?? (originatingAppointment ? draft : undefined);
  const name = pet.values.pet || "Pet";
  const chartReady = !pending && !error;
  const expired =
    scope?.kind === "workspace" && scope.subscription === "expired";

  function openEditor(next: Editor) {
    setDetail(undefined);
    setNotice("");
    setEditor(next);
  }

  function changeAppointment(
    next: "Checked in" | "Cancelled",
    record: ResourceRecord,
  ) {
    setNotice("");
    transition.mutate(appointmentStatusWrite(record, next), {
      onSuccess: () => {
        setDetail(undefined);
        setCancelling(undefined);
        setNotice(
          next === "Checked in" ? "Pet checked in." : "Appointment cancelled.",
        );
      },
      onError: () => setCancelling(undefined),
    });
  }

  function onSaved() {
    setNotice(
      editor?.resource === "prescriptions"
        ? "Prescription draft saved."
        : editor?.resource === "consultations"
          ? "Consultation draft saved."
          : "Appointment saved.",
    );
    if (editor?.resource === "prescriptions") setSection("Prescriptions");
    setEditor(undefined);
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.identity}>
          <span className={styles.avatar} aria-hidden="true">
            <PawPrint size={26} />
          </span>
          <div>
            <h1>{name}</h1>
            {pet.values.speciesBreed && <p>{pet.values.speciesBreed}</p>}
            {pet.values.clinicReference && <p>{pet.values.clinicReference}</p>}
            <p className={styles.scope}>
              <MapPin size={15} aria-hidden="true" />
              {[membership?.name, location].filter(Boolean).join(" · ")}
            </p>
          </div>
        </div>
        {isMock && (
          <div className={styles.actions}>
            {consultations.update && draft ? (
              <button
                type="button"
                onClick={() =>
                  openEditor({
                    resource: "consultations",
                    record: draft.record,
                  })
                }
              >
                <Stethoscope size={17} aria-hidden="true" /> Continue
                consultation
              </button>
            ) : consultations.update && drafts.length > 1 ? (
              <button type="button" onClick={() => setSection("History")}>
                <Stethoscope size={17} aria-hidden="true" /> Choose consultation
              </button>
            ) : (
              consultations.create &&
              chartReady &&
              !draft && (
                <button
                  type="button"
                  onClick={() =>
                    openEditor({
                      resource: "consultations",
                      appointmentId: originatingAppointment?.record.id,
                    })
                  }
                >
                  <Stethoscope size={17} aria-hidden="true" /> Start
                  consultation
                </button>
              )
            )}
            {appointments.create && (
              <button
                type="button"
                onClick={() => openEditor({ resource: "appointments" })}
              >
                <CalendarDays size={17} aria-hidden="true" /> Book appointment
              </button>
            )}
            {prescriptions.create && chartReady && (
              <button
                type="button"
                className="primary"
                onClick={() =>
                  openEditor({
                    resource: "prescriptions",
                    consultationId: prescriptionVisit?.record.id,
                  })
                }
              >
                <ClipboardPlus size={17} aria-hidden="true" /> Add prescription
              </button>
            )}
          </div>
        )}
      </header>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      {expired && (
        <p className={styles.readOnly}>
          This workspace is read-only while its subscription is expired.
        </p>
      )}
      {transition.error && <ErrorState error={transition.error} />}
      <nav className={styles.sections} aria-label="Pet chart sections">
        {sections
          .filter((item) => item !== "Prescriptions" || prescriptions.read)
          .map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={section === item}
              onClick={() => setSection(item)}
            >
              {item}
            </button>
          ))}
      </nav>

      {error && <ErrorState error={error} retry={retry} />}
      {pending && <LoadingSkeleton label="Loading linked records" />}
      <div hidden={section !== "Overview"}>
        <PetChartOverview
          pet={pet}
          entries={records}
          showActivity={chartReady}
          showAppointments={appointments.read}
          showVisits={consultations.read}
          showPrescriptions={prescriptions.read}
          onOpen={setDetail}
        />
      </div>
      {chartReady && (
        <>
          <div hidden={section !== "History"}>
            <PetChartHistory
              entries={records}
              location={location}
              onOpen={setDetail}
            />
          </div>
          {prescriptions.read && (
            <section
              hidden={section !== "Prescriptions"}
              aria-labelledby="pet-prescriptions"
            >
              <h2 id="pet-prescriptions">Prescriptions</h2>
              {prescriptionRows.length ? (
                <ul className={styles.recordList}>
                  {prescriptionRows.map((entry) => (
                    <PetChartRecordRow
                      key={entry.record.id}
                      entry={entry}
                      onOpen={setDetail}
                    />
                  ))}
                </ul>
              ) : (
                <EmptyState title="No linked prescriptions in this location" />
              )}
            </section>
          )}
        </>
      )}

      {detail && !cancelling && (
        <DetailDrawer
          title={`${historyLabels[detail.resource]} details`}
          onClose={() => setDetail(undefined)}
        >
          <ChartRecordDetails
            entry={detail}
            petName={name}
            location={location}
          />
          <div className="actions">
            {isMock &&
              detail.resource === "appointments" &&
              appointments.update && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      openEditor({
                        resource: "appointments",
                        record: detail.record,
                      })
                    }
                  >
                    Edit appointment
                  </button>
                  {canCheckIn(detail.record.values.status) && (
                    <button
                      type="button"
                      disabled={transition.isPending}
                      onClick={() =>
                        changeAppointment("Checked in", detail.record)
                      }
                    >
                      Check in
                    </button>
                  )}
                  {canCancelAppointment(detail.record.values.status) && (
                    <button
                      type="button"
                      disabled={transition.isPending}
                      onClick={() => setCancelling(detail.record)}
                    >
                      Cancel appointment
                    </button>
                  )}
                </>
              )}
            {detail.resource === "appointments" &&
              consults
                .filter(
                  ({ record }) =>
                    record.id === detail.record.values.sourceConsultationId,
                )
                .map((entry) => (
                  <button
                    key={entry.record.id}
                    type="button"
                    onClick={() => setDetail(entry)}
                  >
                    Open source visit
                  </button>
                ))}
            {detail.resource === "consultations" && (
              <>
                {isMock &&
                  consultations.update &&
                  !isLocked("consultations", detail.record.values) && (
                    <button
                      type="button"
                      onClick={() =>
                        openEditor({
                          resource: "consultations",
                          record: detail.record,
                        })
                      }
                    >
                      Continue consultation
                    </button>
                  )}
                {isMock && prescriptions.create && (
                  <button
                    type="button"
                    onClick={() =>
                      openEditor({
                        resource: "prescriptions",
                        consultationId: detail.record.id,
                      })
                    }
                  >
                    Add prescription
                  </button>
                )}
                {isMock &&
                  appointments.create &&
                  detail.record.values.status === "Finalized" && (
                    <button
                      type="button"
                      onClick={() =>
                        openEditor({
                          resource: "appointments",
                          sourceConsultationId: detail.record.id,
                        })
                      }
                    >
                      Book follow-up
                    </button>
                  )}
              </>
            )}
            {isMock &&
              detail.resource === "prescriptions" &&
              prescriptions.update &&
              !isLocked("prescriptions", detail.record.values) && (
                <button
                  type="button"
                  onClick={() =>
                    openEditor({
                      resource: "prescriptions",
                      record: detail.record,
                    })
                  }
                >
                  Edit draft
                </button>
              )}
            {(detail.resource === "prescriptions" ||
              detail.resource === "billing") &&
              consults
                .filter(
                  ({ record }) =>
                    record.id === detail.record.values.consultationId,
                )
                .map((entry) => (
                  <button
                    key={entry.record.id}
                    type="button"
                    onClick={() => setDetail(entry)}
                  >
                    Open originating consultation
                  </button>
                ))}
          </div>
          {detail.resource === "consultations" &&
            prescriptionRows.some(
              ({ record }) => record.values.consultationId === detail.record.id,
            ) && (
              <section aria-label="Prescriptions from this visit">
                <h3>Prescriptions from this visit</h3>
                <ul className={styles.recordList}>
                  {prescriptionRows
                    .filter(
                      ({ record }) =>
                        record.values.consultationId === detail.record.id,
                    )
                    .map((entry) => (
                      <PetChartRecordRow
                        key={entry.record.id}
                        entry={entry}
                        onOpen={setDetail}
                      />
                    ))}
                </ul>
              </section>
            )}
        </DetailDrawer>
      )}

      {cancelling && (
        <ConfirmationDialog
          title="Cancel appointment?"
          confirmLabel="Cancel appointment"
          busy={transition.isPending}
          onClose={() => setCancelling(undefined)}
          onConfirm={() => changeAppointment("Cancelled", cancelling)}
        >
          The appointment for {name} will stay in the directory with the
          Cancelled status.
        </ConfirmationDialog>
      )}

      {editor && (
        <RecordForm
          key={`${editor.resource}/${editor.record?.id ?? "new"}`}
          resource={editor.resource}
          record={editor.record}
          defaults={
            editor.resource === "appointments"
              ? { caregiver: pet.values.caregiver ?? "" }
              : undefined
          }
          petContext={{
            id: pet.id,
            name,
            appointmentId:
              editor.resource === "consultations"
                ? editor.appointmentId
                : undefined,
            consultationId:
              editor.resource === "prescriptions"
                ? editor.consultationId
                : undefined,
            sourceConsultationId:
              editor.resource === "appointments"
                ? editor.sourceConsultationId
                : undefined,
          }}
          prescriptionHistory={
            editor.resource === "prescriptions" &&
            prescriptionRows.length > 0 && (
              <details className={styles.previous}>
                <summary>Previous prescriptions</summary>
                <ul>
                  {prescriptionRows.map((entry) => (
                    <li key={entry.record.id}>
                      <strong>{historyTitle(entry)}</strong> ·{" "}
                      {historyWhen(entry)} · {entry.record.values.status}
                      {entry.record.values.medication && (
                        <p>{entry.record.values.medication}</p>
                      )}
                      {entry.record.values.dose && (
                        <p>Dose {entry.record.values.dose}</p>
                      )}
                      {entry.record.values.instructions && (
                        <p>{entry.record.values.instructions}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            )
          }
          onClose={() => setEditor(undefined)}
          onSaved={onSaved}
          onSaveAndDraftPrescription={
            isMock &&
            editor.resource === "consultations" &&
            prescriptions.create
              ? (record) => {
                  setNotice("Consultation draft saved.");
                  setEditor({
                    resource: "prescriptions",
                    consultationId: record.id,
                  });
                }
              : undefined
          }
        />
      )}
    </>
  );
}

function PetChartOverview({
  pet,
  entries,
  showActivity,
  showAppointments,
  showVisits,
  showPrescriptions,
  onOpen,
}: {
  pet: ResourceRecord;
  entries: PetChartRecord[];
  showActivity: boolean;
  showAppointments: boolean;
  showVisits: boolean;
  showPrescriptions: boolean;
  onOpen: (entry: PetChartRecord) => void;
}) {
  const today = appointmentToday();
  const time = appointmentClockTime();
  const lastVisit = entries.find(
    (item) =>
      item.resource === "consultations" &&
      item.record.values.status === "Finalized" &&
      historyDate(item) &&
      historyDate(item) <= today,
  );
  const nextAppointment = [...entries]
    .reverse()
    .find(
      (item) =>
        item.resource === "appointments" &&
        item.record.values.status !== "Cancelled" &&
        (historyDate(item) > today ||
          (historyDate(item) === today &&
            (item.record.values.time ?? "") >= time)),
    );
  const recentPrescription = entries.find(
    ({ resource }) => resource === "prescriptions",
  );
  const summary = [
    { label: "Last visit", entry: lastVisit, available: showVisits },
    {
      label: "Next appointment",
      entry: nextAppointment,
      available: showAppointments,
    },
    {
      label: "Latest prescription",
      entry: recentPrescription,
      available: showPrescriptions,
    },
  ].filter(({ available }) => available);

  return (
    <section className={styles.overview} aria-label="Pet overview">
      {showActivity &&
        summary.map(({ label, entry }) => (
          <section className={styles.summary} key={label}>
            <h2>{label}</h2>
            {entry ? (
              <>
                <button
                  type="button"
                  className={styles.recordLink}
                  onClick={() => onOpen(entry)}
                >
                  {historyTitle(entry)}
                </button>
                <p>{historyWhen(entry)}</p>
                {entry.record.values.status && (
                  <StatusBadge value={entry.record.values.status} />
                )}
              </>
            ) : (
              <p>No linked record in this location</p>
            )}
          </section>
        ))}
      {(pet.values.caregiver || pet.values.phone) && (
        <section className={styles.summary}>
          <h2>Pet parent</h2>
          {pet.values.caregiver && (
            <p className={styles.parentName}>{pet.values.caregiver}</p>
          )}
          {pet.values.phone && <p>{pet.values.phone}</p>}
        </section>
      )}
    </section>
  );
}

function ChartRecordDetails({
  entry,
  petName,
  location,
}: {
  entry: PetChartRecord;
  petName: string;
  location?: string;
}) {
  const {
    resource,
    record: { values },
  } = entry;
  const fields = resources[resource].fields.filter(
    ({ name }) => !["pet", "date", "time", "status"].includes(name),
  );
  const details = [
    { label: "Pet", value: petName },
    { label: "Date", value: historyWhen(entry) },
    { label: "Location", value: location },
    ...fields.map(({ name, label, type }) => ({
      label,
      value: type === "amount" ? formatInr(values[name] ?? "") : values[name],
    })),
    ...(resource === "prescriptions"
      ? [
          { label: "Medication", value: values.medication },
          { label: "Dose", value: values.dose },
          { label: "Instructions", value: values.instructions },
        ]
      : []),
  ];
  return (
    <>
      <div className={styles.detailHeading}>
        <h3>{historyTitle(entry)}</h3>
        {values.status && <StatusBadge value={values.status} />}
      </div>
      <dl className="details">
        {details
          .filter(({ value }) => value)
          .map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
    </>
  );
}
