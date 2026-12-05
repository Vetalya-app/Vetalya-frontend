import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { RequestScope } from "@/lib/auth/session";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_DATA_MODE", "api");
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://vetalya.example/api/v1");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const scope: RequestScope = {
  kind: "workspace",
  role: "ORGANIZATION_ADMIN",
  organizationId: "clinic/1",
  locationId: "location A",
  subscription: "active",
};

it("translates appointment Pet fields at the scoped legacy HTTP boundary", async () => {
  const record = {
    id: "record/1",
    revision: 3,
    values: { pet: "Maple", status: "Checked in" },
  };
  const wireRecord = {
    ...record,
    values: { patient: "Maple", status: "Checked in" },
  };
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      Response.json({
        items: [wireRecord],
        total: 12,
        page: 2,
        pageSize: 10,
        statuses: ["Checked in"],
      }),
    )
    .mockResolvedValueOnce(Response.json(wireRecord))
    .mockResolvedValueOnce(
      Response.json(
        {
          code: "VALIDATION_FAILED",
          correlationId: "test-validation-id",
          fieldErrors: {
            patient: "Select a Pet.",
            status: "Select a status.",
          },
        },
        { status: 422 },
      ),
    );
  vi.stubGlobal("fetch", fetchMock);
  const { recordService } = await import("@/lib/api/record-service");

  const result = await recordService.list(
    "appointments",
    scope,
    {
      page: 2,
      pageSize: 10,
      search: "demo pet",
      status: "Checked in",
      sort: { field: "pet", direction: "asc" },
    },
    "server",
  );

  const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
  expect(url.pathname).toBe(
    "/api/v1/organizations/clinic%2F1/locations/location%20A/records/appointments",
  );
  expect(Object.fromEntries(url.searchParams)).toEqual({
    page: "2",
    pageSize: "10",
    search: "demo pet",
    status: "Checked in",
    sortField: "patient",
    sortDirection: "asc",
  });
  expect(result.items).toEqual([record]);

  await expect(
    recordService.write(
      "appointments",
      scope,
      {
        kind: "update",
        id: "record/1",
        revision: 2,
        values: record.values,
      },
      "success",
    ),
  ).resolves.toEqual(record);
  expect(fetchMock).toHaveBeenNthCalledWith(
    2,
    "https://vetalya.example/api/v1/organizations/clinic%2F1/locations/location%20A/records/appointments/record%2F1",
    expect.objectContaining({
      method: "PATCH",
      credentials: "include",
    }),
  );
  expect(JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body))).toEqual({
    values: wireRecord.values,
    revision: 2,
  });

  const validation = await recordService
    .write(
      "appointments",
      scope,
      { kind: "create", values: record.values },
      "success",
    )
    .catch((error: unknown) => error);
  expect(validation).toMatchObject({
    status: 422,
    code: "VALIDATION_FAILED",
    correlationId: "test-validation-id",
  });
  expect(validation).toHaveProperty("fieldErrors", {
    pet: "Select a Pet.",
    status: "Select a status.",
  });
});

it("uses the legacy organization-level Pets endpoint and retains its existing Pet field", async () => {
  const record = {
    id: "saved-pet",
    revision: 1,
    values: { pet: "Maple", caregiver: "Fictional pet parent" },
  };
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      Response.json({
        items: [record],
        total: 1,
        page: 1,
        pageSize: 20,
        statuses: [],
      }),
    )
    .mockResolvedValueOnce(Response.json(record, { status: 201 }));
  vi.stubGlobal("fetch", fetchMock);
  const { recordService } = await import("@/lib/api/record-service");

  const result = await recordService.list(
    "pets",
    scope,
    { sort: { field: "pet", direction: "asc" } },
    "success",
  );
  const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
  expect(url.pathname).toBe(
    "/api/v1/organizations/clinic%2F1/records/patients",
  );
  expect(url.searchParams.get("sortField")).toBe("pet");
  expect(result.items).toEqual([record]);

  await expect(
    recordService.write(
      "pets",
      scope,
      { kind: "create", values: record.values },
      "success",
    ),
  ).resolves.toEqual(record);
  expect(fetchMock).toHaveBeenNthCalledWith(
    2,
    "https://vetalya.example/api/v1/organizations/clinic%2F1/records/patients",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ values: record.values }),
    }),
  );
});
