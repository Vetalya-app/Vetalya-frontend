"use client";

import { useSearchParams } from "next/navigation";
import { RecordsScreen } from "@/features/records/records-screen";
import { parseAppointmentListPreset } from "./appointment-list-preset";

export function AppointmentsScreen() {
  const preset = parseAppointmentListPreset(useSearchParams());

  return (
    <RecordsScreen
      key={preset ? JSON.stringify(preset) : "all"}
      resource="appointments"
      appointmentPreset={preset}
    />
  );
}
