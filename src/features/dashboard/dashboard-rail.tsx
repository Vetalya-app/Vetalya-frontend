"use client";

import { Bell, Clipboard, Stethoscope } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from "@/components/ui/feedback";
import { Panel, StatusBadge } from "@/components/ui/structure";
import type { ResourceRecord } from "@/contracts/records";
import {
  parsePetChartRecordId,
  petChartLink,
} from "@/features/pets/pet-chart-navigation";
import { PetName } from "@/features/pets/pet-name";
import { useRecordAccess, useRecords } from "@/features/records/use-records";
import {
  formatAppointmentTime,
  isAppointmentTime,
} from "@/lib/formatting/appointment-date";
import { formatInr } from "@/lib/formatting/india";
import { useWorkspace } from "@/providers/workspace-provider";
import styles from "./dashboard-rail.module.css";

function RailRecords({
  result,
  loadingLabel,
  emptyTitle,
  status,
  children,
}: {
  result: ReturnType<typeof useRecords>;
  loadingLabel: string;
  emptyTitle: string;
  status?: string;
  children: (record: ResourceRecord) => ReactNode;
}) {
  if (result.isPending) return <LoadingSkeleton label={loadingLabel} />;
  if (result.error)
    return (
      <ErrorState error={result.error} retry={() => void result.refetch()} />
    );

  const records = result.data.items.filter(
    ({ values }) => !status || values.status === status,
  );

  if (records.length === 0) return <EmptyState title={emptyTitle} />;

  return (
    <ul className={styles.items} role="list">
      {records.map((record) => (
        <li key={record.id}>{children(record)}</li>
      ))}
    </ul>
  );
}

function WaitingRoom({
  appointments,
  today,
  loading,
}: {
  appointments: ResourceRecord[];
  today: string;
  loading: boolean;
}) {
  const waiting = appointments
    .filter(({ values }) => values.status === "Waiting")
    .sort((first, second) => {
      const firstTime = isAppointmentTime(first.values.time)
        ? first.values.time
        : "";
      const secondTime = isAppointmentTime(second.values.time)
        ? second.values.time
        : "";
      if (!firstTime || !secondTime)
        return Number(!firstTime) - Number(!secondTime);
      return firstTime.localeCompare(secondTime);
    });

  return (
    <Panel title="Waiting room" headingId="dashboard-waiting-room">
      <p className={styles.caption}>
        Today’s waiting appointments by booked time
      </p>
      {loading ? (
        <LoadingSkeleton label="Loading waiting appointments" />
      ) : waiting.length > 0 ? (
        <ul className={styles.items} role="list">
          {waiting.slice(0, 4).map(({ id, values }) => (
            <li className={styles.row} key={id}>
              <strong>
                <PetName
                  name={values.pet || "Pet"}
                  petId={values.petId}
                  appointmentId={id}
                  returnTo="/dashboard"
                />
              </strong>
              {isAppointmentTime(values.time) ? (
                <time dateTime={values.time}>
                  {formatAppointmentTime(values.time)}
                </time>
              ) : (
                <span>Time unspecified</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No waiting appointments today" />
      )}
      <Link
        className={styles.link}
        href={`/appointments?date=${today}&status=Waiting`}
      >
        View waiting appointments
      </Link>
    </Panel>
  );
}

function RecentNotices() {
  const result = useRecords("notifications", { pageSize: 4 });

  return (
    <Panel title="Recent notices" headingId="dashboard-notices">
      <p className={styles.caption}>Organization notifications</p>
      <RailRecords
        result={result}
        loadingLabel="Loading notices"
        emptyTitle="No recent notices"
      >
        {({ values }) => (
          <div className={styles.notice}>
            <Bell size={16} aria-hidden="true" />
            <div>
              <strong>{values.title || "Notice"}</strong>
              {values.details && <p>{values.details}</p>}
            </div>
          </div>
        )}
      </RailRecords>
      <Link className={styles.link} href="/notifications">
        View notifications
      </Link>
    </Panel>
  );
}

function BillingMetadata() {
  const result = useRecords("billing", { pageSize: 3 });

  return (
    <Panel title="Billing metadata" headingId="dashboard-billing">
      <RailRecords
        result={result}
        loadingLabel="Loading billing records"
        emptyTitle="No invoices at this location"
      >
        {({ values }) => (
          <div className={styles.row}>
            <div>
              <strong>{values.invoice || "Invoice"}</strong>
              {values.pet && (
                <p>
                  <PetName
                    name={values.pet}
                    petId={values.petId}
                    returnTo="/dashboard"
                  />
                </p>
              )}
              {values.amount && <p>{formatInr(values.amount)}</p>}
            </div>
            {values.status && <StatusBadge value={values.status} />}
          </div>
        )}
      </RailRecords>
      <Link className={styles.link} href="/billing">
        View billing
      </Link>
    </Panel>
  );
}

function DraftRecords({
  resource,
}: {
  resource: "consultations" | "prescriptions";
}) {
  const result = useRecords(resource, { pageSize: 3, status: "Draft" });
  const { isMock } = useWorkspace();
  const consultationAccess = useRecordAccess("consultations");
  const petAccess = useRecordAccess("pets");
  const consultations = resource === "consultations";
  const label = consultations ? "Consultation drafts" : "Prescription drafts";

  return (
    <div className={styles.drafts}>
      <h3>{label}</h3>
      <RailRecords
        result={result}
        loadingLabel={`Loading ${label.toLowerCase()}`}
        emptyTitle={`No ${label.toLowerCase()} at this location`}
        status="Draft"
      >
        {({ id, values }) => {
          const consultationId = consultations ? id : values.consultationId;
          const resume =
            consultations &&
            isMock &&
            consultationAccess.update &&
            petAccess.read &&
            parsePetChartRecordId(id) &&
            petChartLink(values.petId, "/dashboard", { consultationId });
          const details = consultations ? values.reason : values.prescriptionId;

          return (
            <>
              <strong>
                <PetName
                  name={values.pet || "Pet"}
                  petId={values.petId}
                  appointmentId={values.appointmentId}
                  consultationId={consultationId}
                  returnTo="/dashboard"
                />
              </strong>
              {details && <p>{details}</p>}
              {resume && (
                <Link
                  className={styles.link}
                  href={resume}
                  aria-label={`Continue consultation for ${values.pet || "Pet"}`}
                >
                  Continue consultation
                </Link>
              )}
            </>
          );
        }}
      </RailRecords>
      <Link className={styles.link} href={`/${resource}`}>
        View {resource}
      </Link>
    </div>
  );
}

function VeterinarianWorkload({
  appointments,
  loading,
}: {
  appointments: ResourceRecord[];
  loading: boolean;
}) {
  const counts = new Map<string, number>();
  for (const { values } of appointments) {
    const veterinarian = values.doctor?.trim() || "Unassigned";
    counts.set(veterinarian, (counts.get(veterinarian) ?? 0) + 1);
  }
  const workload = Array.from(counts).sort(([first], [second]) =>
    first.localeCompare(second, "en-IN"),
  );

  return (
    <Panel title="Veterinarian workload" headingId="dashboard-workload">
      <p className={styles.caption}>Today’s bookings by veterinarian</p>
      {loading ? (
        <LoadingSkeleton label="Loading workload" />
      ) : workload.length > 0 ? (
        <dl className={styles.items}>
          {workload.map(([veterinarian, count]) => (
            <div className={styles.row} key={veterinarian}>
              <dt>{veterinarian}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <EmptyState title="No bookings today" />
      )}
    </Panel>
  );
}

export function DashboardRail({
  today,
  appointments,
  appointmentsReady,
  appointmentsLoading,
  onStartConsultation,
  onDraftPrescription,
}: {
  today: string;
  appointments: ResourceRecord[];
  appointmentsReady: boolean;
  appointmentsLoading: boolean;
  onStartConsultation: () => void;
  onDraftPrescription: () => void;
}) {
  const { scope } = useWorkspace();
  const appointmentsAccess = useRecordAccess("appointments");
  const notificationAccess = useRecordAccess("notifications");
  const billingAccess = useRecordAccess("billing");
  const consultationAccess = useRecordAccess("consultations");
  const prescriptionAccess = useRecordAccess("prescriptions");
  const role = scope?.kind === "workspace" ? scope.role : undefined;
  const showWaitingRoom =
    appointmentsAccess.read && (appointmentsReady || appointmentsLoading);
  const showWorkload =
    showWaitingRoom &&
    (role === "CLINIC_MANAGER" || role === "ORGANIZATION_ADMIN");
  const showBilling = role === "RECEPTIONIST" && billingAccess.read;
  const showDrafts =
    role === "VETERINARIAN" &&
    (consultationAccess.read || prescriptionAccess.read);
  const showActions = consultationAccess.create || prescriptionAccess.create;

  if (
    !showWaitingRoom &&
    !notificationAccess.read &&
    !showBilling &&
    !showDrafts &&
    !showActions
  )
    return null;

  return (
    <aside
      className={styles.rail}
      aria-label="Clinic queue, notices, and actions"
    >
      {showWaitingRoom && (
        <WaitingRoom
          appointments={appointments}
          today={today}
          loading={appointmentsLoading}
        />
      )}
      {notificationAccess.read && <RecentNotices />}
      {showBilling && <BillingMetadata />}
      {showDrafts && (
        <Panel title="Location drafts" headingId="dashboard-drafts">
          {consultationAccess.read && <DraftRecords resource="consultations" />}
          {prescriptionAccess.read && <DraftRecords resource="prescriptions" />}
        </Panel>
      )}
      {showWorkload && (
        <VeterinarianWorkload
          appointments={appointments}
          loading={appointmentsLoading}
        />
      )}
      {showActions && (
        <Panel title="Quick actions" headingId="dashboard-quick-actions">
          <div className={styles.actions}>
            {consultationAccess.create && (
              <button type="button" onClick={onStartConsultation}>
                <Stethoscope size={17} aria-hidden="true" /> Start consultation
              </button>
            )}
            {prescriptionAccess.create && (
              <button type="button" onClick={onDraftPrescription}>
                <Clipboard size={17} aria-hidden="true" /> Draft prescription
              </button>
            )}
          </div>
        </Panel>
      )}
    </aside>
  );
}
