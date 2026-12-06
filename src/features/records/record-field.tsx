import { StatusBadge } from "@/components/ui/structure";
import type { ResourceId, ResourceRecord } from "@/contracts/records";
import { PetName } from "@/features/pets/pet-name";
import {
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { formatAuditTime, formatInr } from "@/lib/formatting/india";
import type { Field } from "./resource-config";

export function recordPetReference(
  resource: ResourceId,
  record: ResourceRecord,
) {
  return {
    petId: resource === "pets" ? record.id : record.values.petId,
    appointmentId: resource === "appointments" ? record.id : undefined,
    consultationId:
      resource === "consultations" ? record.id : record.values.consultationId,
  };
}

export function RecordFieldValue({
  resource,
  record,
  field,
  returnTo,
}: {
  resource: ResourceId;
  record: ResourceRecord;
  field: Field;
  returnTo: string;
}) {
  const value = record.values[field.name] ?? "";
  if (field.name === "pet" && value)
    return (
      <PetName
        name={value}
        {...recordPetReference(resource, record)}
        returnTo={returnTo}
      />
    );
  if (field.name === "status" && value) return <StatusBadge value={value} />;
  if (field.type === "date")
    return isAppointmentDate(value)
      ? formatAppointmentDate(value)
      : field.name === "date"
        ? "Date not assigned"
        : "—";
  if (resource === "appointments" && field.name === "time" && value)
    return formatAppointmentTime(value);
  if (
    field.type === "amount" ||
    ((resource === "admin/plans" || resource === "subscription-plans") &&
      field.name === "price")
  )
    return formatInr(value) || "—";
  if (resource === "admin/audit" && field.name === "time")
    return formatAuditTime(value) || "—";
  return value || "—";
}
