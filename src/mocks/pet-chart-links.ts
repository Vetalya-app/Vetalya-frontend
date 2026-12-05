import {
  isPetId,
  prescriptionDraftFields,
  type PetChartResource,
} from "@/contracts/pet-chart";
import type { RecordValues, ResourceRecord } from "@/contracts/records";
import { resources } from "@/features/records/resource-config";
import { ApiError } from "@/lib/api/api-error";
import { appointmentToday } from "@/lib/formatting/appointment-date";
import { can, type Role } from "@/lib/permissions/permissions";

const sourceRecords = {
  appointments: ["sourceConsultationId", "consultations"],
  consultations: ["appointmentId", "appointments"],
  prescriptions: ["consultationId", "consultations"],
  billing: ["consultationId", "consultations"],
} as const satisfies Record<
  PetChartResource,
  readonly [string, PetChartResource]
>;

type FindRecord = (
  resource: PetChartResource | "pets",
  id: string,
) => ResourceRecord | undefined;

function invalidLink(message: string, fieldErrors: RecordValues = {}) {
  return new ApiError(
    message,
    422,
    "VALIDATION_FAILED",
    undefined,
    fieldErrors,
  );
}

export function linkedPetValues(
  resource: PetChartResource,
  role: Role,
  submitted: RecordValues,
  previous: RecordValues | undefined,
  findRecord: FindRecord,
): RecordValues {
  const [sourceKey, sourceResource] = sourceRecords[resource];
  const petId = previous ? previous.petId : submitted.petId;
  const sourceId = previous ? previous[sourceKey] : submitted[sourceKey];

  if (previous) {
    if (
      (submitted.petId !== undefined && submitted.petId !== petId) ||
      (submitted[sourceKey] !== undefined && submitted[sourceKey] !== sourceId)
    ) {
      throw invalidLink("The Pet and visit links are fixed for this record.");
    }
  } else if (sourceId && !petId) {
    throw invalidLink("Select a Pet for this visit link.");
  }
  if (!petId) return {};

  const metadata: RecordValues = { petId };
  if (previous) {
    if (previous.pet !== undefined) metadata.pet = previous.pet;
    if (previous.recordedDate !== undefined)
      metadata.recordedDate = previous.recordedDate;
  } else {
    const pet =
      isPetId(petId) && can(role, resources.pets.read)
        ? findRecord("pets", petId)
        : undefined;
    if (!pet?.values.pet) {
      const message = "Select a Pet from the active organization.";
      throw invalidLink(message, { pet: message });
    }
    metadata.pet = pet.values.pet;
    if (resource !== "appointments") metadata.recordedDate = appointmentToday();
    if (sourceId) {
      const source = can(role, resources[sourceResource].read)
        ? findRecord(sourceResource, sourceId)
        : undefined;
      if (source?.values.petId !== petId)
        throw invalidLink(
          "Select a visit for this Pet in the active location.",
        );
      if (
        sourceKey === "sourceConsultationId" &&
        source.values.status !== "Finalized"
      )
        throw invalidLink(
          "Select a finalized consultation for this follow-up.",
        );
    }
  }
  if (sourceId) metadata[sourceKey] = sourceId;

  if (resource === "prescriptions") {
    const errors: RecordValues = {};
    for (const { name: field } of prescriptionDraftFields) {
      const value = (submitted[field] ?? previous?.[field])?.trim();
      if (value) metadata[field] = value;
      if (value && value.length > 250)
        errors[field] = "Use 250 characters or fewer.";
    }
    if (Object.keys(errors).length)
      throw invalidLink("Review the highlighted fields.", errors);
  }

  return metadata;
}
