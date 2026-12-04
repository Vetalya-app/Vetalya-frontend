"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ApiError } from "@/lib/api/api-error";

export function LoadingSkeleton({
  label = "Loading records",
}: {
  label?: string;
}) {
  return (
    <div className="feedback" role="status">
      <span>{label}…</span>
      <div className="skeleton" aria-hidden="true" />
    </div>
  );
}

export function EmptyState({
  title = "No matching records",
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div className="feedback">
      <strong>{title}</strong>
      {children && <p>{children}</p>}
    </div>
  );
}

export function RestrictedState({ children }: { children?: ReactNode }) {
  return (
    <div className="feedback">
      <h2>Access denied</h2>
      <p>
        {children ?? "Your current role cannot access this workspace view."}
      </p>
    </div>
  );
}

export function ErrorState({
  error,
  retry,
}: {
  error: Error;
  retry?: () => void;
}) {
  const apiError = error instanceof ApiError ? error : undefined;
  const status = apiError?.status;
  const title =
    status === 401
      ? "Session expired"
      : status === 403
        ? "Access denied"
        : status === 404
          ? "Record unavailable"
          : "Service unavailable";
  return (
    <div className="feedback error-state" role="alert">
      <strong>{title}</strong>
      <p>
        {apiError?.message ?? "Something went wrong while loading this view."}
      </p>
      {apiError?.correlationId && <p>Reference {apiError.correlationId}</p>}
      {status === 401 ? (
        <Link className="button" href="/login">
          Go to sign in
        </Link>
      ) : (
        retry && (
          <button type="button" onClick={retry}>
            Try again
          </button>
        )
      )}
    </div>
  );
}
