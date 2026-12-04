"use client";

import type { ReactNode } from "react";
import { RestrictedState } from "@/components/ui/feedback";
import { can, type Permission } from "@/lib/permissions/permissions";
import { useWorkspace } from "@/providers/workspace-provider";

export function PermissionGuard({
  permission,
  children,
  fallback,
}: {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { scope } = useWorkspace();
  return scope && can(scope.role, permission)
    ? children
    : (fallback ?? <RestrictedState />);
}

export function FeatureGuard({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { scope } = useWorkspace();
  return scope?.kind === "workspace" && scope.subscription !== "expired"
    ? children
    : (fallback ?? null);
}
