import { describe, expect, it } from "vitest";
import { ApiError, canRetry, fromProblem } from "@/lib/api/api-error";

describe("API error normalization", () => {
  it("preserves recognized problem details and field errors", () => {
    const error = fromProblem(
      {
        detail: "Review the patient.",
        code: "VALIDATION_FAILED",
        correlationId: "server-id",
        fieldErrors: { patient: "Select a patient." },
      },
      422,
      "request-id",
    );

    expect(error).toMatchObject({
      status: 422,
      code: "VALIDATION_FAILED",
      message: "Review the patient.",
      correlationId: "server-id",
      fieldErrors: { patient: "Select a patient." },
    });
  });

  it("provides a generic error for malformed problems", () => {
    expect(fromProblem({ status: "bad" }, 502, "request-id")).toMatchObject({
      status: 502,
      code: "REQUEST_FAILED",
      correlationId: "request-id",
      fieldErrors: {},
    });
  });

  it("retries transient query failures once and leaves client errors to the feature", () => {
    const unavailable = new ApiError("Unavailable", 503, "SERVICE_UNAVAILABLE");
    expect(canRetry(0, unavailable)).toBe(true);
    expect(canRetry(1, unavailable)).toBe(false);
    expect(canRetry(0, new ApiError("Forbidden", 403, "FORBIDDEN"))).toBe(
      false,
    );
  });
});
