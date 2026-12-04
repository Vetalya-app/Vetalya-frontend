import { WorkspaceSelectionScreen } from "@/features/auth/workspace-selection-screen";
import { parseWorkspaceDestination } from "@/lib/auth/workspace-destination";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { returnTo } = await searchParams;
  return (
    <WorkspaceSelectionScreen returnTo={parseWorkspaceDestination(returnTo)} />
  );
}
