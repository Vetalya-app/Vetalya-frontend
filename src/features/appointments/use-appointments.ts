"use client";

import { useQuery } from "@tanstack/react-query";
import { recordKey, useRecordAccess } from "@/features/records/use-records";
import { ApiError } from "@/lib/api/api-error";
import { listScopedRecords } from "@/lib/api/record-pages";
import { useWorkspace } from "@/providers/workspace-provider";

export function useAppointments(enabled = true) {
  const { scope, scenario, userId } = useWorkspace();
  const access = useRecordAccess("appointments");

  return useQuery({
    queryKey: [...recordKey("appointments", scope, scenario), userId, "all"],
    enabled: access.read && enabled,
    queryFn: ({ signal }) => {
      if (!scope)
        throw new ApiError("Select a workspace.", 403, "INVALID_SCOPE");
      return listScopedRecords("appointments", scope, scenario, signal);
    },
  });
}
