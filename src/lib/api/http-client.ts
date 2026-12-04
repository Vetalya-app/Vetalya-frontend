import type { z } from "zod";
import { opaqueId } from "@/lib/identifiers/opaque-id";
import { apiBaseUrl } from "@/config/data-mode";
import { ApiError, fromProblem } from "./api-error";

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  signal?: AbortSignal;
};

export function createHttpClient({
  baseUrl = apiBaseUrl,
  getAccessToken,
  timeoutMs = 10_000,
}: {
  baseUrl?: string;
  getAccessToken?: (signal: AbortSignal) => Promise<string | undefined>;
  timeoutMs?: number;
} = {}) {
  return async function request<T>(
    path: string,
    schema: z.ZodType<T>,
    { method = "GET", body, signal }: RequestOptions = {},
  ): Promise<T> {
    const correlationId = opaqueId();
    const controller = new AbortController();
    const abort = () => controller.abort(signal?.reason);
    signal?.addEventListener("abort", abort, { once: true });
    if (signal?.aborted) abort();
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    try {
      controller.signal.throwIfAborted();
      const token = await getAccessToken?.(controller.signal);
      const headers: Record<string, string> = {
        Accept: "application/json",
        "X-Correlation-ID": correlationId,
      };
      if (token) headers.Authorization = `Bearer ${token}`;
      if (body !== undefined && !(body instanceof FormData))
        headers["Content-Type"] = "application/json";

      const response = await fetch(`${baseUrl.replace(/\/$/, "")}${path}`, {
        credentials: "include",
        method,
        headers,
        body:
          body === undefined
            ? undefined
            : body instanceof FormData
              ? body
              : JSON.stringify(body),
        signal: controller.signal,
      });

      const payload: unknown = await response.json().catch(() => undefined);
      controller.signal.throwIfAborted();
      const responseId =
        response.headers.get("X-Correlation-ID") ?? correlationId;
      if (!response.ok) throw fromProblem(payload, response.status, responseId);

      const result = schema.safeParse(payload);
      if (!result.success) {
        throw new ApiError(
          "The service returned an invalid response.",
          502,
          "INVALID_RESPONSE",
          responseId,
        );
      }
      return result.data;
    } catch (error) {
      if (signal?.aborted) throw error;
      if (timedOut)
        throw new ApiError(
          "The request timed out.",
          504,
          "REQUEST_TIMEOUT",
          correlationId,
        );
      if (error instanceof ApiError) throw error;
      throw new ApiError(
        "The service could not be reached.",
        503,
        "NETWORK_ERROR",
        correlationId,
      );
    } finally {
      clearTimeout(timeout);
      signal?.removeEventListener("abort", abort);
    }
  };
}
