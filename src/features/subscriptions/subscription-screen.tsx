"use client";

import { useState } from "react";
import { PermissionGuard, FeatureGuard } from "@/components/layout/guards";
import { Panel, StatusBadge } from "@/components/ui/structure";
import { RecordsScreen } from "@/features/records/records-screen";
import { useWorkspace } from "@/providers/workspace-provider";

const subscriptionStatus = {
  trial: "Trial",
  active: "Active",
  expired: "Expired",
};

export function SubscriptionScreen() {
  const { scope, isMock } = useWorkspace();
  const [interest, setInterest] = useState<string>();
  if (scope?.kind !== "workspace") return null;

  return (
    <PermissionGuard permission="subscription.read">
      <RecordsScreen
        resource="subscription-plans"
        title="Subscription"
        panelTitle="Plan comparison"
        description="Review the workspace subscription and illustrative plan options."
        recordActions={
          isMock
            ? ({ values }) => (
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
              )
            : undefined
        }
      >
        <Panel title="Current subscription">
          <StatusBadge value={subscriptionStatus[scope.subscription]} />
          {scope.subscription === "trial" && isMock && (
            <p>Six-month pilot · Fictional demo</p>
          )}
        </Panel>
        {interest && (
          <p className="notice" role="status">
            Demo interest recorded for {interest}.
          </p>
        )}
      </RecordsScreen>
    </PermissionGuard>
  );
}
