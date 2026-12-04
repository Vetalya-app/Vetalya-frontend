import { z } from "zod";
import { dataMode } from "@/config/data-mode";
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
  const segment = encodeURIComponent(resource.replace(/^admin\//, ""));
  if (scope.kind === "platform") return `/platform/records/${segment}`;
  const org = `/organizations/${encodeURIComponent(scope.organizationId)}`;
  const prefix =
    resources[resource].scope === "location"
      ? `${org}/locations/${encodeURIComponent(scope.locationId)}`
      : org;
  return `${prefix}/records/${segment}`;
}

const httpRecords: RecordService = {
  list(resource, scope, options, _scenario, signal) {
    const params = new URLSearchParams();
    if (options.page) params.set("page", String(options.page));
    if (options.pageSize) params.set("pageSize", String(options.pageSize));
    if (options.search) params.set("search", options.search);
    if (options.status) params.set("status", options.status);
    if (options.sort) {
      params.set("sortField", options.sort.field);
      params.set("sortDirection", options.sort.direction);
    }
    return request(
      `${resourcePath(resource, scope)}?${params}`,
      recordPageSchema,
      { signal },
    );
  },
  write(resource, scope, write) {
    const path = resourcePath(resource, scope);
    return write.kind === "create"
      ? request(path, recordSchema, {
          method: "POST",
          body: { values: write.values },
        })
      : request(`${path}/${encodeURIComponent(write.id)}`, recordSchema, {
          method: "PATCH",
          body: { values: write.values, revision: write.revision },
        });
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
