import type { RecordValues, ResourceId, ResourceRecord } from "./records";

export function legacyResourceId(resource: ResourceId) {
  return resource === "pets" ? "patients" : resource;
}

function hasLegacyPetField(resource: string) {
  return (
    resource === "appointments" ||
    resource === "consultations" ||
    resource === "prescriptions" ||
    resource === "billing"
  );
}

export function toLegacyPetField(resource: ResourceId, field: string) {
  return field === "pet" && hasLegacyPetField(resource) ? "patient" : field;
}

export function toLegacyPetFields(
  resource: ResourceId,
  values: RecordValues,
): RecordValues {
  if (!hasLegacyPetField(resource)) return values;
  const { pet, ...rest } = values;
  return pet === undefined ? values : { ...rest, patient: pet };
}

export function fromLegacyPetFields(
  resource: string,
  values: RecordValues,
): RecordValues {
  if (!hasLegacyPetField(resource)) return values;
  const { patient, ...rest } = values;
  return patient === undefined ? values : { ...rest, pet: rest.pet ?? patient };
}

export function fromLegacyPetRecord(
  resource: string,
  record: ResourceRecord,
): ResourceRecord {
  const values = fromLegacyPetFields(resource, record.values);
  return values === record.values ? record : { ...record, values };
}
