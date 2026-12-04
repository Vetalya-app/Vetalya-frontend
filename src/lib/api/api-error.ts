import { z } from "zod";

const problemSchema = z.object({
  status: z.number().optional(),
  code: z.string().optional(),
  title: z.string().optional(),
  detail: z.string().optional(),
  correlationId: z.string().optional(),
  fieldErrors: z.record(z.string(), z.string()).optional(),
});

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
    public readonly correlationId?: string,
    public readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function fromProblem(
  body: unknown,
  status: number,
  correlationId: string,
) {
  const result = problemSchema.safeParse(body);
  const problem = result.success ? result.data : undefined;
  return new ApiError(
    problem?.detail ?? problem?.title ?? "The request could not be completed.",
    status,
    problem?.code ?? "REQUEST_FAILED",
    problem?.correlationId ?? correlationId,
    problem?.fieldErrors,
  );
}

export function canRetry(failureCount: number, error: Error) {
  return (
    failureCount < 1 &&
    error instanceof ApiError &&
    (error.code === "NETWORK_ERROR" ||
      error.code === "REQUEST_TIMEOUT" ||
      [502, 503, 504].includes(error.status))
  );
}
