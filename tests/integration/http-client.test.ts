import { expect, it, vi } from "vitest";
import { z } from "zod";
import { createHttpClient } from "@/lib/api/http-client";

const schema = z.object({ id: z.string() });
const baseUrl = "https://vetalya.example/api/v1/";

it("adds correlation and auth headers and parses the typed response", async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValue(Response.json({ id: "demo-id" }));
  vi.stubGlobal("fetch", fetchMock);
  const request = createHttpClient({
    baseUrl,
    getAccessToken: async () => "fictional-token",
  });

  await expect(
    request("/records", schema, { method: "POST", body: { name: "Demo" } }),
  ).resolves.toEqual({
    id: "demo-id",
  });
  expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
    "https://vetalya.example/api/v1/records",
    expect.objectContaining({
      credentials: "include",
      method: "POST",
      headers: expect.objectContaining({
        Authorization: "Bearer fictional-token",
        "Content-Type": "application/json",
        "X-Correlation-ID": expect.any(String),
      }),
      body: JSON.stringify({ name: "Demo" }),
    }),
  );
});

it("rejects a response that fails its runtime contract", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>().mockResolvedValue(Response.json({ id: 123 })),
  );
  const request = createHttpClient({ baseUrl });

  await expect(request("/records", schema)).rejects.toMatchObject({
    status: 502,
    code: "INVALID_RESPONSE",
  });
});

it("uses multipart form data without setting a fixed content type", async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValue(Response.json({ id: "demo-id" }));
  vi.stubGlobal("fetch", fetchMock);
  const request = createHttpClient({ baseUrl });
  const form = new FormData();
  form.append("file", new File(["Fictional"], "demo.txt"));

  await request("/files", schema, { method: "POST", body: form });

  expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({ body: form });
  expect(fetchMock.mock.calls[0]?.[1]?.headers).not.toHaveProperty(
    "Content-Type",
  );
});

it("reports a timeout without retrying a write", async () => {
  const fetchMock = vi.fn<typeof fetch>(
    (_url, options) =>
      new Promise((_resolve, reject) => {
        options?.signal?.addEventListener(
          "abort",
          () => reject(options.signal?.reason),
          { once: true },
        );
      }),
  );
  vi.stubGlobal("fetch", fetchMock);
  const request = createHttpClient({ baseUrl, timeoutMs: 10 });

  await expect(
    request("/records", schema, { method: "POST" }),
  ).rejects.toMatchObject({
    status: 504,
    code: "REQUEST_TIMEOUT",
  });
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("propagates cancellation from the caller before contacting the API", async () => {
  const fetchMock = vi.fn<typeof fetch>();
  vi.stubGlobal("fetch", fetchMock);
  const controller = new AbortController();
  controller.abort();
  const request = createHttpClient({ baseUrl });

  await expect(
    request("/records", schema, { signal: controller.signal }),
  ).rejects.toMatchObject({ name: "AbortError" });
  expect(fetchMock).not.toHaveBeenCalled();
});
