"use client";

import { Bell, ChevronRight, LogOut, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ConfirmationDialog, Dialog } from "@/components/ui/dialog";
import {
  ErrorState,
  LoadingSkeleton,
  RestrictedState,
} from "@/components/ui/feedback";
import {
  pageLabels,
  platformNavigation,
  workspaceNavigation,
} from "@/config/navigation";
import { DemoWorkspaceGuard } from "@/features/auth/demo-workspace-guard";
import { PetChartNavigationProvider } from "@/features/pets/pet-chart-navigation-state";
import { useRecords } from "@/features/records/use-records";
import { isPetChartPath } from "@/lib/auth/workspace-destination";
import { can, roleLabels, roleSchema } from "@/lib/permissions/permissions";
import { scenarioLabels, type Scenario } from "@/mocks/scenarios";
import { useWorkspace } from "@/providers/workspace-provider";

export function Brand({ href = "/" }: { href?: string } = {}) {
  return (
    <Link className="brand" href={href}>
      <Image src="/logo.png" alt="" width={42} height={42} priority />
      <span>
        Vetalya<small>Every Pet. Health. Always.</small>
      </span>
    </Link>
  );
}

export function OrganizationSwitcher() {
  const { memberships, membership, setOrganization } = useWorkspace();
  return (
    <label className="switcher">
      <span>Organization</span>
      <select
        value={membership?.organizationId ?? ""}
        onChange={(event) => setOrganization(event.target.value)}
      >
        {memberships.map(({ organizationId, name }) => (
          <option key={organizationId} value={organizationId}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function LocationSwitcher() {
  const { scope, membership, setLocation } = useWorkspace();
  if (scope?.kind !== "workspace") return null;
  return (
    <label className="switcher">
      <span>Location</span>
      <select
        value={scope.locationId}
        onChange={(event) => setLocation(event.target.value)}
      >
        {membership?.locations.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Breadcrumbs({ path }: { path: string }) {
  const label =
    pageLabels[path] ??
    (isPetChartPath(path)
      ? "Pet chart"
      : path === "/onboarding"
        ? "Clinic onboarding"
        : "Workspace");
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <span>{path.startsWith("/admin") ? "Platform" : "Workspace"}</span>
      <ChevronRight size={15} aria-hidden="true" />
      <span aria-current="page">{label}</span>
    </nav>
  );
}

export function Sidebar({
  path,
  onNavigate,
}: {
  path: string;
  onNavigate?: () => void;
}) {
  const { scope, membership, isMock, canSwitchArea } = useWorkspace();
  const profile = useRecords("profile", { pageSize: 1 });
  const groups =
    scope?.kind === "platform" ? platformNavigation : workspaceNavigation;
  const profileName = profile.data?.items[0]?.values.name;
  return (
    <>
      <Brand href={scope?.kind === "platform" ? "/admin" : "/"} />
      {scope?.kind === "workspace" && (
        <div className="scope-selectors">
          {profileName && profileName !== membership?.name && (
            <div className="scope-name">{profileName}</div>
          )}
          <OrganizationSwitcher />
          <LocationSwitcher />
        </div>
      )}
      <nav className="side-navigation" aria-label="Main navigation">
        {groups.map(({ label, entries }) => {
          const visible = entries.filter(
            ({ permission }) => scope && can(scope.role, permission),
          );
          return (
            visible.length > 0 && (
              <section key={label}>
                <p>{label}</p>
                {visible.map(({ href, label: text, icon: Icon }) => (
                  <Link
                    href={href}
                    key={href}
                    onClick={onNavigate}
                    aria-current={
                      path === href
                        ? "page"
                        : href === "/pets" && isPetChartPath(path)
                          ? "location"
                          : undefined
                    }
                  >
                    <Icon size={17} aria-hidden="true" />
                    {text}
                  </Link>
                ))}
              </section>
            )
          );
        })}
      </nav>
      {canSwitchArea && (
        <div className="side-footer">
          <Link
            href={scope?.kind === "platform" ? "/dashboard" : "/admin"}
            onClick={onNavigate}
          >
            {scope?.kind === "platform"
              ? "Clinic workspace"
              : "Platform workspace"}
          </Link>
        </div>
      )}
      {isMock && !onNavigate && (
        <div className="side-footer">
          <LogoutButton className="sidebar-logout" />
        </div>
      )}
    </>
  );
}

function LogoutButton({ className }: { className: string }) {
  const { endDemo } = useWorkspace();
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        endDemo();
        router.replace("/login");
      }}
    >
      <LogOut size={17} aria-hidden="true" />
      Log out
    </button>
  );
}

export function Header({ path, onOpen }: { path: string; onOpen: () => void }) {
  const { scope, isMock, setRole, userName } = useWorkspace();
  const router = useRouter();
  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn menu-toggle"
        aria-label="Open navigation"
        onClick={onOpen}
      >
        <Menu size={22} />
      </button>
      <Breadcrumbs path={path} />
      <div
        className={
          isMock ? "header-actions demo-header-actions" : "header-actions"
        }
      >
        {scope && can(scope.role, "notification.read") && (
          <Link
            className="icon-btn notification-shortcut"
            href="/notifications"
            aria-label="Notifications"
          >
            <Bell size={19} />
          </Link>
        )}
        {isMock && (
          <select
            aria-label="Demo role"
            value={scope?.role ?? "ORGANIZATION_ADMIN"}
            onChange={(event) => {
              const role = roleSchema.parse(event.target.value);
              setRole(role);
              if (role === "PLATFORM_ADMIN" && !path.startsWith("/admin"))
                router.push("/admin");
              if (role !== "PLATFORM_ADMIN" && path.startsWith("/admin"))
                router.push("/dashboard");
            }}
          >
            {roleSchema.options.map((role) => (
              <option key={role} value={role}>
                {roleLabels[role]}
              </option>
            ))}
          </select>
        )}
        {userName && (
          <span className="avatar" aria-label={userName}>
            {userName
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")}
          </span>
        )}
        {isMock && <LogoutButton className="mobile-logout" />}
      </div>
    </header>
  );
}

export function AppShell(props: { children: ReactNode; platform?: boolean }) {
  return (
    <DemoWorkspaceGuard>
      <WorkspaceShell {...props} />
    </DemoWorkspaceGuard>
  );
}

function WorkspaceShell({
  children,
  platform = false,
}: {
  children: ReactNode;
  platform?: boolean;
}) {
  const path = usePathname();
  const workspace = useWorkspace();
  const [mobileRoute, setMobileRoute] = useState<string>();
  const [showReset, setShowReset] = useState(false);
  const [notice, setNotice] = useState("");
  const expired =
    workspace.scope?.kind === "workspace" &&
    workspace.scope.subscription === "expired";

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <aside className="sidebar">
        <Sidebar path={path} />
      </aside>
      {mobileRoute === path && (
        <Dialog title="Navigation" onClose={() => setMobileRoute(undefined)}>
          <div className="mobile-sidebar">
            <Sidebar path={path} onNavigate={() => setMobileRoute(undefined)} />
          </div>
        </Dialog>
      )}
      <div className="shell-body">
        <Header path={path} onOpen={() => setMobileRoute(path)} />
        <main className="content" id="main-content" tabIndex={-1}>
          {workspace.isMock && (
            <div className="demo-bar">
              <div>
                <strong>Demo workspace</strong>
                <span>Fictional data · No backend connected</span>
              </div>
              <div className="actions">
                <select
                  aria-label="Demo scenario"
                  value={workspace.scenario}
                  onChange={(event) =>
                    workspace.setScenario(event.target.value as Scenario)
                  }
                >
                  {Object.entries(scenarioLabels).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setShowReset(true)}
                >
                  Reset demo data
                </button>
              </div>
            </div>
          )}
          {expired && (
            <p className="banner" role="status">
              Subscription expired. This workspace is read-only.
            </p>
          )}
          {notice && <p role="status">{notice}</p>}
          {workspace.sessionPending ? (
            <LoadingSkeleton label="Loading workspace" />
          ) : workspace.sessionError ? (
            <ErrorState
              error={workspace.sessionError}
              retry={workspace.retrySession}
            />
          ) : !workspace.scope ||
            platform !== (workspace.scope.kind === "platform") ? (
            <RestrictedState />
          ) : (
            <PetChartNavigationProvider key={workspace.scopeKey}>
              <div key={path}>{children}</div>
            </PetChartNavigationProvider>
          )}
        </main>
      </div>
      {showReset && (
        <ConfirmationDialog
          title="Reset demo data?"
          confirmLabel="Reset demo data"
          onClose={() => setShowReset(false)}
          onConfirm={() => {
            workspace.resetDemo();
            setShowReset(false);
            setNotice("Demo data was reset.");
          }}
        >
          Restore fictional fixtures across all demo organizations and remove
          demo edits.
        </ConfirmationDialog>
      )}
    </div>
  );
}
