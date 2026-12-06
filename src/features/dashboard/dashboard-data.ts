import type { ResourceRecord } from "@/contracts/records";
import { isAppointmentTime } from "@/lib/formatting/appointment-date";

export function dashboardSummaryCounts(
  scheduledToday: ResourceRecord[],
  unscheduled: number,
) {
  return {
    today: scheduledToday.length,
    waiting: scheduledToday.filter(({ values }) => values.status === "Waiting")
      .length,
    checkedIn: scheduledToday.filter(
      ({ values }) => values.status === "Checked in",
    ).length,
    unscheduled,
  };
}

export function nextAppointmentId(appointments: ResourceRecord[], now: string) {
  let next: { id: string; time: string } | undefined;

  for (const { id, values } of appointments) {
    const { status, time } = values;
    if (
      status === "Confirmed" &&
      isAppointmentTime(time) &&
      time >= now &&
      (!next || time < next.time)
    )
      next = { id, time };
  }

  return next?.id;
}
