import { legacyResourceId } from "@/contracts/legacy-pet-records";
import type { ResourceId } from "@/contracts/records";

export function fixtureId(resource: ResourceId, scope: string, index: number) {
  // The persisted identifiers predate the Pet terminology migration.
  const segment = legacyResourceId(resource).replace("/", "-");
  return `fixture-${encodeURIComponent(scope)}-${segment}-${index + 1}`;
}
