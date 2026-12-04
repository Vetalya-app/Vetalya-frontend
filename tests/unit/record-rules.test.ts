import { describe, expect, it } from "vitest";
import {
  allowsManagedTransition,
  initialValues,
  isLocked,
  validationErrors,
} from "@/features/records/record-rules";
import { can } from "@/lib/permissions/permissions";

describe("record validation", () => {
  it("trims values for validation and accepts a fictional international phone", () => {
    const values = {
      pet: " Maple ",
      speciesBreed: "Dog / Indie",
      caregiver: "Demo caregiver",
      phone: "+1 202-555-0123",
      status: "Active",
    };

    expect(validationErrors("patients", values)).toEqual({});
    expect(
      validationErrors("patients", { ...values, pet: " ", phone: "123" }),
    ).toEqual({
      pet: expect.any(String),
      phone: expect.any(String),
    });
  });

  it("rejects invalid times and reversed schedule ranges", () => {
    const schedule = {
      ...initialValues("scheduling"),
      doctor: "Dr. Mehta",
      start: "11:00",
      end: "10:30",
    };

    expect(validationErrors("scheduling", schedule)).toEqual({
      end: expect.any(String),
    });
    expect(
      validationErrors("scheduling", { ...schedule, start: "25:00" }),
    ).toHaveProperty("start");
  });

  it("requires valid appointment dates on new bookings without forcing a date onto an older record", () => {
    const timeOnly = {
      ...initialValues("appointments"),
      time: "12:30",
      patient: "Sample pet",
      caregiver: "Sample caregiver",
      doctor: "Dr. Fixture",
      service: "Check-up",
    };
    const scheduled = { ...timeOnly, date: "2028-02-29" };

    expect(validationErrors("appointments", timeOnly)).toHaveProperty("date");
    expect(validationErrors("appointments", scheduled)).toEqual({});
    expect(
      validationErrors("appointments", { ...timeOnly, date: "2027-02-29" }),
    ).toHaveProperty("date");
    expect(
      validationErrors("appointments", { ...timeOnly, date: "0000-01-01" }),
    ).toHaveProperty("date");
    expect(
      validationErrors(
        "appointments",
        { ...timeOnly, status: "Checked in" },
        timeOnly,
      ),
    ).toEqual({});
    expect(
      validationErrors("appointments", timeOnly, scheduled),
    ).toHaveProperty("date");
  });

  it("validates amounts without allowing a negative balance or sub-paise precision", () => {
    const invoice = {
      ...initialValues("billing"),
      invoice: "DEMO-104",
      patient: "Bruno",
    };

    expect(validationErrors("billing", { ...invoice, amount: "0.01" })).toEqual(
      {},
    );
    expect(
      validationErrors("billing", { ...invoice, amount: "-10" }),
    ).toHaveProperty("amount");
    expect(
      validationErrors("billing", { ...invoice, amount: "10.001" }),
    ).toHaveProperty("amount");
  });
});

describe("demo workflow policy", () => {
  it("checks in confirmed and waiting appointments and rejects reverse transitions", () => {
    expect(
      allowsManagedTransition("appointments", undefined, "Confirmed"),
    ).toBe(true);
    expect(
      allowsManagedTransition("appointments", undefined, "Checked in"),
    ).toBe(false);
    expect(
      allowsManagedTransition("appointments", "Confirmed", "Checked in"),
    ).toBe(true);
    expect(
      allowsManagedTransition("appointments", "Waiting", "Checked in"),
    ).toBe(true);
    expect(
      allowsManagedTransition("appointments", "Checked in", "Confirmed"),
    ).toBe(false);
    expect(
      allowsManagedTransition("appointments", "Cancelled", "Checked in"),
    ).toBe(false);
    expect(
      allowsManagedTransition("appointments", "Confirmed", "Cancelled"),
    ).toBe(true);
    expect(
      allowsManagedTransition("appointments", "Checked in", "Cancelled"),
    ).toBe(false);
  });

  it("locks finalized or issued records and leaves clinical drafts editable", () => {
    expect(isLocked("consultations", { status: "Draft" })).toBe(false);
    expect(isLocked("consultations", { status: "Finalized" })).toBe(true);
    expect(isLocked("prescriptions", { status: "Draft" })).toBe(false);
    expect(isLocked("prescriptions", { status: "Issued" })).toBe(true);
    expect(allowsManagedTransition("prescriptions", "Draft", "Issued")).toBe(
      false,
    );
  });

  it("restricts clinical and platform actions to the relevant roles", () => {
    expect(can("RECEPTIONIST", "appointment.create")).toBe(true);
    expect(can("RECEPTIONIST", "consultation.read")).toBe(false);
    expect(can("VETERINARY_ASSISTANT", "appointment.update")).toBe(false);
    expect(can("CLINIC_MANAGER", "prescription.issue")).toBe(false);
    expect(can("VETERINARIAN", "prescription.issue")).toBe(true);
    expect(can("ORGANIZATION_ADMIN", "platform.read")).toBe(false);
    expect(can("PLATFORM_ADMIN", "platform.audit.read")).toBe(true);
    expect(can("PLATFORM_ADMIN", "patient.read")).toBe(false);
  });
});
