"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import {
  isPetId,
  petChartResources,
  type PetChartRecord,
} from "@/contracts/pet-chart";
import { resources } from "@/features/records/resource-config";
import { recordKey, useRecordAccess } from "@/features/records/use-records";
import { ApiError } from "@/lib/api/api-error";
import { listScopedRecords } from "@/lib/api/record-pages";
import { can } from "@/lib/permissions/permissions";
import { useWorkspace } from "@/providers/workspace-provider";

export function usePetChart(petId: string) {
  const { scope, scenario, userId } = useWorkspace();
  const access = useRecordAccess("pets");
  const pet = useQuery({
    queryKey: [...recordKey("pets", scope, scenario), userId, "chart", petId],
    enabled: access.read && isPetId(petId),
    queryFn: async ({ signal }) => {
      if (scope?.kind !== "workspace") {
        throw new ApiError("Select a workspace.", 403, "INVALID_SCOPE");
      }
      const matching = await listScopedRecords(
        "pets",
        scope,
        scenario,
        signal,
        ({ id }) => id === petId,
      );
      return matching[0] ?? null;
    },
  });

  const readable = petChartResources.filter(
    (resource) =>
      scope?.kind === "workspace" && can(scope.role, resources[resource].read),
  );
  const enabled = access.read && pet.isSuccess && pet.data?.id === petId;
  const feeds = useQueries({
    queries: readable.map((resource) => ({
      queryKey: [
        ...recordKey(resource, scope, scenario),
        userId,
        "chart",
        petId,
      ],
      enabled,
      queryFn: async ({ signal }): Promise<PetChartRecord[]> => {
        if (scope?.kind !== "workspace") {
          throw new ApiError("Select a workspace.", 403, "INVALID_SCOPE");
        }
        const records = await listScopedRecords(
          resource,
          scope,
          scenario,
          signal,
          ({ values }) => values.petId === petId,
        );
        return records.map((record) => ({ resource, record }));
      },
    })),
  });

  return {
    pet,
    history: {
      data: enabled ? feeds.flatMap(({ data }) => data ?? []) : [],
      isPending: enabled && feeds.some(({ isPending }) => isPending),
      error: enabled ? (feeds.find(({ error }) => error)?.error ?? null) : null,
      refetch: () =>
        Promise.all(enabled ? feeds.map(({ refetch }) => refetch()) : []),
    },
  };
}
