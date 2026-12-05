"use client";

import { useSearchParams } from "next/navigation";
import { RecordsScreen } from "@/features/records/records-screen";
import { parseAppointmentListPreset } from "./appointment-list-preset";

export function AppointmentsScreen() {
  const params = useSearchParams();
  const preset = parseAppointmentListPreset(params);

  return (
    <RecordsScreen
      key={preset ? JSON.stringify(preset) : "all"}
      resource="appointments"
      appointmentPreset={preset}
      returnTo={params.size ? `/appointments?${params}` : "/appointments"}
    />
  );
}
