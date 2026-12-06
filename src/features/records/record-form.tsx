"use client";

import { PetName } from "@/features/pets/pet-name";
import { useRef, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog } from "@/components/ui/dialog";
import { FormField } from "@/components/ui/form-field";
import { StatusBadge } from "@/components/ui/structure";
import { prescriptionDraftFields } from "@/contracts/pet-chart";
import type {
  RecordValues,
  ResourceId,
  ResourceRecord,
} from "@/contracts/records";
import { ApiError } from "@/lib/api/api-error";
import { appointmentToday } from "@/lib/formatting/appointment-date";
import { useWorkspace } from "@/providers/workspace-provider";
import { AppointmentBookingFields } from "./appointment-booking-fields";
import { initialValues, validationErrors } from "./record-rules";
import { recordPetReference } from "./record-field";
import { resources } from "./resource-config";
import { useWriteRecord } from "./use-records";

type PetContext = {
  id: string;
  name: string;
  appointmentId?: string;
  consultationId?: string;
  sourceConsultationId?: string;
};

export function RecordForm({
  resource,
  record,
  defaults,
  petContext,
  returnTo,
  prescriptionHistory,
  onSaveAndDraftPrescription,
  onSaved,
  onClose,
}: {
  resource: ResourceId;
  record?: ResourceRecord;
  defaults?: RecordValues;
  petContext?: PetContext;
  returnTo?: string;
  prescriptionHistory?: ReactNode;
  onSaveAndDraftPrescription?: (record: ResourceRecord) => void;
  onSaved: (record: ResourceRecord) => void;
  onClose: () => void;
}) {
  const config = resources[resource];
  const { isMock } = useWorkspace();
  const mutation = useWriteRecord(resource);
  const submitting = useRef(false);
  const isAppointment = resource === "appointments";
  const petName =
    petContext?.name ?? (record?.values.petId ? record.values.pet : undefined);
  const linkedPrescription =
    isMock &&
    resource === "prescriptions" &&
    !!(petContext || record?.values.petId);
  const fieldValues =
    record?.values ??
    (isAppointment ? { date: appointmentToday(), ...defaults } : defaults);
  const form = useForm<RecordValues>({
    defaultValues: {
      ...initialValues(resource, fieldValues),
      ...(petName === undefined ? {} : { pet: petName }),
      ...(linkedPrescription
        ? Object.fromEntries(
            prescriptionDraftFields.map(({ name }) => [
              name,
              fieldValues?.[name] ?? "",
            ]),
          )
        : {}),
    },
  });
  const { errors, isSubmitting } = form.formState;
  const title = `${record ? "Edit" : "Add"} · ${config.title}`;

  function mapFieldErrors(fieldErrors: Record<string, string>) {
    let mapped = false;
    const fields = linkedPrescription
      ? [
          ...config.fields,
          ...prescriptionDraftFields.map((field) => ({
            ...field,
            managed: false,
          })),
        ]
      : config.fields;
    for (const field of fields) {
      const message = fieldErrors[field.name];
      if (!message || field.managed) continue;
      form.setError(field.name, { message }, { shouldFocus: !mapped });
      mapped = true;
    }
    return mapped;
  }

  const submit = form.handleSubmit(async (values, event) => {
    if (submitting.current) return;
    const draftAfterSave =
      event?.nativeEvent instanceof SubmitEvent &&
      event.nativeEvent.submitter?.getAttribute("value") ===
        "draft-prescription";
    form.clearErrors();
    const validation = validationErrors(resource, values, record?.values);
    if (Object.keys(validation).length) {
      mapFieldErrors(validation);
      return;
    }

    submitting.current = true;
    try {
      const submittedValues = { ...values };
      if (isMock && petContext && !record) {
        submittedValues.petId = petContext.id;
        if (petContext.appointmentId)
          submittedValues.appointmentId = petContext.appointmentId;
        if (petContext.consultationId)
          submittedValues.consultationId = petContext.consultationId;
        if (petContext.sourceConsultationId)
          submittedValues.sourceConsultationId =
            petContext.sourceConsultationId;
      }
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
      if (draftAfterSave && onSaveAndDraftPrescription)
        onSaveAndDraftPrescription(result);
      else onSaved(result);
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
    } finally {
      submitting.current = false;
    }
  });

  return (
    <Dialog title={title} onClose={onClose} busy={isSubmitting}>
      {returnTo && record?.values.pet && (
        <p>
          <PetName
            name={record.values.pet}
            returnTo={returnTo}
            {...recordPetReference(resource, record)}
          />
        </p>
      )}
      <form className="form-grid" noValidate onSubmit={submit}>
        {prescriptionHistory && (
          <div className="form-wide">{prescriptionHistory}</div>
        )}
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
                    readOnly={field.name === "pet" && petName !== undefined}
                  />
                )
              }
            </FormField>
          );
        })}
        {linkedPrescription &&
          prescriptionDraftFields.map(({ name, label }) => (
            <FormField key={name} label={label} error={errors[name]?.message}>
              {(attributes) =>
                name === "instructions" ? (
                  <textarea
                    {...attributes}
                    {...form.register(name)}
                    maxLength={250}
                    rows={3}
                  />
                ) : (
                  <input
                    {...attributes}
                    {...form.register(name)}
                    maxLength={250}
                    autoComplete="off"
                  />
                )
              }
            </FormField>
          ))}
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
          {onSaveAndDraftPrescription && (
            <button
              type="submit"
              value="draft-prescription"
              disabled={isSubmitting}
            >
              Save and draft prescription
            </button>
          )}
        </div>
      </form>
    </Dialog>
  );
}
