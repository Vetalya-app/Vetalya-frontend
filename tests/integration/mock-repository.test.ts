// @vitest-environment jsdom
import { expect, it } from "vitest";
import { initialValues } from "@/features/records/record-rules";
import type { RequestScope } from "@/lib/auth/session";
import { createMockRepository } from "@/mocks/repository";

const main = {
  kind: "workspace",
  organizationId: "green-paws",
  locationId: "pune-main",
  role: "ORGANIZATION_ADMIN",
  subscription: "trial",
} as const satisfies RequestScope;
const solo = {
  ...main,
  organizationId: "solo-practice",
  locationId: "mumbai-main",
} as const;
const platform = {
  kind: "platform",
  role: "PLATFORM_ADMIN",
} as const satisfies RequestScope;
const pet = {
  ...initialValues("pets"),
  pet: "Maple",
  speciesBreed: "Dog / Indie",
  caregiver: "Demo caregiver",
};

it("isolates fixture identities and keeps writes inside the selected organization", async () => {
  const repository = createMockRepository(newStorage());
  const green = await repository.list("pets", main);
  const mumbai = await repository.list("pets", solo);
  expect(
    green.items.find(({ values }) => values.pet === "Bruno"),
  ).toMatchObject({
    id: "fixture-green-paws-patients-1",
  });
  expect(mumbai.items.map(({ values }) => values.pet)).toEqual(["Pepper"]);

  const foreign = green.items[0]!;
  await expect(
    repository.write("pets", solo, {
      kind: "update",
      id: foreign.id,
      revision: foreign.revision,
      values: pet,
    }),
  ).rejects.toMatchObject({
    status: 404,
    code: "NOT_FOUND",
  });
  await repository.write("pets", solo, { kind: "create", values: pet });
  await expect(
    repository.list("pets", main, { search: "Maple" }),
  ).resolves.toMatchObject({ total: 0 });
  await expect(
    repository.list("pets", solo, { search: "Maple" }),
  ).resolves.toMatchObject({ total: 1 });
});

it("uses the location when listing appointments and applies search, sort and pagination", async () => {
  const repository = createMockRepository(newStorage());
  const primary = await repository.list("appointments", main, {
    status: "Confirmed",
    sort: { field: "time", direction: "desc" },
    pageSize: 1,
  });

  expect(primary).toMatchObject({
    total: 2,
    pageSize: 1,
    items: [{ values: { time: "11:00" } }],
  });
  await expect(
    repository.list("appointments", { ...main, locationId: "pune-east" }),
  ).resolves.toMatchObject({ total: 0 });
  await expect(
    repository.list("pets", { ...main, locationId: "mumbai-main" }),
  ).rejects.toMatchObject({ status: 403, code: "INVALID_SCOPE" });
});

it("blocks unauthorized writes and retains reads under subscription expiry", async () => {
  const repository = createMockRepository(newStorage());
  await expect(
    repository.write(
      "pets",
      { ...main, role: "VETERINARY_ASSISTANT" },
      { kind: "create", values: pet },
    ),
  ).rejects.toMatchObject({ status: 403, code: "FORBIDDEN" });
  await expect(
    repository.list("pets", main, {}, "expired"),
  ).resolves.toMatchObject({ total: expect.any(Number) });
  await expect(
    repository.write("pets", main, { kind: "create", values: pet }, "expired"),
  ).rejects.toMatchObject({ status: 403, code: "SUBSCRIPTION_EXPIRED" });
  await expect(repository.list("admin/audit", main)).rejects.toMatchObject({
    status: 403,
  });
});

it("persists a valid check-in and rejects a stale revision", async () => {
  const repository = createMockRepository(newStorage());
  const { items } = await repository.list("appointments", main, {
    status: "Confirmed",
  });
  const record = items[0]!;
  const checkedIn = await repository.write("appointments", main, {
    kind: "update",
    id: record.id,
    revision: record.revision,
    values: { ...record.values, status: "Checked in" },
  });

  expect(checkedIn).toMatchObject({
    values: { status: "Checked in" },
    revision: record.revision + 1,
  });
  await expect(
    repository.write("appointments", main, {
      kind: "update",
      id: record.id,
      revision: record.revision,
      values: record.values,
    }),
  ).rejects.toMatchObject({ status: 409, code: "REVISION_CONFLICT" });
});

it("keeps older appointment dates absent until explicitly assigned", async () => {
  const storage = newStorage();
  storage.setItem(
    "vetalya-demo-v1",
    JSON.stringify({
      data: {
        appointments: [
          [
            "9:00",
            "Sample pet",
            "Sample caregiver",
            "Dr. Fixture",
            "Check-up",
            "Confirmed",
          ],
        ],
      },
    }),
  );
  const repository = createMockRepository(storage);
  const migrated = (await repository.list("appointments", main)).items[0]!;
  expect(migrated.values.time).toBe("09:00");
  expect(migrated.values.date).toBeUndefined();

  const checkedIn = await repository.write("appointments", main, {
    kind: "update",
    id: migrated.id,
    revision: migrated.revision,
    values: { status: "Checked in" },
  });
  expect(checkedIn.values.date).toBeUndefined();
  expect(checkedIn.values.pet).toBe("Sample pet");

  const reloaded = createMockRepository(storage);
  const scheduled = await reloaded.write("appointments", main, {
    kind: "update",
    id: checkedIn.id,
    revision: checkedIn.revision,
    values: { date: "2027-04-14" },
  });
  expect(scheduled.values.status).toBe("Checked in");

  const persisted = (
    await createMockRepository(storage).list("appointments", main)
  ).items[0];
  expect(persisted?.values).toMatchObject({
    date: "2027-04-14",
    time: "09:00",
  });
});

it("persists a new booking date and keeps it through a partial status update", async () => {
  const storage = newStorage();
  const repository = createMockRepository(storage);
  const record = await repository.write("appointments", main, {
    kind: "create",
    values: {
      date: "2027-04-14",
      time: "13:40",
      pet: "Sample pet",
      caregiver: "Sample caregiver",
      doctor: "Dr. Fixture",
      service: "Check-up",
      status: "Confirmed",
    },
  });

  const reloaded = createMockRepository(storage);
  const checkedIn = await reloaded.write("appointments", main, {
    kind: "update",
    id: record.id,
    revision: record.revision,
    values: { status: "Checked in" },
  });
  expect(checkedIn.values).toMatchObject({
    date: "2027-04-14",
    time: "13:40",
    status: "Checked in",
  });
  await expect(
    reloaded.write("appointments", main, {
      kind: "update",
      id: checkedIn.id,
      revision: checkedIn.revision,
      values: { date: "" },
    }),
  ).rejects.toMatchObject({
    status: 422,
    fieldErrors: { date: "Enter a date." },
  });
});

it("edits consultation drafts and refuses edits to an issued prescription", async () => {
  const repository = createMockRepository(newStorage());
  const consultations = await repository.list("consultations", main, {
    status: "Draft",
  });
  const draft = consultations.items[0]!;
  await expect(
    repository.write("consultations", main, {
      kind: "update",
      id: draft.id,
      revision: draft.revision,
      values: { ...draft.values, reason: "Fictional follow-up" },
    }),
  ).resolves.toMatchObject({
    values: { reason: "Fictional follow-up", status: "Draft" },
  });

  const prescriptions = await repository.list("prescriptions", main, {
    status: "Issued",
  });
  const issued = prescriptions.items[0]!;
  await expect(
    repository.write("prescriptions", main, {
      kind: "update",
      id: issued.id,
      revision: issued.revision,
      values: { ...issued.values, status: "Draft" },
    }),
  ).rejects.toMatchObject({ status: 409, code: "CLINICAL_RECORD_LOCKED" });
});

it("validates Pet and consultation links before persisting a prescription draft", async () => {
  const storage = newStorage();
  const repository = createMockRepository(storage);
  const { items: pets } = await repository.list("pets", main);
  const bruno = pets.find(({ values }) => values.pet === "Bruno")!;
  const duplicate = await repository.write("pets", main, {
    kind: "create",
    values: { ...pet, pet: "Bruno" },
  });
  const { items: consultations } = await repository.list("consultations", main);
  const visit = consultations.find(({ values }) => values.status === "Draft")!;
  const values = {
    prescriptionId: "RX-PET-LINK",
    pet: "Fictional display name",
    petId: bruno.id,
    consultationId: visit.id,
    doctor: "Dr. Fixture",
    medication: "Demo medication",
    dose: "Fictional clinician input",
    instructions: "Fictional directions",
    status: "Draft",
  };

  for (const [scope, petId] of [
    [main, duplicate.id],
    [{ ...main, locationId: "pune-east" }, bruno.id],
    [solo, bruno.id],
  ] as const) {
    await expect(
      repository.write("prescriptions", scope, {
        kind: "create",
        values: { ...values, petId },
      }),
    ).rejects.toMatchObject({ status: 422, code: "VALIDATION_FAILED" });
  }

  const saved = await repository.write("prescriptions", main, {
    kind: "create",
    values,
  });
  expect(saved.values).toMatchObject({
    ...values,
    pet: "Bruno",
    recordedDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
  });

  const reloaded = createMockRepository(storage);
  await expect(
    reloaded.list("prescriptions", main, { search: "RX-PET-LINK" }),
  ).resolves.toMatchObject({ items: [saved] });
  const update = {
    kind: "update",
    id: saved.id,
    revision: saved.revision,
  } as const;
  await expect(
    reloaded.write("prescriptions", main, {
      ...update,
      values: { ...saved.values, petId: duplicate.id },
    }),
  ).rejects.toMatchObject({ status: 422, code: "VALIDATION_FAILED" });
  await expect(
    reloaded.write("prescriptions", main, {
      ...update,
      values: {
        prescriptionId: values.prescriptionId,
        pet: values.pet,
        doctor: values.doctor,
        status: values.status,
      },
    }),
  ).resolves.toMatchObject({ values: saved.values });
});

it("keeps a follow-up's Pet and source visit through appointment status updates", async () => {
  const repository = createMockRepository(newStorage());
  const { items: visits } = await repository.list("consultations", main, {
    status: "Finalized",
  });
  const visit = visits[0]!;
  const petId = visit.values.petId!;
  const values = {
    date: "2027-04-14",
    time: "13:40",
    petId,
    sourceConsultationId: visit.id,
    caregiver: "Fictional Pet parent",
    doctor: "Dr. Fixture",
    service: "Follow-up",
    status: "Confirmed",
  };
  await expect(
    repository.write(
      "appointments",
      { ...main, role: "RECEPTIONIST" },
      { kind: "create", values },
    ),
  ).rejects.toMatchObject({ status: 422, code: "VALIDATION_FAILED" });
  const followUp = await repository.write("appointments", main, {
    kind: "create",
    values,
  });
  const checkedIn = await repository.write("appointments", main, {
    kind: "update",
    id: followUp.id,
    revision: followUp.revision,
    values: { status: "Checked in" },
  });
  expect(checkedIn.values).toMatchObject({
    ...values,
    pet: "Bruno",
    status: "Checked in",
  });
});

it("imports compatible legacy data and resets to fixtures without reimporting", async () => {
  const storage = newStorage();
  storage.setItem(
    "vetalya-demo-v1",
    JSON.stringify({
      data: {
        patients: [["Maple", "Dog / Indie", "Demo caregiver", "", "Active"]],
      },
    }),
  );
  const repository = createMockRepository(storage);

  await expect(repository.list("pets", main)).resolves.toMatchObject({
    total: 1,
    items: [{ id: "legacy-patients-1", values: { pet: "Maple" } }],
  });
  repository.reset();
  await expect(
    createMockRepository(storage).list("pets", main, { search: "Bruno" }),
  ).resolves.toMatchObject({ total: 1 });
  expect(storage.getItem("vetalya-demo-v1")).toContain("Maple");
});

it("migrates saved v2 pets and appointments without losing identity, revision, date or scope", async () => {
  const storage = newStorage();
  const savedPet = { id: "saved-maple", revision: 4, values: pet };
  const canonicalValues = {
    pet: "Maple",
    caregiver: "Fictional pet parent",
    doctor: "Dr. Fixture",
    service: "Check-up",
    date: "2027-04-14",
    time: "13:40",
    status: "Confirmed",
  };
  const { pet: petName, ...otherValues } = canonicalValues;
  const legacyBooking = {
    id: "saved-booking",
    revision: 3,
    values: { ...otherValues, patient: petName },
  };
  const eastBooking = {
    id: "saved-east-booking",
    revision: 2,
    values: { ...otherValues, pet: "Pepper", patient: "Old name" },
  };
  const legacySnapshot = JSON.stringify({
    "green-paws:patients": [savedPet],
    "green-paws/pune-main:appointments": [legacyBooking],
    "green-paws/pune-east:appointments": [eastBooking],
  });
  storage.setItem("vetalya-demo-v2", legacySnapshot);
  const repository = createMockRepository(storage);

  await expect(repository.list("pets", main)).resolves.toMatchObject({
    items: [savedPet],
  });
  await expect(
    repository.list("pets", solo, { search: "Maple" }),
  ).resolves.toMatchObject({ total: 0 });
  const mainAppointments = await repository.list("appointments", main);
  expect(mainAppointments.items).toEqual([
    { ...legacyBooking, values: canonicalValues },
  ]);
  const eastAppointments = await repository.list("appointments", {
    ...main,
    locationId: "pune-east",
  });
  expect(eastAppointments.items).toEqual([
    { ...eastBooking, values: { ...otherValues, pet: "Pepper" } },
  ]);

  const updated = await repository.write("appointments", main, {
    kind: "update",
    id: legacyBooking.id,
    revision: legacyBooking.revision,
    values: { status: "Checked in" },
  });
  expect(updated).toEqual({
    id: legacyBooking.id,
    revision: legacyBooking.revision + 1,
    values: { ...canonicalValues, status: "Checked in" },
  });
  const snapshot = JSON.parse(storage.getItem("vetalya-demo-v3") ?? "{}");
  expect(snapshot).toHaveProperty("green-paws:pets", [savedPet]);
  expect(snapshot).not.toHaveProperty("green-paws:patients");
  expect(storage.getItem("vetalya-demo-v2")).toBe(legacySnapshot);

  const reloaded = createMockRepository(storage);
  await expect(reloaded.list("appointments", main)).resolves.toMatchObject({
    items: [updated],
  });
  reloaded.reset();
  await expect(
    createMockRepository(storage).list("pets", main, { search: "Maple" }),
  ).resolves.toMatchObject({ total: 0 });
});

it("copies a verification submission to the platform queue and retains the review in audit", async () => {
  const repository = createMockRepository(newStorage());
  const submission = await repository.write("verification", main, {
    kind: "create",
    values: {
      name: "Dr. Fixture",
      council: "Demo council",
      registration: "DEMO-VERIFY-01",
      qualification: "Fictional qualification",
      status: "Pending",
    },
  });
  const queued = await repository.list("admin/veterinarians", platform, {
    search: "DEMO-VERIFY-01",
  });
  const review = queued.items[0]!;
  expect(review.id).toBe(submission.id);
  await repository.write("admin/veterinarians", platform, {
    kind: "update",
    id: review.id,
    revision: review.revision,
    values: { ...review.values, status: "Approved" },
  });

  await expect(
    repository.list("verification", main, { search: "DEMO-VERIFY-01" }),
  ).resolves.toMatchObject({
    items: [{ values: { status: "Approved" } }],
  });
  await expect(
    repository.list("admin/audit", platform, { search: "DEMO-VERIFY-01" }),
  ).resolves.toMatchObject({ total: 1 });
});

function newStorage(): Storage {
  const entries = new Map<string, string>();
  return {
    get length() {
      return entries.size;
    },
    clear: () => entries.clear(),
    getItem: (key) => entries.get(key) ?? null,
    key: (index) => [...entries.keys()][index] ?? null,
    removeItem: (key) => {
      entries.delete(key);
    },
    setItem: (key, value) => {
      entries.set(key, value);
    },
  };
}
