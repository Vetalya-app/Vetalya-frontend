"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { LoadingSkeleton } from "@/components/ui/feedback";
import { authenticationHref } from "@/lib/auth/workspace-destination";
import { useWorkspace } from "@/providers/workspace-provider";

export function DemoWorkspaceGuard({ children }: { children: ReactNode }) {
  const { isMock, demoStatus } = useWorkspace();
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (
      !isMock ||
      (demoStatus !== "signed-out" && demoStatus !== "needs-workspace")
    )
      return;
    const destination = path + window.location.search + window.location.hash;
    router.replace(
      authenticationHref(
        demoStatus === "signed-out" ? "/login" : "/select-workspace",
        destination,
      ),
    );
  }, [demoStatus, isMock, path, router]);

  if (!isMock) return children;
  if (demoStatus === "ready")
    return <RestorableWorkspace>{children}</RestorableWorkspace>;

  return (
    <main className="login-page" id="main-content">
      <div className="login-card">
        <LoadingSkeleton
          label={
            demoStatus === "loading"
              ? "Checking demo session"
              : demoStatus === "needs-workspace"
                ? "Opening workspace selection"
                : "Opening demo sign in"
          }
        />
      </div>
    </main>
  );
}

function RestorableWorkspace({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const conceal = (event: PageTransitionEvent) => {
      if (event.persisted && content.current) content.current.hidden = true;
    };
    const restore = (event: PageTransitionEvent) => {
      // A restored document may hold queries from a previous demo session.
      if (event.persisted) window.location.reload();
    };
    window.addEventListener("pagehide", conceal);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("pagehide", conceal);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  return <div ref={content}>{children}</div>;
}
