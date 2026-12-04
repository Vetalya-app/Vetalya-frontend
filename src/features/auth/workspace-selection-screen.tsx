"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/layout/app-shell";
import { FormField } from "@/components/ui/form-field";
import { LoadingSkeleton } from "@/components/ui/feedback";
import {
  authenticationHref,
  workspaceDestination,
} from "@/lib/auth/workspace-destination";
import { useWorkspace } from "@/providers/workspace-provider";

export function WorkspaceSelectionScreen({ returnTo }: { returnTo?: string }) {
  const {
    isMock,
    demoStatus,
    memberships,
    membership: currentMembership,
    scope,
    chooseDemoWorkspace,
    endDemo,
  } = useWorkspace();
  const router = useRouter();
  const [choice, setChoice] = useState<{
    organizationId: string;
    locationId?: string;
  }>();
  const membership =
    memberships.find(
      (entry) => entry.organizationId === choice?.organizationId,
    ) ?? currentMembership;
  const locationId =
    choice?.locationId ??
    (!choice && scope?.kind === "workspace"
      ? scope.locationId
      : membership?.locations[0]?.id);

  useEffect(() => {
    if (!isMock) router.replace("/dashboard");
    else if (demoStatus === "signed-out")
      router.replace(authenticationHref("/login", returnTo));
  }, [demoStatus, isMock, returnTo, router]);

  if (!isMock || demoStatus === "loading" || demoStatus === "signed-out") {
    return (
      <main className="login-page">
        <div className="login-card">
          <LoadingSkeleton label="Checking demo session" />
        </div>
      </main>
    );
  }

  return (
    <main className="login-page" id="main-content">
      <section className="login-card">
        <Brand />
        <h1>Choose your workspace</h1>
        <p>Select an organization and location for this demo session.</p>
        <form
          className="login-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (!membership || !locationId) return;
            const role = chooseDemoWorkspace({
              organizationId: membership.organizationId,
              locationId,
            });
            if (role) router.replace(workspaceDestination(returnTo, role));
          }}
        >
          <FormField label="Organization">
            {(attributes) => (
              <select
                {...attributes}
                value={membership?.organizationId ?? ""}
                onChange={(event) =>
                  setChoice({ organizationId: event.target.value })
                }
              >
                {memberships.map(({ organizationId, name }) => (
                  <option key={organizationId} value={organizationId}>
                    {name}
                  </option>
                ))}
              </select>
            )}
          </FormField>
          <FormField label="Location">
            {(attributes) => (
              <select
                {...attributes}
                value={locationId ?? ""}
                onChange={(event) => {
                  if (membership)
                    setChoice({
                      organizationId: membership.organizationId,
                      locationId: event.target.value,
                    });
                }}
              >
                {membership?.locations.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            )}
          </FormField>
          <button
            type="submit"
            className="primary"
            disabled={!membership || !locationId}
          >
            Continue to workspace
          </button>
        </form>
        <button
          type="button"
          onClick={() => {
            endDemo();
            router.replace(authenticationHref("/login", returnTo));
          }}
        >
          Log out
        </button>
      </section>
    </main>
  );
}
