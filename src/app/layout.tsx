import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WorkspaceProvider } from "@/providers/workspace-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Vetalya", template: "%s | Vetalya" },
  description: "Veterinary practice management workspace.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <WorkspaceProvider>{children}</WorkspaceProvider>
      </body>
    </html>
  );
}
