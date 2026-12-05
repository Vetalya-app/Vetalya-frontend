import type { ResourceId, ResourceRecord } from "@/contracts/records";
import type { RequestScope } from "@/lib/auth/session";
import type { Scenario } from "@/mocks/scenarios";
import { ApiError } from "./api-error";
import { recordService } from "./record-service";

export async function listScopedRecords(
  resource: ResourceId,
  scope: RequestScope,
  scenario: Scenario,
  signal: AbortSignal,
  include?: (record: ResourceRecord) => boolean,
) {
  const records = new Map<string, ResourceRecord>();
  for (let page = 1; ; page += 1) {
    signal.throwIfAborted();
    const result = await recordService.list(
      resource,
      scope,
      { page, pageSize: 100 },
      scenario,
      signal,
    );
    if (result.page !== page) {
      throw new ApiError(
        "The record list returned an unexpected page.",
        502,
        "INVALID_RESPONSE",
      );
    }
    for (const record of result.items) {
      if (!include || include(record)) records.set(record.id, record);
    }
    if (page * result.pageSize >= result.total) return [...records.values()];
    if (!result.items.length) {
      throw new ApiError(
        "The record list is incomplete.",
        502,
        "INVALID_RESPONSE",
      );
    }
  }
}
