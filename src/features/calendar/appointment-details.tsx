import { DetailDrawer } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/ui/structure";
import type { ResourceRecord } from "@/contracts/records";
import { PetName } from "@/features/pets/pet-name";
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
  return (
    <DetailDrawer title="Appointment details" onClose={onClose}>
      <div className={styles.detailHeader}>
        <h3>
          <PetName
            name={pet}
            petId={record.values.petId}
            returnTo={returnTo}
            appointmentId={record.id}
          />
        </h3>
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
      {onEdit && (
        <div className="actions">
          <button type="button" className="primary" onClick={onEdit}>
            {scheduled ? "Edit appointment" : "Assign date"}
          </button>
        </div>
      )}
    </DetailDrawer>
  );
}
