import type { ResourceRecord } from "./records";

export const petChartResources = [
  "appointments",
  "consultations",
  "prescriptions",
  "billing",
] as const;

export type PetChartResource = (typeof petChartResources)[number];
export type PetChartRecord = {
  resource: PetChartResource;
  record: ResourceRecord;
};

export const prescriptionDraftFields = [
  { name: "medication", label: "Medication" },
  { name: "dose", label: "Dose" },
  { name: "instructions", label: "Instructions" },
] as const;

export function isPetChartResource(value: string): value is PetChartResource {
  return petChartResources.some((resource) => resource === value);
}

export function isPetId(value?: string): value is string {
  return !!value && /^[A-Za-z0-9_-]{1,128}$/.test(value);
}

export function getPetChartHref(petId?: string) {
  return isPetId(petId) ? `/pets/${petId}` : undefined;
}
