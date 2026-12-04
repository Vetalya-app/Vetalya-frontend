"use client";

import { useState } from "react";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  RestrictedState,
} from "@/components/ui/feedback";
import { PageHeader, Panel } from "@/components/ui/structure";
import { RecordForm } from "@/features/records/record-form";
import { useRecordAccess, useRecords } from "@/features/records/use-records";
import { resources } from "@/features/records/resource-config";

export function ProfileScreen({
  onboarding = false,
}: {
  onboarding?: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const access = useRecordAccess("profile");
  const query = useRecords("profile", { pageSize: 1 });
  if (!access.read) return <RestrictedState />;
  const profile = query.data?.items[0];
  const canEdit = profile ? access.update : access.create;

  return (
    <>
      <PageHeader
        title={onboarding ? "Clinic onboarding" : "Clinic settings"}
        description={
          onboarding
            ? "Set up the fictional organization profile."
            : resources.profile.description
        }
        action={
          canEdit &&
          query.isSuccess && (
            <button
              type="button"
              className="primary"
              onClick={() => {
                setEditing(true);
                setSaved(false);
              }}
            >
              Edit clinic details
            </button>
          )
        }
      />
      {saved && (
        <p className="notice" role="status">
          Clinic details saved.
        </p>
      )}
      <Panel title="Organization profile">
        {query.isPending ? (
          <LoadingSkeleton />
        ) : query.error ? (
          <ErrorState error={query.error} retry={() => void query.refetch()} />
        ) : profile ? (
          <dl className="details">
            {resources.profile.fields.map(({ name, label }) => (
              <div key={name}>
                <dt>{label}</dt>
                <dd>{profile.values[name] || "—"}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <EmptyState title="No clinic profile" />
        )}
      </Panel>
      {editing && (
        <RecordForm
          resource="profile"
          record={profile}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setSaved(true);
            setEditing(false);
          }}
        />
      )}
    </>
  );
}
