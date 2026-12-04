"use client";

import Link from "next/link";
import { PermissionGuard } from "@/components/layout/guards";
import { PageHeader, StatCard } from "@/components/ui/structure";
import type { ResourceId } from "@/contracts/records";
import { resources } from "@/features/records/resource-config";
import { useRecords } from "@/features/records/use-records";

const sections = [
  "admin/organizations",
  "admin/veterinarians",
  "admin/plans",
  "admin/coupons",
  "admin/audit",
] as const;

function AdminSection({ resource }: { resource: ResourceId }) {
  const { data } = useRecords(resource, { pageSize: 1 });
  return (
    <Link href={`/${resource}`} className="stat-link">
      <StatCard label={resources[resource].title} value={data?.total ?? "—"} />
    </Link>
  );
}

export function AdminScreen() {
  return (
    <PermissionGuard permission="platform.read">
      <PageHeader
        title="Platform administration"
        description="Review the platform’s organization, verification, and subscription records."
      />
      <div className="stat-grid">
        {sections.map((resource) => (
          <AdminSection key={resource} resource={resource} />
        ))}
      </div>
    </PermissionGuard>
  );
}
