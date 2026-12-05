import { describe, expect, it } from "vitest";
import type { RequestScope } from "@/lib/auth/session";
import { createMockRepository } from "@/mocks/repository";
import { plannedWorkflowFixtures } from "@/mocks/workflow-fixtures";

describe("workflow examples", () => {
  it("links planned clinical and billing examples to matching scoped demo records", async () => {
    const repository = createMockRepository();
    const [vaccination] = plannedWorkflowFixtures.vaccinations;
    const [caregiver] = plannedWorkflowFixtures.caregivers;
    const [payment] = plannedWorkflowFixtures.payments;
    if (!vaccination || !caregiver || !payment)
      throw new Error("Required fictional fixture is missing.");
    const scope: RequestScope = {
      kind: "workspace",
      role: "ORGANIZATION_ADMIN",
      subscription: "trial",
      organizationId: vaccination.organizationId,
      locationId: vaccination.locationId,
    };
    const [pets, doctors, appointments, invoices] = await Promise.all([
      repository.list("pets", scope),
      repository.list("team", scope),
      repository.list("appointments", scope),
      repository.list("billing", scope),
    ]);

    const pet = pets.items.find(({ id }) => id === vaccination.petId);
    const veterinarian = doctors.items.find(
      ({ id }) => id === vaccination.veterinarianId,
    );
    const appointment = appointments.items.find(
      ({ id }) => id === vaccination.appointmentId,
    );
    const invoice = invoices.items.find(({ id }) => id === payment.invoiceId);
    expect(pet?.id).toBe(caregiver.petId);
    expect(pet?.values.caregiver).toBe(caregiver.displayName);
    expect(appointment?.values.pet).toBe(pet?.values.pet);
    expect(appointment?.values.doctor).toBe(veterinarian?.values.name);
    expect(invoice?.values.status).toBe("Paid");
    expect(Number(invoice?.values.amount) * 100).toBe(payment.amountMinor);
  });
});
