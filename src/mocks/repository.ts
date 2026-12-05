import { z } from "zod";
import {
  fromLegacyPetRecord,
  legacyResourceId,
} from "@/contracts/legacy-pet-records";
import { isPetChartResource } from "@/contracts/pet-chart";
import {
  recordSchema,
  type ListOptions,
  type RecordPage,
  type RecordWrite,
  type ResourceId,
  type ResourceRecord,
} from "@/contracts/records";
import { resources } from "@/features/records/resource-config";
import {
  allowsManagedTransition,
  isLocked,
  validationErrors,
} from "@/features/records/record-rules";
import { opaqueId } from "@/lib/identifiers/opaque-id";
import { ApiError } from "@/lib/api/api-error";
import type { RequestScope } from "@/lib/auth/session";
import {
  appointmentToday,
  shiftAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { can } from "@/lib/permissions/permissions";
import {
  appointmentFixtureDayOffsets,
  demoSession,
  primaryFixtures,
  secondaryFixtures,
} from "./fixtures";
import { fixtureId } from "./fixture-id";
import { linkedPetValues } from "./pet-chart-links";
import { runScenario, type Scenario } from "./scenarios";

const storageKey = "vetalya-demo-v3";
const snapshotSchema = z.record(z.string(), z.array(recordSchema));
const legacySchema = z.object({
  data: z.record(z.string(), z.array(z.array(z.string()))).optional(),
  profile: z.record(z.string(), z.string()).optional(),
});
type Snapshot = z.infer<typeof snapshotSchema>;

function defaultScope(resource: ResourceId) {
  const { scope } = resources[resource];
  if (scope === "platform") return "platform";
  return scope === "organization" ? "green-paws" : "green-paws/pune-main";
}

function scopeId(resource: ResourceId, scope: RequestScope) {
  if (scope.kind === "platform") return "platform";
  return resources[resource].scope === "organization"
    ? scope.organizationId
    : `${scope.organizationId}/${scope.locationId}`;
}

function seed(resource: ResourceId, scope: string): ResourceRecord[] {
  const values =
    scope === defaultScope(resource)
      ? primaryFixtures[resource]
      : ["solo-practice", "solo-practice/mumbai-main"].includes(scope)
        ? (secondaryFixtures[resource] ?? [])
        : [];
  const offsets =
    resource === "appointments"
      ? appointmentFixtureDayOffsets[scope]
      : undefined;
  const today = offsets ? appointmentToday() : undefined;
  return values.map((values, index) => {
    const offset = offsets?.[index];
    return {
      id: fixtureId(resource, scope, index),
      revision: 1,
      values:
        !today || offset == null || values.date
          ? values
          : {
              ...values,
              date: shiftAppointmentDate(today, offset),
            },
    };
  });
}

function scopedRows(
  resource: ResourceId,
  scope: RequestScope,
  snapshot: Snapshot,
) {
  const scoped = scopeId(resource, scope);
  return snapshot[`${scoped}:${resource}`] ?? seed(resource, scoped);
}

function readJson(storage: Storage, key: string): unknown {
  try {
    return JSON.parse(storage.getItem(key) ?? "null");
  } catch {
    return undefined;
  }
}

function migrate(storage: Storage): Snapshot {
  const v2 = snapshotSchema.safeParse(readJson(storage, "vetalya-demo-v2"));
  if (v2.success) {
    const snapshot: Snapshot = {};
    for (const [key, records] of Object.entries(v2.data)) {
      const resource = key.slice(key.lastIndexOf(":") + 1);
      const canonicalKey =
        resource === "patients" ? key.replace(/patients$/, "pets") : key;
      if (key !== canonicalKey && canonicalKey in v2.data) continue;
      snapshot[canonicalKey] = records.map((record) =>
        fromLegacyPetRecord(resource, record),
      );
    }
    return snapshot;
  }

  const old = legacySchema.safeParse(readJson(storage, "vetalya-demo-v1"));
  if (!old.success) return {};
  const snapshot: Snapshot = {};

  for (const resource of Object.keys(resources) as ResourceId[]) {
    const fields =
      resource === "appointments"
        ? resources[resource].fields.filter((field) => field.name !== "date")
        : resources[resource].fields;
    const legacyResource = legacyResourceId(resource);
    const rows = old.data.data?.[legacyResource];
    if (rows) {
      snapshot[`${defaultScope(resource)}:${resource}`] = rows
        .filter((row) => row.length === fields.length)
        .map((row, index) => ({
          id: `legacy-${legacyResource.replace("/", "-")}-${index + 1}`,
          revision: 1,
          values: Object.fromEntries(
            fields.map((field, position) => {
              const value = row[position] ?? "";
              return [
                field.name,
                field.type === "time" ? value.padStart(5, "0") : value,
              ];
            }),
          ),
        }));
    }
  }

  if (old.data.profile) {
    const profile = seed("profile", "green-paws")[0];
    if (profile)
      snapshot["green-paws:profile"] = [
        { ...profile, values: { ...profile.values, ...old.data.profile } },
      ];
  }
  return snapshot;
}

function authorize(
  resource: ResourceId,
  scope: RequestScope,
  operation: "read" | "create" | "update",
  scenario: Scenario,
) {
  const config = resources[resource];
  const permission = config[operation];

  if (
    (config.scope === "platform") !== (scope.kind === "platform") ||
    !permission ||
    !can(scope.role, permission)
  ) {
    throw new ApiError(
      "Your demo role cannot perform this action.",
      403,
      "FORBIDDEN",
    );
  }

  if (scope.kind === "workspace") {
    const membership = demoSession.memberships.find(
      (entry) => entry.organizationId === scope.organizationId,
    );
    if (
      !membership?.locations.some(
        (location) => location.id === scope.locationId,
      )
    ) {
      throw new ApiError(
        "This workspace is unavailable.",
        403,
        "INVALID_SCOPE",
      );
    }
    if (
      operation !== "read" &&
      (scope.subscription === "expired" || scenario === "expired")
    ) {
      throw new ApiError(
        "This workspace is read-only while its subscription is expired.",
        403,
        "SUBSCRIPTION_EXPIRED",
      );
    }
  }
}

export function demoStorage() {
  try {
    return typeof window === "undefined" ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}

export function createMockRepository(
  storage: Storage | undefined = demoStorage(),
) {
  let memory: Snapshot | undefined;
  let resetVersion = 0;
  let storageAvailable = !!storage;
  const readSnapshot = () => {
    if (storage && storageAvailable) {
      const current = snapshotSchema.safeParse(readJson(storage, storageKey));
      if (current.success) return current.data;
      return memory ?? migrate(storage);
    }
    return memory ?? {};
  };
  const commit = (snapshot: Snapshot) => {
    memory = snapshot;
    if (storage && storageAvailable) {
      try {
        storage.setItem(storageKey, JSON.stringify(snapshot));
      } catch {
        storageAvailable = false;
      }
    }
  };

  return {
    reset() {
      // Keep the legacy source for recovery while preventing it from being re-imported.
      resetVersion += 1;
      commit({});
    },
    async list(
      resource: ResourceId,
      scope: RequestScope,
      options: ListOptions = {},
      scenario: Scenario = "success",
      signal?: AbortSignal,
    ): Promise<RecordPage> {
      authorize(resource, scope, "read", scenario);
      await runScenario(scenario, signal);
      const snapshot = readSnapshot();
      const rows =
        scenario === "empty"
          ? []
          : resource === "subscription-plans"
            ? (snapshot["platform:admin/plans"] ??
              seed("admin/plans", "platform"))
            : scopedRows(resource, scope, snapshot);
      const statuses = [
        ...new Set(
          rows.flatMap((row) => (row.values.status ? [row.values.status] : [])),
        ),
      ];
      const search = options.search?.trim().toLowerCase();
      const filtered = rows.filter(
        ({ values }) =>
          (!options.status || values.status === options.status) &&
          (!search ||
            Object.values(values).some((value) =>
              value.toLowerCase().includes(search),
            )),
      );
      const sort = options.sort;
      if (sort)
        filtered.sort(
          (left, right) =>
            (left.values[sort.field] ?? "").localeCompare(
              right.values[sort.field] ?? "",
              "en-IN",
              { numeric: true },
            ) * (sort.direction === "asc" ? 1 : -1),
        );
      const page = Math.max(1, options.page ?? 1);
      const pageSize = Math.min(100, Math.max(1, options.pageSize ?? 20));
      return {
        items: filtered.slice((page - 1) * pageSize, page * pageSize),
        total: filtered.length,
        page,
        pageSize,
        statuses,
      };
    },
    async write(
      resource: ResourceId,
      scope: RequestScope,
      write: RecordWrite,
      scenario: Scenario = "success",
    ): Promise<ResourceRecord> {
      authorize(resource, scope, write.kind, scenario);
      const version = resetVersion;
      await runScenario(scenario);
      if (version !== resetVersion) {
        throw new ApiError(
          "Demo data was reset. Reopen the record and try again.",
          409,
          "DEMO_RESET",
        );
      }

      const config = resources[resource];
      const scoped = scopeId(resource, scope);
      const key = `${scoped}:${resource}`;
      const snapshot = readSnapshot();
      const records = scopedRows(resource, scope, snapshot);
      const existing =
        write.kind === "update"
          ? records.find(({ id }) => id === write.id)
          : undefined;
      if (write.kind === "update") {
        if (!existing)
          throw new ApiError(
            "The record could not be found.",
            404,
            "NOT_FOUND",
          );
        if (existing.revision !== write.revision)
          throw new ApiError(
            "This record changed. Reopen it and try again.",
            409,
            "REVISION_CONFLICT",
          );
        if (isLocked(resource, existing.values))
          throw new ApiError(
            "This clinical record is read-only.",
            409,
            "CLINICAL_RECORD_LOCKED",
          );
      }

      const updateValues =
        resource === "appointments" && existing
          ? { ...existing.values, ...write.values }
          : write.values;
      const values = Object.fromEntries(
        config.fields.map(({ name }) => [
          name,
          updateValues[name]?.trim() ?? "",
        ]),
      );
      if (scope.kind === "workspace" && isPetChartResource(resource)) {
        Object.assign(
          values,
          linkedPetValues(
            resource,
            scope.role,
            write.values,
            existing?.values,
            (relatedResource, id) =>
              scopedRows(relatedResource, scope, snapshot).find(
                (record) => record.id === id,
              ),
          ),
        );
      }
      if (resource === "appointments" && !values.date) delete values.date;
      const errors = validationErrors(resource, values, existing?.values);
      const managedStatus = config.fields.find(
        (field) => field.name === "status" && field.managed,
      );
      if (
        managedStatus &&
        !allowsManagedTransition(
          resource,
          existing?.values.status,
          values.status,
        )
      ) {
        errors.status = "This status change is unavailable.";
      }
      const firstField = config.fields[0];
      if (scenario === "validation" && firstField)
        errors[firstField.name] =
          "This field was rejected by the demo service.";
      if (Object.keys(errors).length) {
        throw new ApiError(
          "Review the highlighted fields.",
          422,
          "VALIDATION_FAILED",
          undefined,
          errors,
        );
      }

      const saved = {
        id: existing?.id ?? opaqueId(),
        revision: (existing?.revision ?? 0) + 1,
        values,
      };
      snapshot[key] = existing
        ? records.map((record) => (record.id === existing.id ? saved : record))
        : [...records, saved];

      if (resource === "verification") {
        const reviewKey = "platform:admin/veterinarians";
        const review =
          snapshot[reviewKey] ?? seed("admin/veterinarians", "platform");
        const { name = "", council = "", registration = "" } = values;
        snapshot[reviewKey] = [
          ...review,
          {
            ...saved,
            values: { name, council, registration, status: "Pending" },
          },
        ];
      }

      if (
        resource === "admin/veterinarians" &&
        existing &&
        existing.values.status !== values.status
      ) {
        const auditKey = "platform:admin/audit";
        const audit = snapshot[auditKey] ?? seed("admin/audit", "platform");
        snapshot[auditKey] = [
          ...audit,
          {
            id: opaqueId(),
            revision: 1,
            values: {
              event: `Verification for ${existing.values.registration}: ${existing.values.status} → ${values.status}`,
              actor: "Demo platform admin",
              time: new Date().toISOString(),
              status: "Recorded",
            },
          },
        ];
        for (const membership of demoSession.memberships) {
          const verificationKey = `${membership.organizationId}:verification`;
          const submissions = snapshot[verificationKey];
          if (submissions?.some((item) => item.id === saved.id)) {
            snapshot[verificationKey] = submissions.map((item) =>
              item.id === saved.id
                ? {
                    ...item,
                    revision: item.revision + 1,
                    values: {
                      ...item.values,
                      status: values.status ?? "Pending",
                    },
                  }
                : item,
            );
          }
        }
      }

      commit(snapshot);
      return saved;
    },
  };
}
