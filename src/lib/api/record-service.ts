import { z } from "zod";
import { dataMode } from "@/config/data-mode";
import {
  fromLegacyPetFields,
  fromLegacyPetRecord,
  legacyResourceId,
  toLegacyPetField,
  toLegacyPetFields,
} from "@/contracts/legacy-pet-records";
import {
  recordPageSchema,
  recordSchema,
  type ListOptions,
  type RecordPage,
  type RecordWrite,
  type ResourceId,
  type ResourceRecord,
} from "@/contracts/records";
import { resources } from "@/features/records/resource-config";
import { sessionSchema, type RequestScope } from "@/lib/auth/session";
import { createMockRepository } from "@/mocks/repository";
import type { Scenario } from "@/mocks/scenarios";
import { ApiError } from "./api-error";
import { createHttpClient } from "./http-client";

export interface RecordService {
  list(
    resource: ResourceId,
    scope: RequestScope,
    options: ListOptions,
    scenario: Scenario,
    signal?: AbortSignal,
  ): Promise<RecordPage>;
  write(
    resource: ResourceId,
    scope: RequestScope,
    write: RecordWrite,
    scenario: Scenario,
  ): Promise<ResourceRecord>;
}

const request = createHttpClient();
export const fetchSession = (signal?: AbortSignal) =>
  request("/session", sessionSchema, { signal });
export const demoRepository = createMockRepository();

function resourcePath(resource: ResourceId, scope: RequestScope) {
  const segment = encodeURIComponent(
    legacyResourceId(resource).replace(/^admin\//, ""),
  );
  if (scope.kind === "platform") return `/platform/records/${segment}`;
  const org = `/organizations/${encodeURIComponent(scope.organizationId)}`;
  const prefix =
    resources[resource].scope === "location"
      ? `${org}/locations/${encodeURIComponent(scope.locationId)}`
      : org;
  return `${prefix}/records/${segment}`;
}

const httpRecords: RecordService = {
  async list(resource, scope, options, _scenario, signal) {
    const params = new URLSearchParams();
    if (options.page) params.set("page", String(options.page));
    if (options.pageSize) params.set("pageSize", String(options.pageSize));
    if (options.search) params.set("search", options.search);
    if (options.status) params.set("status", options.status);
    if (options.sort) {
      params.set("sortField", toLegacyPetField(resource, options.sort.field));
      params.set("sortDirection", options.sort.direction);
    }
    const page = await request(
      `${resourcePath(resource, scope)}?${params}`,
      recordPageSchema,
      { signal },
    );
    return {
      ...page,
      items: page.items.map((record) => fromLegacyPetRecord(resource, record)),
    };
  },
  async write(resource, scope, write) {
    const path = resourcePath(resource, scope);
    const values = toLegacyPetFields(resource, write.values);
    try {
      const result =
        write.kind === "create"
          ? await request(path, recordSchema, {
              method: "POST",
              body: { values },
            })
          : await request(
              `${path}/${encodeURIComponent(write.id)}`,
              recordSchema,
              {
                method: "PATCH",
                body: { values, revision: write.revision },
              },
            );
      return fromLegacyPetRecord(resource, result);
    } catch (error) {
      if (error instanceof ApiError) {
        const fieldErrors = fromLegacyPetFields(resource, error.fieldErrors);
        if (fieldErrors !== error.fieldErrors) {
          throw new ApiError(
            error.message,
            error.status,
            error.code,
            error.correlationId,
            fieldErrors,
          );
        }
      }
      throw error;
    }
  },
};

export const recordService: RecordService =
  dataMode === "mock" ? demoRepository : httpRecords;

export function uploadWorkspaceFile(
  organizationId: string,
  file: File,
  signal?: AbortSignal,
) {
  const body = new FormData();
  body.append("file", file);
  return request(
    `/organizations/${encodeURIComponent(organizationId)}/files`,
    z.object({ id: z.string().min(1), filename: z.string().min(1) }),
    { method: "POST", body, signal },
  );
}
