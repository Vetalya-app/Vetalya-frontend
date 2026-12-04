import { z } from "zod";
import { roleSchema, type Role } from "@/lib/permissions/permissions";

const locationSchema = z.object({
  id: z.string(),
  name: z.string(),
  city: z.string(),
});
const membershipSchema = z.object({
  organizationId: z.string(),
  name: z.string(),
  role: roleSchema,
  locations: z.array(locationSchema).min(1),
  subscription: z.enum(["trial", "active", "expired"]),
});
export const sessionSchema = z.object({
  user: z.object({ id: z.string(), name: z.string() }),
  platformRole: z.literal("PLATFORM_ADMIN").optional(),
  memberships: z.array(membershipSchema),
});
export type Session = z.infer<typeof sessionSchema>;
export type Membership = z.infer<typeof membershipSchema>;
export type RequestScope =
  | { kind: "platform"; role: "PLATFORM_ADMIN" }
  | {
      kind: "workspace";
      role: Role;
      organizationId: string;
      locationId: string;
      subscription: Membership["subscription"];
    };
