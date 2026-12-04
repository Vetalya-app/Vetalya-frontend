"use client";

import { ErrorState } from "@/components/ui/feedback";

export default function RouteError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="content">
      <h1>Unexpected error</h1>
      <ErrorState error={error} retry={reset} />
    </main>
  );
}
