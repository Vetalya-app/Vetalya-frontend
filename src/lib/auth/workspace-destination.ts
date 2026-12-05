import { platformNavigation, workspaceNavigation } from "@/config/navigation";
import { can, type Permission, type Role } from "@/lib/permissions/permissions";

const protectedRoutes = new Map<string, Permission>([
  ["/onboarding", "profile.read"],
  ...[...workspaceNavigation, ...platformNavigation].flatMap(({ entries }) =>
    entries.map(({ href, permission }) => [href, permission] as const),
  ),
]);

function pathOf(destination: string) {
  return destination.split(/[?#]/, 1)[0] ?? "";
}

export function parseWorkspaceDestination(
  value: string | string[] | undefined,
) {
  if (typeof value !== "string" || /[\r\n\t]/.test(value)) return undefined;
  const path = pathOf(value);
  if (path === "/patients") return `/pets${value.slice(path.length)}`;
  return protectedRoutes.has(path) ? value : undefined;
}

export function authenticationHref(
  path: "/login" | "/select-workspace",
  destination?: string,
) {
  const safeDestination = parseWorkspaceDestination(destination);
  return safeDestination
    ? `${path}?${new URLSearchParams({ returnTo: safeDestination })}`
    : path;
}

export function workspaceDestination(
  destination: string | undefined,
  role: Role,
) {
  const safeDestination = parseWorkspaceDestination(destination);
  const permission =
    safeDestination && protectedRoutes.get(pathOf(safeDestination));
  if (safeDestination && permission && can(role, permission))
    return safeDestination;
  return role === "PLATFORM_ADMIN" ? "/admin" : "/dashboard";
}
