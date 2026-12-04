import { fixtureId } from "./fixture-id";
import { demoSession } from "./fixtures";

const organizationId = "green-paws";
const locationId = "pune-main";
const locationScope = `${organizationId}/${locationId}`;
const clinicScope = { organizationId, locationId };
const patientId = fixtureId("patients", organizationId, 0);
const veterinarianId = fixtureId("team", organizationId, 0);
const caregiverId = "fixture-caregiver-green-paws-1";
const appointmentId = fixtureId("appointments", locationScope, 0);
const invoiceId = fixtureId("billing", locationScope, 0);

type OrganizationScope = { organizationId: string };
type LocationScope = OrganizationScope & { locationId: string };
type ClinicalReference = LocationScope & {
  patientId: string;
  veterinarianId: string;
};

type PlannedWorkflowFixtures = {
  caregivers: Array<
    OrganizationScope & {
      id: string;
      displayName: string;
      patientId: string;
      authorized: boolean;
    }
  >;
  vaccinations: Array<
    ClinicalReference & {
      id: string;
      appointmentId: string;
      status: "scheduled";
    }
  >;
  payments: Array<
    LocationScope & {
      id: string;
      invoiceId: string;
      amountMinor: number;
      currency: "INR";
      status: "recorded";
    }
  >;
  subscriptions: Array<
    OrganizationScope & { id: string; state: "active" | "trial" | "expired" }
  >;
};

/** Linked examples for future workflows. The current front end exposes metadata views for the related records. */
export const plannedWorkflowFixtures: PlannedWorkflowFixtures = {
  caregivers: [
    {
      id: caregiverId,
      organizationId,
      displayName: "Aarav Sharma",
      patientId,
      authorized: true,
    },
  ],
  vaccinations: [
    {
      id: "fixture-vaccination-green-paws-1",
      ...clinicScope,
      patientId,
      veterinarianId,
      appointmentId,
      status: "scheduled",
    },
  ],
  payments: [
    {
      id: "fixture-payment-green-paws-1",
      ...clinicScope,
      invoiceId,
      amountMinor: 50_000,
      currency: "INR",
      status: "recorded",
    },
  ],
  subscriptions: demoSession.memberships.map((membership) => ({
    id: `fixture-subscription-${membership.organizationId}`,
    organizationId: membership.organizationId,
    state: membership.subscription,
  })),
};
