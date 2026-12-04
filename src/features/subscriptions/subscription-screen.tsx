"use client";

import { useState } from "react";
import { PermissionGuard, FeatureGuard } from "@/components/layout/guards";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from "@/components/ui/feedback";
import { PageHeader, Panel, StatusBadge } from "@/components/ui/structure";
import { useRecords } from "@/features/records/use-records";
import { formatInr } from "@/lib/formatting/india";
import { useWorkspace } from "@/providers/workspace-provider";

const subscriptionStatus = {
  trial: "Trial",
  active: "Active",
  expired: "Expired",
};

export function SubscriptionScreen() {
  const { scope, isMock } = useWorkspace();
  const [interest, setInterest] = useState<string>();
  const plans = useRecords("subscription-plans");
  if (scope?.kind !== "workspace") return null;

  return (
    <PermissionGuard permission="subscription.read">
      <PageHeader
        title="Subscription"
        description="Review the workspace subscription and illustrative plan options."
      />
      <Panel title="Current subscription">
        <StatusBadge value={subscriptionStatus[scope.subscription]} />
        {scope.subscription === "trial" && isMock && (
          <p>Six-month pilot · Fictional demo</p>
        )}
      </Panel>
      <Panel title="Plan comparison">
        {interest && (
          <p className="notice" role="status">
            Demo interest recorded for {interest}.
          </p>
        )}
        {plans.isPending ? (
          <LoadingSkeleton />
        ) : plans.error ? (
          <ErrorState error={plans.error} retry={() => void plans.refetch()} />
        ) : plans.data.items.length ? (
          <div className="stat-grid">
            {plans.data.items.map(({ id, values }) => (
              <div className="stat-card" key={id}>
                <h3>{values.plan}</h3>
                <strong>{formatInr(values.price ?? "")}</strong>
                <p>
                  Seats {values.seats} · Locations {values.locations}
                </p>
                {isMock && (
                  <PermissionGuard
                    permission="subscription.manage"
                    fallback={<></>}
                  >
                    <FeatureGuard>
                      <button
                        type="button"
                        onClick={() => setInterest(values.plan)}
                      >
                        Select plan
                      </button>
                    </FeatureGuard>
                  </PermissionGuard>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No plans to display" />
        )}
      </Panel>
    </PermissionGuard>
  );
}
