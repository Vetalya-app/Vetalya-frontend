import { afterEach, expect, it, vi } from "vitest";
import type { RequestScope } from "@/lib/auth/session";

afterEach(() => vi.unstubAllEnvs());

const scope: RequestScope = {
  kind: "workspace",
  role: "ORGANIZATION_ADMIN",
  organizationId: "clinic/1",
  locationId: "location A",
  subscription: "active",
};

it("uses the API mode scope, list options, and revisioned patch contract", async () => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_DATA_MODE", "api");
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://vetalya.example/api/v1");
  const record = {
    id: "record/1",
    revision: 3,
    values: { status: "Checked in" },
  };
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      Response.json({
        items: [record],
        total: 12,
        page: 2,
        pageSize: 10,
        statuses: ["Checked in"],
      }),
    )
    .mockResolvedValueOnce(Response.json(record));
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
      sort: { field: "time", direction: "asc" },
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
    sortField: "time",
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
      body: JSON.stringify({ values: record.values, revision: 2 }),
    }),
  );
});
