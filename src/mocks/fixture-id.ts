import type { ResourceId } from "@/contracts/records";

export function fixtureId(resource: ResourceId, scope: string, index: number) {
  return `fixture-${encodeURIComponent(scope)}-${resource.replace("/", "-")}-${index + 1}`;
}
