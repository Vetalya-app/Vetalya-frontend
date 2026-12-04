import { z } from "zod";
import { dataMode } from "@/config/data-mode";
import { roleSchema } from "@/lib/permissions/permissions";

export const demoCredentials = {
  email: "demo@example.com",
  password: "vetalya-demo",
} as const;

const demoWorkspaceSchema = z.object({
  organizationId: z.string(),
  locationId: z.string(),
});

const demoSessionSchema = z.object({
  account: z.literal("clinic-demo"),
  workspace: demoWorkspaceSchema.optional(),
  role: roleSchema.optional(),
});

export type DemoWorkspace = z.infer<typeof demoWorkspaceSchema>;
export type DemoSessionState = z.infer<typeof demoSessionSchema>;

const storageKey = "vetalya-demo-session-v1";
const changeEvent = "vetalya:demo-session";
let memory: DemoSessionState | null = null;
let storageAvailable = true;
let lastValue: string | null | undefined;
let parsedSession: DemoSessionState | null = null;

export function getDemoSessionSnapshot() {
  if (dataMode !== "mock" || typeof window === "undefined") return undefined;
  if (!storageAvailable) return memory;

  try {
    const value = window.sessionStorage.getItem(storageKey);
    if (value !== lastValue) {
      lastValue = value;
      parsedSession = null;
      if (value !== null) {
        const parsed = demoSessionSchema.safeParse(JSON.parse(value));
        if (parsed.success) parsedSession = parsed.data;
      }
    }
    return parsedSession;
  } catch {
    return null;
  }
}

export function writeDemoSession(session: DemoSessionState | null) {
  memory = session;
  try {
    if (session) {
      window.sessionStorage.setItem(storageKey, JSON.stringify(session));
    } else {
      window.sessionStorage.removeItem(storageKey);
    }
  } catch {
    storageAvailable = false;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToDemoSession(listener: () => void) {
  if (dataMode !== "mock") return () => {};
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  window.addEventListener("pageshow", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
    window.removeEventListener("pageshow", listener);
  };
}
