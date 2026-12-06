"use client";

import Link from "next/link";
import {
  Bell,
  CalendarDays,
  Clipboard,
  MapPin,
  PawPrint,
  Plus,
  Stethoscope,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { PermissionGuard } from "@/components/layout/guards";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from "@/components/ui/feedback";
import type { ResourceRecord } from "@/contracts/records";
import { appointmentStatusWrite } from "@/features/appointments/appointment-status";
import { useAppointments } from "@/features/appointments/use-appointments";
import { AppointmentDetails } from "@/features/calendar/appointment-details";
import { PetName } from "@/features/pets/pet-name";
import { includeSavedAppointment } from "@/features/appointments/appointment-filters";
import { useScheduleControls } from "@/features/pets/pet-chart-navigation-state";
import { RecordForm } from "@/features/records/record-form";
import { canCheckIn } from "@/features/records/record-rules";
import {
  useRecordAccess,
  useRecords,
  useWriteRecord,
} from "@/features/records/use-records";
import {
  appointmentClockTime,
  appointmentToday,
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { useWorkspace } from "@/providers/workspace-provider";
import { DashboardSummary } from "./dashboard-summary";
import { TodaySchedule } from "./today-schedule";
import styles from "./dashboard.module.css";

type Editor = {
  resource: "appointments" | "pets" | "consultations" | "prescriptions";
  record?: ResourceRecord;
};

function useClinicClock() {
  const [timestamp, setTimestamp] = useState(Date.now);
  useEffect(() => {
    let timer: number;
    function update() {
      const current = Date.now();
      setTimestamp(current);
      timer = window.setTimeout(update, 60_000 - (current % 60_000));
    }
    update();
    return () => window.clearTimeout(timer);
  }, []);
  return new Date(timestamp);
}

function RecentActivity() {
  const result = useRecords("notifications", { pageSize: 4 });

  return (
    <section className={styles.activity} aria-labelledby="recent-activity">
      <div className={styles.asideHeader}>
        <h2 id="recent-activity">Recent activity</h2>
        <p>Organization notifications</p>
      </div>
      {result.isPending ? (
        <LoadingSkeleton label="Loading activity" />
      ) : result.error ? (
        <ErrorState error={result.error} retry={() => void result.refetch()} />
      ) : result.data.items.length > 0 ? (
        <ul className={styles.activityItems}>
          {result.data.items.map(({ id, values }) => (
            <li key={id}>
              <Bell size={16} aria-hidden="true" />
              <div>
                <strong>{values.title}</strong>
                <p>{values.details}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No recent activity" />
      )}
      <Link className={styles.activityLink} href="/notifications">
        View notifications
      </Link>
    </section>
  );
}

export function DashboardScreen() {
  return (
    <PermissionGuard permission="dashboard.read">
      <ClinicOverview />
    </PermissionGuard>
  );
}

function ClinicOverview() {
  const { membership, scope } = useWorkspace();
  const clock = useClinicClock();
  const today = appointmentToday(clock);
  const now = appointmentClockTime(clock);
  const location =
    scope?.kind === "workspace"
      ? membership?.locations.find((entry) => entry.id === scope.locationId)
      : undefined;
  const [editor, setEditor] = useState<Editor>();
  const [details, setDetails] = useState<ResourceRecord>();
  const [notice, setNotice] = useState<{
    message: ReactNode;
    destination?: { href: string; label: string };
  }>();
  const [scheduleControls, updateSchedule] = useScheduleControls("dashboard");
  const bookingAccess = useRecordAccess("appointments");
  const petAccess = useRecordAccess("pets");
  const consultationAccess = useRecordAccess("consultations");
  const prescriptionAccess = useRecordAccess("prescriptions");
  const notificationAccess = useRecordAccess("notifications");
  const appointments = useAppointments();
  const transition = useWriteRecord("appointments");
  const allRecords = appointments.data ?? [];
  const scheduledToday = allRecords
    .filter(({ values }) => values.date === today)
    .sort((first, second) =>
      (first.values.time ?? "").localeCompare(second.values.time ?? ""),
    );
  const unscheduled = allRecords.filter(
    ({ values }) => !isAppointmentDate(values.date),
  ).length;
  const clinicalActions =
    consultationAccess.create || prescriptionAccess.create;

  function openEditor(next: Editor) {
    setNotice(undefined);
    setDetails(undefined);
    setEditor(next);
  }

  function checkIn(record: ResourceRecord) {
    if (
      !bookingAccess.update ||
      !canCheckIn(record.values.status) ||
      transition.isPending
    )
      return;
    setNotice(undefined);
    transition.mutate(appointmentStatusWrite(record, "Checked in"), {
      onSuccess: () =>
        setNotice({
          message: (
            <>
              <PetName
                name={record.values.pet || "Pet"}
                petId={record.values.petId}
                returnTo="/dashboard"
                appointmentId={record.id}
              />{" "}
              checked in.
            </>
          ),
        }),
    });
  }

  function recordSaved(record: ResourceRecord) {
    setEditor(undefined);
    if (editor?.resource === "appointments") {
      const { date, time } = record.values;
      if (date === today)
        updateSchedule({
          filters: includeSavedAppointment(scheduleControls.filters, record),
          search: "",
        });
      setNotice(
        isAppointmentDate(date)
          ? {
              message: `Appointment saved for ${formatAppointmentDate(date)}${time ? ` at ${formatAppointmentTime(time)}` : ""}.`,
              destination:
                date !== today
                  ? {
                      href: `/calendar?date=${date}&view=day`,
                      label: "View on calendar",
                    }
                  : undefined,
            }
          : { message: "Appointment saved." },
      );
    } else if (editor?.resource === "pets") {
      setNotice({
        message: (
          <>
            <PetName
              name={record.values.pet || "Pet"}
              petId={record.id}
              returnTo="/dashboard"
            />{" "}
            registered.
          </>
        ),
        destination: { href: "/pets", label: "View Pets" },
      });
    } else {
      setNotice({ message: "Record saved." });
    }
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <p className={styles.scope}>
            <MapPin size={15} aria-hidden="true" />
            {[membership?.name, location?.name].filter(Boolean).join(" · ")}
          </p>
          <h1>Clinic overview</h1>
          <p className={styles.date}>
            <CalendarDays size={15} aria-hidden="true" />
            <time dateTime={today}>{formatAppointmentDate(today)}</time>
          </p>
        </div>
        {(bookingAccess.create || petAccess.create) && (
          <div className={styles.headerActions}>
            {bookingAccess.create && (
              <button
                type="button"
                className="primary"
                onClick={() => openEditor({ resource: "appointments" })}
              >
                <Plus size={17} aria-hidden="true" />
                Book appointment
              </button>
            )}
            {petAccess.create && (
              <button
                type="button"
                onClick={() => openEditor({ resource: "pets" })}
              >
                <PawPrint size={16} aria-hidden="true" />
                Register Pet
              </button>
            )}
          </div>
        )}
      </div>
      {notice && (
        <div className={styles.notice} role="status">
          <span>{notice.message}</span>
          {notice.destination && (
            <Link href={notice.destination.href}>
              {notice.destination.label}
            </Link>
          )}
        </div>
      )}
      {bookingAccess.read && appointments.isSuccess && (
        <DashboardSummary
          today={today}
          now={now}
          records={scheduledToday}
          unscheduled={unscheduled}
        />
      )}
      <div className={styles.workspace}>
        {bookingAccess.read && (
          <TodaySchedule
            today={today}
            records={scheduledToday}
            controls={scheduleControls}
            onControls={updateSchedule}
            onOpen={setDetails}
            onCheckIn={bookingAccess.update ? checkIn : undefined}
            pendingId={
              transition.isPending && transition.variables?.kind === "update"
                ? transition.variables.id
                : undefined
            }
            isReady={appointments.isSuccess}
            feedback={
              (appointments.isPending ||
                appointments.error ||
                transition.error) && (
                <>
                  {appointments.isPending && (
                    <LoadingSkeleton label="Loading today’s appointments" />
                  )}
                  {appointments.error && (
                    <ErrorState
                      error={appointments.error}
                      retry={() => void appointments.refetch()}
                    />
                  )}
                  {transition.error && <ErrorState error={transition.error} />}
                </>
              )
            }
          />
        )}
        {(notificationAccess.read || clinicalActions) && (
          <aside
            className={styles.sidebar}
            aria-label="Clinic activity and actions"
          >
            {notificationAccess.read && <RecentActivity />}
            {clinicalActions && (
              <section
                className={styles.clinical}
                aria-labelledby="clinical-actions"
              >
                <h2 id="clinical-actions">Clinical actions</h2>
                {consultationAccess.create && (
                  <button
                    type="button"
                    onClick={() => openEditor({ resource: "consultations" })}
                  >
                    <Stethoscope size={16} aria-hidden="true" />
                    Start consultation
                  </button>
                )}
                {prescriptionAccess.create && (
                  <button
                    type="button"
                    onClick={() => openEditor({ resource: "prescriptions" })}
                  >
                    <Clipboard size={16} aria-hidden="true" />
                    Draft prescription
                  </button>
                )}
              </section>
            )}
          </aside>
        )}
      </div>
      {details && (
        <AppointmentDetails
          record={details}
          returnTo="/dashboard"
          onClose={() => setDetails(undefined)}
          onEdit={
            bookingAccess.update
              ? () => openEditor({ resource: "appointments", record: details })
              : undefined
          }
        />
      )}
      {editor && (
        <RecordForm
          resource={editor.resource}
          returnTo="/dashboard"
          record={editor.record}
          defaults={
            editor.resource === "appointments" ? { date: today } : undefined
          }
          onClose={() => setEditor(undefined)}
          onSaved={recordSaved}
        />
      )}
    </div>
  );
}
