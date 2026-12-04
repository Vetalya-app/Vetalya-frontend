"use client";

import { useForm } from "react-hook-form";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog } from "@/components/ui/dialog";
import { FormField } from "@/components/ui/form-field";
import { StatusBadge } from "@/components/ui/structure";
import type {
  RecordValues,
  ResourceId,
  ResourceRecord,
} from "@/contracts/records";
import { ApiError } from "@/lib/api/api-error";
import { appointmentToday } from "@/lib/formatting/appointment-date";
import { AppointmentBookingFields } from "./appointment-booking-fields";
import { initialValues, validationErrors } from "./record-rules";
import { resources } from "./resource-config";
import { useWriteRecord } from "./use-records";

export function RecordForm({
  resource,
  record,
  defaults,
  onSaved,
  onClose,
}: {
  resource: ResourceId;
  record?: ResourceRecord;
  defaults?: RecordValues;
  onSaved: (record: ResourceRecord) => void;
  onClose: () => void;
}) {
  const config = resources[resource];
  const mutation = useWriteRecord(resource);
  const isAppointment = resource === "appointments";
  const fieldValues =
    record?.values ??
    (isAppointment ? { date: appointmentToday(), ...defaults } : defaults);
  const form = useForm<RecordValues>({
    defaultValues: initialValues(resource, fieldValues),
  });
  const { errors, isSubmitting } = form.formState;
  const title = `${record ? "Edit" : "Add"} · ${config.title}`;

  function mapFieldErrors(fieldErrors: Record<string, string>) {
    let mapped = false;
    for (const field of config.fields) {
      const message = fieldErrors[field.name];
      if (!message || field.managed) continue;
      form.setError(field.name, { message }, { shouldFocus: !mapped });
      mapped = true;
    }
    return mapped;
  }

  const submit = form.handleSubmit(async (values) => {
    form.clearErrors();
    const validation = validationErrors(resource, values, record?.values);
    if (Object.keys(validation).length) {
      mapFieldErrors(validation);
      return;
    }

    try {
      const submittedValues = { ...values };
      if (isAppointment && !submittedValues.date?.trim())
        delete submittedValues.date;
      const result = await mutation.mutateAsync(
        record
          ? {
              kind: "update",
              id: record.id,
              revision: record.revision,
              values: submittedValues,
            }
          : { kind: "create", values: submittedValues },
      );
      onSaved(result);
    } catch (error) {
      if (error instanceof ApiError) {
        mapFieldErrors(error.fieldErrors);
        form.setError("root", {
          message: error.correlationId
            ? `${error.message} Reference ${error.correlationId}.`
            : error.message,
        });
      } else {
        form.setError("root", { message: "The record could not be saved." });
      }
    }
  });

  return (
    <Dialog title={title} onClose={onClose} busy={isSubmitting}>
      <form className="form-grid" noValidate onSubmit={submit}>
        {isAppointment && (
          <AppointmentBookingFields
            form={form}
            previousValues={record?.values}
          />
        )}
        {config.fields.map((field) => {
          if (isAppointment && (field.name === "date" || field.name === "time"))
            return null;
          const value = fieldValues?.[field.name];
          if (field.managed)
            return (
              <div className="form-field" key={field.name}>
                <span className="field-label">{field.label}</span>
                <div>
                  <StatusBadge value={value ?? field.options?.[0] ?? ""} />
                </div>
                <input type="hidden" {...form.register(field.name)} />
              </div>
            );
          return (
            <FormField
              key={field.name}
              label={field.label}
              error={errors[field.name]?.message}
            >
              {(attributes) =>
                field.options ? (
                  <select
                    {...attributes}
                    {...form.register(field.name)}
                    aria-required={!field.optional}
                  >
                    {value && !field.options.includes(value) && (
                      <option value={value}>{value}</option>
                    )}
                    {field.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                ) : field.type === "date" ? (
                  <DatePicker
                    {...attributes}
                    {...form.register(field.name)}
                    aria-required={!field.optional}
                  />
                ) : (
                  <input
                    {...attributes}
                    {...form.register(field.name)}
                    aria-required={!field.optional}
                    type={
                      field.type === "phone"
                        ? "tel"
                        : field.type === "amount"
                          ? "text"
                          : (field.type ?? "text")
                    }
                    inputMode={field.type === "amount" ? "decimal" : undefined}
                    maxLength={250}
                    autoComplete="off"
                  />
                )
              }
            </FormField>
          );
        })}
        {resource === "prescriptions" && (
          <p className="banner form-wide">DRAFT — NOT VALID FOR DISPENSING</p>
        )}
        {errors.root?.message && (
          <p className="field-error form-wide" role="alert">
            {errors.root.message}
          </p>
        )}
        <div className="actions form-wide">
          <button type="button" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="primary" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : "Save record"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
