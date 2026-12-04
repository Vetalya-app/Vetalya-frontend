"use client";

import {
  QueryClient,
  QueryClientProvider,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { dataMode } from "@/config/data-mode";
import { canRetry } from "@/lib/api/api-error";
import { demoRepository, fetchSession } from "@/lib/api/record-service";
import {
  getDemoSessionSnapshot,
  subscribeToDemoSession,
  writeDemoSession,
  type DemoWorkspace,
} from "@/lib/auth/demo-session";
import type { Membership, RequestScope } from "@/lib/auth/session";
import type { Role } from "@/lib/permissions/permissions";
import { demoSession } from "@/mocks/fixtures";
import type { Scenario } from "@/mocks/scenarios";

type DemoStatus = "loading" | "signed-out" | "needs-workspace" | "ready";

type WorkspaceContext = {
  isMock: boolean;
  demoStatus: DemoStatus;
  userName?: string;
  userId?: string;
  sessionPending: boolean;
  canSwitchArea: boolean;
  sessionError: Error | null;
  retrySession: () => void;
  scope?: RequestScope;
  scopeKey: string;
  memberships: Membership[];
  membership?: Membership;
  scenario: Scenario;
  setScenario: (scenario: Scenario) => void;
  setRole: (role: Role) => void;
  setOrganization: (organizationId: string) => void;
  setLocation: (locationId: string) => void;
  startDemo: () => Role | undefined;
  chooseDemoWorkspace: (workspace: DemoWorkspace) => Role | undefined;
  endDemo: () => void;
  resetDemo: () => void;
};

const Context = createContext<WorkspaceContext | null>(null);
const pendingDemoSession = () => undefined;

function WorkspaceSession({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const isMock = dataMode === "mock";
  const [apiSelection, setApiSelection] = useState<Partial<DemoWorkspace>>({});
  const localSession = useSyncExternalStore(
    subscribeToDemoSession,
    getDemoSessionSnapshot,
    pendingDemoSession,
  );
  const selection = isMock ? localSession?.workspace : apiSelection;
  const [scenario, setScenario] = useState<Scenario>("success");
  const apiSession = useQuery({
    queryKey: ["session"],
    queryFn: ({ signal }) => fetchSession(signal),
    enabled: !isMock,
  });

  const session = isMock
    ? localSession
      ? demoSession
      : undefined
    : apiSession.isError
      ? undefined
      : apiSession.data;
  const memberships = session?.memberships ?? [];
  const selectedMembership = memberships.find(
    (entry) => entry.organizationId === selection?.organizationId,
  );
  const selectedLocation = selectedMembership?.locations.find(
    (entry) => entry.id === selection?.locationId,
  );
  const membership = selectedMembership ?? memberships[0];
  const location = selectedLocation ?? membership?.locations[0];
  const demoStatus: DemoStatus =
    localSession === undefined
      ? "loading"
      : !localSession
        ? "signed-out"
        : selectedLocation
          ? "ready"
          : "needs-workspace";
  const platformPath = pathname === "/admin" || pathname?.startsWith("/admin/");
  const role = isMock
    ? demoStatus === "ready"
      ? (localSession?.role ?? membership?.role)
      : undefined
    : platformPath
      ? session?.platformRole
      : (membership?.role ?? session?.platformRole);
  const platform = role === "PLATFORM_ADMIN";
  const scope: RequestScope | undefined = platform
    ? { kind: "platform", role }
    : membership && location && role
      ? {
          kind: "workspace",
          role,
          organizationId: membership.organizationId,
          locationId: location.id,
          subscription:
            scenario === "expired" ? "expired" : membership.subscription,
        }
      : undefined;
  const workspaceKey =
    scope?.kind === "workspace"
      ? `${scope.organizationId}/${scope.locationId}/${scope.role}/${scope.subscription}/${scenario}`
      : `${scope?.kind ?? "no-session"}/${scenario}`;

  function clearWorkspaceQueries() {
    void queryClient.cancelQueries({ queryKey: ["records"] });
    queryClient.removeQueries({ queryKey: ["records"], type: "inactive" });
  }

  function startDemo() {
    if (!isMock) return;
    queryClient.clear();
    setScenario("success");
    const firstMembership = demoSession.memberships[0];
    const firstLocation = firstMembership?.locations[0];
    if (
      demoSession.memberships.length === 1 &&
      firstMembership?.locations.length === 1 &&
      firstLocation
    ) {
      writeDemoSession({
        account: "clinic-demo",
        workspace: {
          organizationId: firstMembership.organizationId,
          locationId: firstLocation.id,
        },
      });
      return firstMembership.role;
    }
    writeDemoSession({ account: "clinic-demo" });
  }

  function chooseDemoWorkspace(workspace: DemoWorkspace) {
    if (!isMock || !localSession) return;
    const nextMembership = demoSession.memberships.find(
      (entry) => entry.organizationId === workspace.organizationId,
    );
    if (
      !nextMembership?.locations.some(
        (entry) => entry.id === workspace.locationId,
      )
    )
      return;
    clearWorkspaceQueries();
    writeDemoSession({ ...localSession, workspace });
    return localSession.role ?? nextMembership.role;
  }

  function endDemo() {
    if (!isMock) return;
    void queryClient.cancelQueries();
    queryClient.clear();
    setScenario("success");
    writeDemoSession(null);
  }

  return (
    <Context.Provider
      value={{
        isMock,
        demoStatus,
        userName: session?.user.name,
        userId: session?.user.id,
        sessionPending: !isMock && apiSession.isPending,
        canSwitchArea:
          !isMock && !!session?.platformRole && memberships.length > 0,
        sessionError: isMock ? null : apiSession.error,
        retrySession: () => void apiSession.refetch(),
        scope,
        scopeKey: `${session?.user.id ?? "anonymous"}/${workspaceKey}`,
        memberships,
        membership,
        scenario,
        startDemo,
        chooseDemoWorkspace,
        endDemo,
        setRole: (role) => {
          if (!isMock || !localSession) return;
          clearWorkspaceQueries();
          writeDemoSession({ ...localSession, role });
        },
        setOrganization: (organizationId) => {
          const organization = memberships.find(
            (entry) => entry.organizationId === organizationId,
          );
          const firstLocation = organization?.locations[0];
          if (!firstLocation) return;
          if (isMock)
            chooseDemoWorkspace({
              organizationId,
              locationId: firstLocation.id,
            });
          else {
            clearWorkspaceQueries();
            setApiSelection({ organizationId });
          }
        },
        setLocation: (locationId) => {
          if (!membership?.locations.some((entry) => entry.id === locationId))
            return;
          const next = {
            organizationId: membership.organizationId,
            locationId,
          };
          if (isMock) chooseDemoWorkspace(next);
          else {
            clearWorkspaceQueries();
            setApiSelection(next);
          }
        },
        setScenario: (next) => {
          clearWorkspaceQueries();
          setScenario(next);
        },
        resetDemo: () => {
          if (!isMock) return;
          demoRepository.reset();
          void queryClient.invalidateQueries({ queryKey: ["records"] });
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: canRetry, staleTime: 30_000 },
          mutations: { retry: false },
        },
      }),
  );

  return (
    <QueryClientProvider client={client}>
      <WorkspaceSession>{children}</WorkspaceSession>
    </QueryClientProvider>
  );
}

export function useWorkspace() {
  const context = useContext(Context);
  if (!context) throw new Error("WorkspaceProvider is required.");
  return context;
}
