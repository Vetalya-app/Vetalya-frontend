import { z } from "zod";

export const resourceIds = [
  "appointments",
  "patients",
  "consultations",
  "prescriptions",
  "billing",
  "team",
  "scheduling",
  "services",
  "notifications",
  "profile",
  "verification",
  "subscription-plans",
  "admin/organizations",
  "admin/veterinarians",
  "admin/plans",
  "admin/coupons",
  "admin/audit",
] as const;

export type ResourceId = (typeof resourceIds)[number];
export const valuesSchema = z.record(z.string(), z.string());
export type RecordValues = z.infer<typeof valuesSchema>;

export const recordSchema = z.object({
  id: z.string().min(1),
  revision: z.number().int().positive(),
  values: valuesSchema,
});

export const recordPageSchema = z.object({
  items: z.array(recordSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  statuses: z.array(z.string()),
});

export type ResourceRecord = z.infer<typeof recordSchema>;
export type RecordPage = z.infer<typeof recordPageSchema>;
export type ListOptions = {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  sort?: { field: string; direction: "asc" | "desc" };
};
export type RecordWrite = { values: RecordValues } & (
  { kind: "create" } | { kind: "update"; id: string; revision: number }
);
