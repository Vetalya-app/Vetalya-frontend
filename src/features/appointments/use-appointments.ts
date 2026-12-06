"use client";

import { useAllRecords } from "@/features/records/use-records";

export function useAppointments(enabled = true) {
  return useAllRecords("appointments", enabled);
}
