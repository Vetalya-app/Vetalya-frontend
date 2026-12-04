"use client";

import { useQuery } from "@tanstack/react-query";
import type { ResourceRecord } from "@/contracts/records";
import { recordKey, useRecordAccess } from "@/features/records/use-records";
import { ApiError } from "@/lib/api/api-error";
import { recordService } from "@/lib/api/record-service";
import { useWorkspace } from "@/providers/workspace-provider";

export function useAppointments(enabled = true) {
  const { scope, scenario, userId } = useWorkspace();
  const access = useRecordAccess("appointments");

  return useQuery({
    queryKey: [...recordKey("appointments", scope, scenario), userId, "all"],
    enabled: access.read && enabled,
    queryFn: async ({ signal }) => {
      if (!scope)
        throw new ApiError("Select a workspace.", 403, "INVALID_SCOPE");
      const records = new Map<string, ResourceRecord>();
      let page = 1;
      while (true) {
        const result = await recordService.list(
          "appointments",
          scope,
          { page, pageSize: 100 },
          scenario,
          signal,
        );
        if (result.page !== page) {
          throw new ApiError(
            "The appointment list returned an unexpected page.",
            502,
            "INVALID_RESPONSE",
          );
        }
        for (const record of result.items) records.set(record.id, record);
        if (page * result.pageSize >= result.total)
          return [...records.values()];
        if (!result.items.length) {
          throw new ApiError(
            "The appointment list is incomplete.",
            502,
            "INVALID_RESPONSE",
          );
        }
        page += 1;
      }
    },
  });
}
