import { describe, expect, it } from "vitest";
import {
  calendarDays,
  moveCalendar,
} from "@/features/calendar/calendar-period";
import {
  appointmentToday,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";

describe("appointment calendar dates", () => {
  it("uses the clinic date across the Kolkata midnight boundary", () => {
    expect(appointmentToday(new Date("2026-12-16T18:29:59Z"))).toBe(
      "2026-12-16",
    );
    expect(appointmentToday(new Date("2026-12-16T18:30:00Z"))).toBe(
      "2026-12-17",
    );
  });

  it("clamps month navigation to the last day of the destination month", () => {
    expect(moveCalendar("2028-01-31", "month", 1)).toBe("2028-02-29");
    expect(moveCalendar("2027-01-31", "month", 1)).toBe("2027-02-28");
  });

  it("keeps Monday weeks and safely handles the last supported year", () => {
    expect(calendarDays("2027-01-01", "week")).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
      "2027-01-03",
    ]);
    const month = calendarDays("9999-12-01", "month");
    expect(month.every(isAppointmentDate)).toBe(true);
    expect(month.at(-1)).toBe("9999-12-31");
    expect(isAppointmentDate(moveCalendar("9999-12-01", "month", 1))).toBe(
      false,
    );
  });
});
