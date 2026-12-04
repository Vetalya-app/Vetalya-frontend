import { LoginScreen } from "@/features/auth/login-screen";
import { parseWorkspaceDestination } from "@/lib/auth/workspace-destination";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { returnTo } = await searchParams;
  return <LoginScreen returnTo={parseWorkspaceDestination(returnTo)} />;
}
