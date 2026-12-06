"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListOptions, RecordWrite, ResourceId } from "@/contracts/records";
import { ApiError } from "@/lib/api/api-error";
import { recordService } from "@/lib/api/record-service";
import { listScopedRecords } from "@/lib/api/record-pages";
import type { RequestScope } from "@/lib/auth/session";
import { can } from "@/lib/permissions/permissions";
import { useWorkspace } from "@/providers/workspace-provider";
import { resources } from "./resource-config";

export function recordKey(
  resource: ResourceId,
  scope: RequestScope | undefined,
  scenario: string,
) {
  const config = resources[resource];
  const tenant =
    scope?.kind === "workspace" ? scope.organizationId : scope?.kind;
  const location =
    scope?.kind === "workspace" && config.scope === "location"
      ? scope.locationId
      : null;
  return [
    "records",
    resource,
    tenant,
    location,
    scope?.role,
    scenario,
  ] as const;
}

export function useRecordAccess(resource: ResourceId) {
  const { scope } = useWorkspace();
  const config = resources[resource];
  const accessible =
    scope && (config.scope === "platform") === (scope.kind === "platform");
  const writable =
    accessible &&
    (scope.kind === "platform" || scope.subscription !== "expired");
  return {
    read: !!accessible && can(scope.role, config.read),
    create: !!writable && !!config.create && can(scope.role, config.create),
    update: !!writable && !!config.update && can(scope.role, config.update),
  };
}

export function useRecords(
  resource: ResourceId,
  options: ListOptions = {},
  enabled = true,
) {
  const { scope, scenario, userId } = useWorkspace();
  const access = useRecordAccess(resource);
  return useQuery({
    queryKey: [...recordKey(resource, scope, scenario), userId, options],
    queryFn: ({ signal }) => {
      if (!scope)
        throw new ApiError("Select a workspace.", 403, "INVALID_SCOPE");
      return recordService.list(resource, scope, options, scenario, signal);
    },
    enabled: access.read && enabled,
  });
}

export function useAllRecords(resource: ResourceId, enabled = true) {
  const { scope, scenario, userId } = useWorkspace();
  const access = useRecordAccess(resource);
  return useQuery({
    queryKey: [...recordKey(resource, scope, scenario), userId, "all"],
    enabled: access.read && enabled,
    queryFn: ({ signal }) => {
      if (!scope)
        throw new ApiError("Select a workspace.", 403, "INVALID_SCOPE");
      return listScopedRecords(resource, scope, scenario, signal);
    },
  });
}

export function useWriteRecord(resource: ResourceId) {
  const { scope, scenario } = useWorkspace();
  const access = useRecordAccess(resource);
  const client = useQueryClient();

  return useMutation({
    mutationFn: (write: RecordWrite) => {
      if (!scope || !access[write.kind]) {
        throw new ApiError(
          "You cannot change this record in the current workspace.",
          403,
          "FORBIDDEN",
        );
      }
      return recordService.write(resource, scope, write, scenario);
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ["records", resource] });
      if (resource === "admin/plans")
        await client.invalidateQueries({
          queryKey: ["records", "subscription-plans"],
        });
      if (resource === "verification" || resource === "admin/veterinarians") {
        await Promise.all(
          ["verification", "admin/veterinarians", "admin/audit"].map(
            (affected) =>
              client.invalidateQueries({ queryKey: ["records", affected] }),
          ),
        );
      }
    },
    onError: (error) => {
      if (error instanceof ApiError && error.code === "REVISION_CONFLICT") {
        return client.invalidateQueries({ queryKey: ["records", resource] });
      }
    },
  });
}
