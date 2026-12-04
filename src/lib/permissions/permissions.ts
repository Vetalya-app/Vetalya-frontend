import { z } from "zod";

export const roleSchema = z.enum([
  "PLATFORM_ADMIN",
  "ORGANIZATION_ADMIN",
  "CLINIC_MANAGER",
  "VETERINARIAN",
  "RECEPTIONIST",
  "VETERINARY_ASSISTANT",
]);
export type Role = z.infer<typeof roleSchema>;

export const roleLabels: Record<Role, string> = {
  PLATFORM_ADMIN: "Platform admin",
  ORGANIZATION_ADMIN: "Organization admin",
  CLINIC_MANAGER: "Clinic manager",
  VETERINARIAN: "Veterinarian",
  RECEPTIONIST: "Receptionist",
  VETERINARY_ASSISTANT: "Veterinary assistant",
};

const clinicalPermissions = [
  "consultation.read",
  "consultation.create",
  "consultation.update",
  "consultation.finalize",
  "prescription.read",
  "prescription.create",
  "prescription.update",
  "prescription.issue",
  "clinical_record.release",
] as const;
const frontDeskPermissions = [
  "dashboard.read",
  "appointment.read",
  "appointment.create",
  "appointment.update",
  "patient.read",
  "patient.create",
  "patient.update",
  "notification.read",
  "notification.manage",
  "billing.read",
  "billing.manage",
] as const;
const managementPermissions = [
  "staff.read",
  "staff.manage",
  "schedule.read",
  "schedule.manage",
  "service.read",
  "service.manage",
  "profile.read",
  "profile.manage",
  "subscription.read",
  "subscription.manage",
  "verification.submit",
] as const;
const platformPermissions = [
  "platform.read",
  "platform.manage",
  "veterinarian.verify",
  "platform.audit.read",
] as const;
export type Permission =
  | (typeof clinicalPermissions)[number]
  | (typeof frontDeskPermissions)[number]
  | (typeof managementPermissions)[number]
  | (typeof platformPermissions)[number];

const clinicalCommands = [
  "consultation.finalize",
  "prescription.issue",
  "clinical_record.release",
];
const permissions: Record<Role, readonly Permission[]> = {
  PLATFORM_ADMIN: platformPermissions,
  ORGANIZATION_ADMIN: [
    ...clinicalPermissions,
    ...frontDeskPermissions,
    ...managementPermissions,
  ],
  CLINIC_MANAGER: [
    ...clinicalPermissions.filter(
      (permission) => !clinicalCommands.includes(permission),
    ),
    ...frontDeskPermissions,
    ...managementPermissions.filter(
      (permission) => permission !== "subscription.manage",
    ),
  ],
  VETERINARIAN: [
    ...clinicalPermissions,
    "dashboard.read",
    "appointment.read",
    "appointment.create",
    "appointment.update",
    "patient.read",
    "patient.create",
    "patient.update",
    "notification.read",
    "schedule.read",
    "verification.submit",
  ],
  RECEPTIONIST: frontDeskPermissions,
  VETERINARY_ASSISTANT: [
    "dashboard.read",
    "appointment.read",
    "patient.read",
    "notification.read",
    "schedule.read",
  ],
};

export function can(role: Role, permission: Permission) {
  return permissions[role].includes(permission);
}
