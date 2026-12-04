import { ApiError } from "@/lib/api/api-error";

export const scenarioLabels = {
  success: "Success",
  empty: "Empty dataset",
  slow: "Slow response",
  validation: "Validation error",
  unauthorized: "Unauthorized",
  forbidden: "Forbidden",
  missing: "Missing record",
  server: "Server error",
  expired: "Subscription expired",
} as const;

export type Scenario = keyof typeof scenarioLabels;

export async function runScenario(scenario: Scenario, signal?: AbortSignal) {
  signal?.throwIfAborted();
  if (scenario === "slow") {
    await new Promise<void>((resolve, reject) => {
      const abort = () => {
        clearTimeout(timer);
        reject(signal?.reason);
      };
      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", abort);
        resolve();
      }, 1200);
      signal?.addEventListener("abort", abort, { once: true });
    });
  }
  const failures: Partial<Record<Scenario, ApiError>> = {
    unauthorized: new ApiError(
      "Your demo session has expired.",
      401,
      "UNAUTHORIZED",
    ),
    forbidden: new ApiError(
      "This demo role cannot access this resource.",
      403,
      "FORBIDDEN",
    ),
    missing: new ApiError("The record could not be found.", 404, "NOT_FOUND"),
    server: new ApiError(
      "The demo service encountered an error.",
      503,
      "SERVICE_UNAVAILABLE",
      "demo-service-error",
    ),
  };
  const failure = failures[scenario];
  if (failure) throw failure;
}
