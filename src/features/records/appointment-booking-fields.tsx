"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import { DatePicker } from "@/components/ui/date-picker";
import { FormField } from "@/components/ui/form-field";
import type { RecordValues } from "@/contracts/records";
import {
  appointmentTimeZone,
  formatAppointmentDate,
  formatAppointmentTime,
  isAppointmentDate,
  suggestedAppointmentTimes,
} from "@/lib/formatting/appointment-date";
import styles from "./appointment-booking-fields.module.css";
import { requiresAppointmentDate } from "./record-rules";

export function AppointmentBookingFields({
  form,
  previousValues,
}: {
  form: UseFormReturn<RecordValues>;
  previousValues?: RecordValues;
}) {
  const { control, register, setValue } = form;
  const { errors } = form.formState;
  const [date, time] = useWatch({ control, name: ["date", "time"] });
  const selectedDate = isAppointmentDate(date)
    ? formatAppointmentDate(date)
    : "No date selected";

  return (
    <>
      <FormField label="Date" error={errors.date?.message}>
        {(attributes) => (
          <DatePicker
            {...attributes}
            {...register("date")}
            aria-required={requiresAppointmentDate(previousValues)}
          />
        )}
      </FormField>
      <FormField label="Time" error={errors.time?.message}>
        {(attributes) => (
          <input
            {...attributes}
            {...register("time")}
            type="time"
            step={60}
            aria-required="true"
          />
        )}
      </FormField>
      <FormField label="Suggested time">
        {(attributes) => (
          <select
            {...attributes}
            value={time && suggestedAppointmentTimes.includes(time) ? time : ""}
            onChange={(event) =>
              setValue("time", event.currentTarget.value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          >
            <option value="" disabled>
              Choose a suggested time
            </option>
            {suggestedAppointmentTimes.map((suggestion) => (
              <option key={suggestion} value={suggestion}>
                {formatAppointmentTime(suggestion)}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <div
        className={styles.summary}
        role="status"
        aria-label="Selected appointment slot"
      >
        <strong>Selected appointment slot</strong>
        <span>
          {selectedDate}
          {time ? ` at ${formatAppointmentTime(time)}` : " · No time selected"}
        </span>
        <small>{appointmentTimeZone}</small>
      </div>
    </>
  );
}
