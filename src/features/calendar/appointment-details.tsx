import Link from "next/link";
import { DetailDrawer } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/ui/structure";
import type { ResourceRecord } from "@/contracts/records";
import { petChartLink } from "@/features/pets/pet-chart-navigation";
import { useRecordAccess } from "@/features/records/use-records";
import {
  appointmentTimeZone,
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import styles from "./calendar.module.css";

export function AppointmentDetails({
  record,
  onClose,
  onEdit,
  returnTo,
}: {
  record: ResourceRecord;
  onClose: () => void;
  onEdit?: () => void;
  returnTo?: string;
}) {
  const {
    pet = "Appointment",
    date,
    time,
    doctor,
    caregiver,
    service,
    status,
  } = record.values;
  const scheduled = isAppointmentDate(date);
  const petAccess = useRecordAccess("pets");
  const petHref =
    petAccess.read &&
    returnTo &&
    petChartLink(record.values.petId, returnTo, { appointmentId: record.id });

  return (
    <DetailDrawer title="Appointment details" onClose={onClose}>
      <div className={styles.detailHeader}>
        <h3>{pet}</h3>
        {status && <StatusBadge value={status} />}
      </div>
      <dl className="details">
        <div>
          <dt>Date</dt>
          <dd>{scheduled ? formatAppointmentDate(date) : "Unscheduled"}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{time ? formatAppointmentTime(time) : "Unspecified"}</dd>
        </div>
        <div>
          <dt>Veterinarian</dt>
          <dd>{doctor || "—"}</dd>
        </div>
        <div>
          <dt>Pet parent</dt>
          <dd>{caregiver || "—"}</dd>
        </div>
        <div>
          <dt>Service</dt>
          <dd>{service || "—"}</dd>
        </div>
        <div>
          <dt>Timezone</dt>
          <dd>{appointmentTimeZone}</dd>
        </div>
      </dl>
      {(petHref || onEdit) && (
        <div className="actions">
          {petHref && (
            <Link className="text-button" href={petHref}>
              Open Pet
            </Link>
          )}
          {onEdit && (
            <button type="button" className="primary" onClick={onEdit}>
              {scheduled ? "Edit appointment" : "Assign date"}
            </button>
          )}
        </div>
      )}
    </DetailDrawer>
  );
}
