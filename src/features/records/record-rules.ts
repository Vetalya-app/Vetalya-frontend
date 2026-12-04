import { z } from "zod";
import type { RecordValues, ResourceId } from "@/contracts/records";
import { isAppointmentDate } from "@/lib/formatting/appointment-date";
import { resources, type Field } from "./resource-config";

function validateField(field: Field, entered: string, previous?: string) {
  const value = entered.trim();
  if (!value)
    return field.optional ? undefined : `Enter ${field.label.toLowerCase()}.`;
  if (value.length > 250) return "Use 250 characters or fewer.";
  if (value === previous) return;
  if (field.options && !field.options.includes(value))
    return "Select a listed option.";
  if (field.type === "email" && !z.string().email().safeParse(value).success)
    return "Enter a valid email address.";
  if (
    field.type === "phone" &&
    !/^\+[1-9]\d{7,14}$|^[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""))
  ) {
    return "Enter an Indian mobile number or an international number beginning with +.";
  }
  if (field.type === "time" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value))
    return "Enter a time in HH:MM format.";
  if (field.type === "date" && !isAppointmentDate(value))
    return "Enter a valid date.";
  if (field.type === "amount" && !/^\d{1,9}(\.\d{1,2})?$/.test(value))
    return "Enter a non-negative amount with up to two decimal places.";
}

export function initialValues(resource: ResourceId, seed?: RecordValues) {
  return Object.fromEntries(
    resources[resource].fields.map((field) => [
      field.name,
      seed?.[field.name] ?? field.options?.[0] ?? "",
    ]),
  );
}

export function requiresAppointmentDate(previous?: RecordValues) {
  return previous === undefined || Boolean(previous.date?.trim());
}

export function validationErrors(
  resource: ResourceId,
  values: RecordValues,
  previous?: RecordValues,
) {
  const errors: Record<string, string> = {};
  for (const field of resources[resource].fields) {
    const message = validateField(
      field,
      values[field.name] ?? "",
      previous?.[field.name],
    );
    if (message) errors[field.name] = message;
  }
  if (
    resource === "appointments" &&
    requiresAppointmentDate(previous) &&
    !values.date?.trim()
  ) {
    errors.date = "Enter a date.";
  }
  if (
    resource === "scheduling" &&
    values.end &&
    values.start &&
    values.end <= values.start
  ) {
    errors.end = "End time must be after the start time.";
  }
  return errors;
}

export function isLocked(resource: ResourceId, values: RecordValues) {
  if (resource === "consultations")
    return !["Draft", "Waiting"].includes(values.status ?? "");
  if (resource === "prescriptions") return values.status !== "Draft";
  return false;
}

export function canCheckIn(status?: string) {
  return status === "Confirmed" || status === "Waiting";
}

export const canCancelAppointment = canCheckIn;

export function allowsManagedTransition(
  resource: ResourceId,
  previous?: string,
  next?: string,
) {
  if (!previous)
    return (
      next ===
      resources[resource].fields.find((field) => field.managed)?.options?.[0]
    );
  if (previous === next) return true;
  return (
    resource === "appointments" &&
    canCheckIn(previous) &&
    (next === "Checked in" || next === "Cancelled")
  );
}
