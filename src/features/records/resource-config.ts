import type { ResourceId } from "@/contracts/records";
import type { Permission } from "@/lib/permissions/permissions";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "date" | "time" | "amount" | "phone";
  options?: readonly string[];
  optional?: boolean;
  managed?: boolean;
};

type Resource = {
  title: string;
  description: string;
  scope: "location" | "organization" | "platform";
  read: Permission;
  create?: Permission;
  update?: Permission;
  fields: readonly Field[];
};

const field = (name: string, label: string, type?: Field["type"]): Field => ({
  name,
  label,
  type,
});
const status = (...options: string[]): Field => ({
  name: "status",
  label: "Status",
  options,
});
const patient = field("patient", "Patient");
const doctor = field("doctor", "Doctor");
const caregiver = field("caregiver", "Caregiver");

export const resources: Record<ResourceId, Resource> = {
  appointments: {
    title: "Appointments",
    description: "Manage bookings and walk-ins.",
    scope: "location",
    read: "appointment.read",
    create: "appointment.create",
    update: "appointment.update",
    fields: [
      field("time", "Time", "time"),
      { ...field("date", "Date", "date"), optional: true },
      patient,
      caregiver,
      doctor,
      field("service", "Service"),
      {
        ...status("Confirmed", "Waiting", "Checked in", "Cancelled"),
        managed: true,
      },
    ],
  },
  patients: {
    title: "Patients",
    description: "Manage pet profiles and caregiver details.",
    scope: "organization",
    read: "patient.read",
    create: "patient.create",
    update: "patient.update",
    fields: [
      field("pet", "Pet"),
      field("speciesBreed", "Species / breed"),
      caregiver,
      { ...field("phone", "Phone", "phone"), optional: true },
      status("Active", "Inactive"),
    ],
  },
  consultations: {
    title: "Consultations",
    description: "Track fictional encounter metadata.",
    scope: "location",
    read: "consultation.read",
    create: "consultation.create",
    update: "consultation.update",
    fields: [
      patient,
      doctor,
      field("reason", "Reason"),
      { ...status("Draft", "Waiting", "Finalized"), managed: true },
    ],
  },
  prescriptions: {
    title: "Prescriptions",
    description: "Review fictional prescription metadata.",
    scope: "location",
    read: "prescription.read",
    create: "prescription.create",
    update: "prescription.update",
    fields: [
      field("prescriptionId", "Rx ID"),
      patient,
      doctor,
      { ...status("Draft", "Issued"), managed: true },
    ],
  },
  billing: {
    title: "Billing & receipts",
    description: "Track clinic invoice metadata in INR.",
    scope: "location",
    read: "billing.read",
    create: "billing.manage",
    update: "billing.manage",
    fields: [
      field("invoice", "Invoice"),
      patient,
      field("amount", "Amount (₹)", "amount"),
      status("Paid", "Pending"),
    ],
  },
  team: {
    title: "Doctors & staff",
    description: "Manage team membership metadata.",
    scope: "organization",
    read: "staff.read",
    create: "staff.manage",
    update: "staff.manage",
    fields: [
      field("name", "Name"),
      field("role", "Role"),
      field("specialty", "Specialty"),
      status("Active", "Inactive", "Invited"),
    ],
  },
  scheduling: {
    title: "Availability",
    description: "Manage weekly doctor schedules.",
    scope: "location",
    read: "schedule.read",
    create: "schedule.manage",
    update: "schedule.manage",
    fields: [
      doctor,
      {
        name: "day",
        label: "Day",
        options: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
      },
      field("start", "Start", "time"),
      field("end", "End", "time"),
      status("Active", "Inactive"),
    ],
  },
  services: {
    title: "Clinic services",
    description: "Configure appointment types.",
    scope: "organization",
    read: "service.read",
    create: "service.manage",
    update: "service.manage",
    fields: [
      field("service", "Service"),
      field("duration", "Duration"),
      field("price", "Price (₹)", "amount"),
      status("Active", "Inactive"),
    ],
  },
  notifications: {
    title: "Notifications",
    description: "Review clinic updates and reminders.",
    scope: "organization",
    read: "notification.read",
    create: "notification.manage",
    update: "notification.manage",
    fields: [
      field("title", "Title"),
      field("details", "Details"),
      status("Unread", "Read"),
    ],
  },
  profile: {
    title: "Clinic settings",
    description: "Manage the fictional clinic profile.",
    scope: "organization",
    read: "profile.read",
    create: "profile.manage",
    update: "profile.manage",
    fields: [
      field("name", "Clinic name"),
      field("city", "City"),
      field("email", "Email", "email"),
      field("hours", "Operating hours"),
    ],
  },
  verification: {
    title: "Veterinarian verification",
    description: "Submit fictional professional details for manual review.",
    scope: "organization",
    read: "verification.submit",
    create: "verification.submit",
    fields: [
      field("name", "Full name"),
      field("council", "Council"),
      field("registration", "Registration number"),
      field("qualification", "Qualification"),
      { ...status("Pending", "Approved", "Rejected"), managed: true },
    ],
  },
  "admin/organizations": {
    title: "Organizations",
    description: "Manage clinic account metadata.",
    scope: "platform",
    read: "platform.read",
    create: "platform.manage",
    update: "platform.manage",
    fields: [
      field("organization", "Organization"),
      field("city", "City"),
      field("plan", "Plan"),
      status("Active", "Inactive"),
    ],
  },
  "admin/veterinarians": {
    title: "Veterinarian approvals",
    description: "Review fictional professional credentials.",
    scope: "platform",
    read: "platform.read",
    create: "veterinarian.verify",
    update: "veterinarian.verify",
    fields: [
      field("name", "Name"),
      field("council", "Council"),
      field("registration", "Registration"),
      status("Pending", "Approved", "Rejected"),
    ],
  },
  "subscription-plans": {
    title: "Demo plans",
    description: "Review illustrative subscription plans.",
    scope: "organization",
    read: "subscription.read",
    fields: [
      field("plan", "Plan"),
      field("price", "Price (₹)"),
      field("seats", "Seats"),
      field("locations", "Locations"),
      status("Active", "Draft"),
    ],
  },
  "admin/plans": {
    title: "Plans",
    description: "Manage illustrative plan metadata.",
    scope: "platform",
    read: "platform.read",
    create: "platform.manage",
    update: "platform.manage",
    fields: [
      field("plan", "Plan"),
      field("price", "Price (₹)"),
      field("seats", "Seats"),
      field("locations", "Locations"),
      status("Active", "Draft"),
    ],
  },
  "admin/coupons": {
    title: "Coupons",
    description: "Manage fictional discounts.",
    scope: "platform",
    read: "platform.read",
    create: "platform.manage",
    update: "platform.manage",
    fields: [
      field("code", "Code"),
      field("discount", "Discount"),
      field("expiry", "Expiry", "date"),
      status("Active", "Inactive", "Expired"),
    ],
  },
  "admin/audit": {
    title: "Audit history",
    description: "Review the illustrative platform activity log.",
    scope: "platform",
    read: "platform.audit.read",
    fields: [
      field("event", "Event"),
      field("actor", "Actor"),
      field("time", "Time"),
      status("Recorded"),
    ],
  },
};
