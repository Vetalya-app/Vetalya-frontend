"use client";

import Link from "next/link";
import { CalendarDays, MapPin, PawPrint, Plus } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PermissionGuard } from "@/components/layout/guards";
import { ErrorState } from "@/components/ui/feedback";
import { PageHeader } from "@/components/ui/structure";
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
import { nextAppointmentId } from "./dashboard-data";
import { DashboardRail } from "./dashboard-rail";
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

export function DashboardScreen() {
  return (
    <PermissionGuard permission="dashboard.read">
      <ClinicOverview />
    </PermissionGuard>
  );
}

function ClinicOverview() {
  const { membership, scope, userName } = useWorkspace();
  const clock = useClinicClock();
  const today = appointmentToday(clock);
  const now = appointmentClockTime(clock);
  const greeting =
    now < "12:00"
      ? "Good morning"
      : now < "17:00"
        ? "Good afternoon"
        : "Good evening";
  const location =
    scope?.kind === "workspace"
      ? membership?.locations.find((entry) => entry.id === scope.locationId)
      : undefined;
  const [editor, setEditor] = useState<Editor>();
  const [details, setDetails] = useState<ResourceRecord>();
  const detailsTrigger = useRef<HTMLElement | null>(null);
  const editorTrigger = useRef<HTMLElement | null>(null);
  const bookAction = useRef<HTMLButtonElement>(null);
  const [notice, setNotice] = useState<{
    message: ReactNode;
    destination?: { href: string; label: string };
  }>();
  const [scheduleControls, updateSchedule] = useScheduleControls("dashboard");
  const bookingAccess = useRecordAccess("appointments");
  const petAccess = useRecordAccess("pets");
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
  const nextId = nextAppointmentId(scheduledToday, now);

  useEffect(() => {
    if (editor || !editorTrigger.current) return;
    const trigger = editorTrigger.current;
    editorTrigger.current = null;
    if (document.activeElement !== document.body) return;
    if (trigger.isConnected) trigger.focus();
    else bookAction.current?.focus();
  }, [editor]);

  function openDetails(record: ResourceRecord) {
    const activeElement = document.activeElement;
    detailsTrigger.current =
      activeElement instanceof HTMLElement ? activeElement : null;
    setDetails(record);
  }

  function openEditor(next: Editor) {
    const activeElement = document.activeElement;
    editorTrigger.current = next.record
      ? detailsTrigger.current
      : activeElement instanceof HTMLElement
        ? activeElement
        : null;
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
        <PageHeader
          title="Clinic overview"
          description={
            <>
              <span className={styles.greeting}>
                {userName ? `${greeting}, ${userName}` : greeting}
              </span>
              <span className={styles.headerContext}>
                <span>
                  <CalendarDays size={16} aria-hidden="true" />
                  <time dateTime={today}>{formatAppointmentDate(today)}</time>
                </span>
                {location && (
                  <span>
                    <MapPin size={16} aria-hidden="true" />
                    {location.name}
                  </span>
                )}
              </span>
            </>
          }
          action={
            (bookingAccess.create || petAccess.create) && (
              <div className={styles.headerActions}>
                {bookingAccess.create && (
                  <button
                    ref={bookAction}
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
            )
          }
        />
      </div>
      {notice && (
        <div className={`notice ${styles.notice}`} role="status">
          <span>{notice.message}</span>
          {notice.destination && (
            <Link href={notice.destination.href}>
              {notice.destination.label}
            </Link>
          )}
        </div>
      )}
      {bookingAccess.read &&
        (appointments.isSuccess || appointments.isPending) && (
          <DashboardSummary
            today={today}
            records={scheduledToday}
            unscheduled={unscheduled}
            isLoading={appointments.isPending}
          />
        )}
      <div className={styles.workspace}>
        {bookingAccess.read && (
          <TodaySchedule
            today={today}
            now={now}
            nextId={nextId}
            records={scheduledToday}
            controls={scheduleControls}
            onControls={updateSchedule}
            onOpen={openDetails}
            onBook={
              bookingAccess.create
                ? () => openEditor({ resource: "appointments" })
                : undefined
            }
            onCheckIn={bookingAccess.update ? checkIn : undefined}
            pendingId={
              transition.isPending && transition.variables?.kind === "update"
                ? transition.variables.id
                : undefined
            }
            isReady={appointments.isSuccess}
            isLoading={appointments.isPending}
            feedback={
              (appointments.error || transition.error) && (
                <>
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
        <DashboardRail
          today={today}
          appointments={scheduledToday}
          appointmentsReady={appointments.isSuccess}
          appointmentsLoading={appointments.isPending}
          onStartConsultation={() => openEditor({ resource: "consultations" })}
          onDraftPrescription={() => openEditor({ resource: "prescriptions" })}
        />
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
