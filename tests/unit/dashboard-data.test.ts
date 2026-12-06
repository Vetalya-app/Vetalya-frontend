import { describe, expect, it } from "vitest";
import type { ResourceRecord } from "@/contracts/records";
import {
  dashboardSummaryCounts,
  nextAppointmentId,
} from "@/features/dashboard/dashboard-data";

function appointment(id: string, status: string, time: string): ResourceRecord {
  return { id, revision: 1, values: { status, time } };
}

describe("dashboard schedule", () => {
  it("counts every booking today and keeps unscheduled bookings separate", () => {
    const today = [
      appointment("past", "Confirmed", "08:45"),
      appointment("waiting", "Waiting", "09:00"),
      appointment("checked-in", "Checked in", "09:15"),
      appointment("cancelled", "Cancelled", "09:30"),
      appointment("older-booking", "", ""),
    ];

    expect(dashboardSummaryCounts(today, 2)).toEqual({
      today: 5,
      waiting: 1,
      checkedIn: 1,
      unscheduled: 2,
    });
    expect(dashboardSummaryCounts([], 2)).toEqual({
      today: 0,
      waiting: 0,
      checkedIn: 0,
      unscheduled: 2,
    });
  });

  it("highlights the earliest valid Confirmed booking at or after the current clinic minute", () => {
    const today = [
      appointment("later", "Confirmed", "11:30"),
      appointment("past", "Confirmed", "09:29"),
      appointment("cancelled", "Cancelled", "09:30"),
      appointment("waiting", "Waiting", "09:30"),
      appointment("now", "Confirmed", "09:30"),
      appointment("invalid", "Confirmed", "9:31"),
    ];

    expect(nextAppointmentId(today, "09:30")).toBe("now");
    expect(nextAppointmentId(today, "09:31")).toBe("later");
    expect(nextAppointmentId(today, "11:31")).toBeUndefined();
  });
});
