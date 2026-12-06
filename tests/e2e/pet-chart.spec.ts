import { expect, test, type Page } from "@playwright/test";
import { openDemoWorkspace } from "./demo-auth";

const brunoId = "fixture-green-paws-patients-1";
const brunoChart = `/pets/${brunoId}`;

async function useVeterinarianRole(page: Page) {
  await page.getByLabel("Demo role").selectOption({ label: "Veterinarian" });
}

async function openChartSection(
  page: Page,
  name: "Overview" | "History" | "Prescriptions",
) {
  await page.getByRole("button", { name, exact: true }).click();
}

test("opens a chart from today's schedule and saves a visit-linked prescription draft", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-17T03:00:00Z"));
  await openDemoWorkspace(page, "/dashboard");
  await useVeterinarianRole(page);

  const schedule = page.getByRole("region", { name: /today.s schedule/i });
  await schedule.getByRole("link", { name: "Bruno", exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === brunoChart);
  await expect(
    page.getByRole("heading", { name: "Bruno", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Back to dashboard" }),
  ).toBeVisible();

  await openChartSection(page, "History");
  const history = page.getByRole("region", { name: "Clinical history" });
  const search = history.getByLabel("Search history");
  await expect(
    history.getByLabel("Record type").locator("option", { hasText: "Invoice" }),
  ).toHaveCount(0);
  await search.fill("RX-1001");
  await history
    .getByLabel("Record type")
    .selectOption({ label: "Prescription" });
  await history.getByLabel("Status").selectOption({ label: "Issued" });
  await history.getByLabel("From date").fill("2025-11-01");
  await history.getByLabel("To date").fill("2025-11-30");
  await history
    .getByRole("combobox", { name: "View", exact: true })
    .selectOption({ label: "List" });
  await expect(
    history.getByRole("list", { name: "Clinical history list" }),
  ).toBeVisible();
  await history
    .getByRole("button", { name: "Open prescription RX-1001" })
    .click();
  const issued = page.getByRole("dialog", { name: "Prescription details" });
  await expect(issued.getByText("Issued", { exact: true })).toBeVisible();
  await expect(issued.getByRole("button", { name: "Save record" })).toHaveCount(
    0,
  );
  await issued.getByRole("button", { name: "Close", exact: true }).click();
  await expect(search).toHaveValue("RX-1001");

  await page.getByRole("button", { name: "Continue consultation" }).click();
  const consultation = page.getByRole("dialog", {
    name: "Edit · Consultations",
  });
  await expect(consultation.getByLabel("Pet", { exact: true })).toHaveValue(
    "Bruno",
  );
  await expect(consultation.getByLabel("Reason", { exact: true })).toHaveValue(
    "Vaccination",
  );
  await consultation
    .getByRole("button", { name: "Save and draft prescription", exact: true })
    .click();
  const draft = page.getByRole("dialog", { name: "Add · Prescriptions" });
  const petField = draft.getByLabel("Pet", { exact: true });
  await expect(petField).toHaveValue("Bruno");
  await expect(petField).not.toBeEditable();
  await draft.getByLabel("Rx ID", { exact: true }).fill("RX-CHART-DEMO");
  await draft.getByLabel("Doctor", { exact: true }).fill("Dr. Mehta");
  await draft
    .getByLabel("Medication", { exact: true })
    .fill("Fictional medication entry");
  await draft
    .getByLabel("Instructions", { exact: true })
    .fill("Fictional clinician note");
  await draft.getByRole("button", { name: "Save record", exact: true }).click();
  await expect(draft).toBeHidden();

  await page.reload();
  await openChartSection(page, "Prescriptions");
  await page
    .getByRole("button", { name: "Open prescription RX-CHART-DEMO" })
    .click();
  const saved = page.getByRole("dialog");
  await expect(saved.getByText("Draft", { exact: true })).toBeVisible();
  await expect(
    saved.getByRole("button", { name: "Open originating consultation" }),
  ).toBeVisible();
  await saved.getByRole("button", { name: "Close", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Prescriptions", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Open record: RX-CHART-DEMO" })
    .click();
  const directoryDraft = page.getByRole("dialog", {
    name: "Edit · Prescriptions",
  });
  await expect(
    directoryDraft.getByLabel("Medication", { exact: true }),
  ).toHaveValue("Fictional medication entry");
  await expect(directoryDraft.getByLabel("Pet", { exact: true })).toHaveValue(
    "Bruno",
  );

  const savedReferences = await page.evaluate(() => {
    const raw = localStorage.getItem("vetalya-demo-v3");
    const rows = raw
      ? JSON.parse(raw)["green-paws/pune-main:prescriptions"]
      : [];
    const draft = rows.find(
      ({ values }: { values: Record<string, string> }) =>
        values.prescriptionId === "RX-CHART-DEMO",
    );
    return {
      petId: draft?.values.petId,
      consultationId: draft?.values.consultationId,
    };
  });
  expect(savedReferences).toEqual({
    petId: brunoId,
    consultationId: "fixture-green-paws%2Fpune-main-consultations-1",
  });
});

test("isolates same-name Pets, legacy records and location-scoped history", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (localStorage.getItem("vetalya-demo-v3") !== null) return;
    localStorage.setItem(
      "vetalya-demo-v3",
      JSON.stringify({
        "green-paws:pets": [
          {
            id: "chart-pet-1",
            revision: 1,
            values: {
              pet: "Cedar",
              speciesBreed: "Dog / Indie",
              caregiver: "Fictional parent one",
              status: "Active",
            },
          },
          {
            id: "chart-pet-2",
            revision: 1,
            values: {
              pet: "Cedar",
              speciesBreed: "Cat / Indie",
              caregiver: "Fictional parent two",
              status: "Active",
            },
          },
        ],
        "green-paws/pune-main:prescriptions": [
          {
            id: "chart-rx-1",
            revision: 1,
            values: {
              prescriptionId: "RX-CEDAR-DOG",
              pet: "Cedar",
              petId: "chart-pet-1",
              doctor: "Dr. Mehta",
              status: "Issued",
            },
          },
          {
            id: "chart-rx-2",
            revision: 1,
            values: {
              prescriptionId: "RX-CEDAR-CAT",
              pet: "Cedar",
              petId: "chart-pet-2",
              doctor: "Dr. Mehta",
              status: "Issued",
            },
          },
          {
            id: "chart-rx-legacy",
            revision: 1,
            values: {
              prescriptionId: "RX-CEDAR-LEGACY",
              pet: "Cedar",
              doctor: "Dr. Mehta",
              status: "Issued",
            },
          },
        ],
      }),
    );
  });
  await openDemoWorkspace(page, "/pets");
  const dog = page.getByRole("row").filter({ hasText: "Dog / Indie" });
  await dog.getByRole("link", { name: "Cedar", exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/pets/chart-pet-1");
  await openChartSection(page, "Prescriptions");
  const prescriptions = page.getByRole("region", {
    name: "Prescriptions",
    exact: true,
  });
  await expect(
    prescriptions.getByText("RX-CEDAR-DOG", { exact: true }),
  ).toBeVisible();
  await expect(
    prescriptions.getByText("RX-CEDAR-CAT", { exact: true }),
  ).toHaveCount(0);
  await expect(
    prescriptions.getByText("RX-CEDAR-LEGACY", { exact: true }),
  ).toHaveCount(0);

  const location = page.getByRole("combobox", {
    name: "Location",
    exact: true,
  });
  await location.selectOption({ label: "Pune East" });
  await expect(
    page.getByRole("heading", { name: "Cedar", exact: true }),
  ).toBeVisible();
  await openChartSection(page, "Prescriptions");
  await expect(
    prescriptions.getByText("RX-CEDAR-DOG", { exact: true }),
  ).toHaveCount(0);

  const organization = page.getByRole("combobox", {
    name: "Organization",
    exact: true,
  });
  await organization.selectOption({ label: "Demo Solo Practice" });
  await expect(
    page.getByText("Pet unavailable in this workspace"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Cedar", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Add prescription", exact: true }),
  ).toHaveCount(0);

  await organization.selectOption({ label: "Green Paws Clinic" });
  await location.selectOption({ label: "Pune Main" });
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Prescriptions", exact: true })
    .click();
  await expect(
    page.getByRole("row").filter({ hasText: "RX-CEDAR-LEGACY" }),
  ).toBeVisible();
});

test("keeps a prescription draft standalone when the chart has no visit context", async ({
  page,
}) => {
  await openDemoWorkspace(page, brunoChart);
  await useVeterinarianRole(page);
  await page
    .getByRole("button", { name: "Add prescription", exact: true })
    .click();
  const form = page.getByRole("dialog", { name: "Add · Prescriptions" });
  await form.getByLabel("Rx ID", { exact: true }).fill("RX-STANDALONE");
  await form.getByLabel("Doctor", { exact: true }).fill("Dr. Mehta");
  await form.getByRole("button", { name: "Save record", exact: true }).click();
  await expect(form).toBeHidden();
  const saved = await page.evaluate(() => {
    const snapshot = JSON.parse(
      localStorage.getItem("vetalya-demo-v3") ?? "{}",
    );
    return snapshot["green-paws/pune-main:prescriptions"]?.find(
      ({ values }: { values: Record<string, string> }) =>
        values.prescriptionId === "RX-STANDALONE",
    )?.values;
  });
  expect(saved).toMatchObject({ petId: brunoId, status: "Draft" });
  expect(saved).not.toHaveProperty("consultationId");
});

test("retains prescription input after failure and protects chart writes on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openDemoWorkspace(page, brunoChart);
  await useVeterinarianRole(page);
  const scenario = page.getByLabel("Demo scenario");
  await scenario.selectOption({ label: "Validation error" });
  const add = page.getByRole("button", {
    name: "Add prescription",
    exact: true,
  });
  await add.focus();
  await page.keyboard.press("Enter");

  const draft = page.getByRole("dialog", { name: "Add · Prescriptions" });
  await draft.getByLabel("Rx ID", { exact: true }).fill("RX-CHART-RETRY");
  await draft.getByLabel("Doctor", { exact: true }).fill("Dr. Mehta");
  await draft
    .getByLabel("Instructions", { exact: true })
    .fill("Fictional instructions for retry test");
  await draft.getByRole("button", { name: "Save record", exact: true }).click();
  await expect(draft.getByRole("alert")).toContainText(
    "Review the highlighted fields.",
  );
  await expect(draft.getByLabel("Rx ID", { exact: true })).toHaveValue(
    "RX-CHART-RETRY",
  );
  await expect(draft.getByLabel("Instructions", { exact: true })).toHaveValue(
    "Fictional instructions for retry test",
  );
  await page.keyboard.press("Escape");
  await expect(draft).toBeHidden();
  await expect(add).toBeFocused();

  await scenario.selectOption({ label: "Subscription expired" });
  await expect(
    page.getByRole("heading", { name: "Bruno", exact: true }),
  ).toBeVisible();
  await expect(add).toHaveCount(0);
  await openChartSection(page, "Prescriptions");
  await expect(
    page
      .getByRole("region", { name: "Prescriptions", exact: true })
      .getByText("RX-1001", { exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("books a dated follow-up from an eligible visit", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-17T03:00:00Z"));
  await openDemoWorkspace(page, brunoChart);
  await openChartSection(page, "History");
  const history = page.getByRole("region", { name: "Clinical history" });
  await history
    .getByLabel("Record type")
    .selectOption({ label: "Consultation" });
  await history.getByLabel("Search history").fill("Wellness visit");
  await history
    .getByRole("button", { name: "Open consultation Wellness visit" })
    .click();
  await page
    .getByRole("dialog", { name: "Consultation details" })
    .getByRole("button", { name: "Book follow-up" })
    .click();

  const booking = page.getByRole("dialog", { name: "Add · Appointments" });
  const pet = booking.getByLabel("Pet", { exact: true });
  await expect(pet).toHaveValue("Bruno");
  await expect(pet).not.toBeEditable();
  await booking.getByLabel("Date", { exact: true }).fill("2026-12-18");
  await booking.getByLabel("Time", { exact: true }).fill("14:00");
  await booking.getByLabel("Doctor", { exact: true }).fill("Dr. Mehta");
  await booking
    .getByLabel("Service", { exact: true })
    .fill("Fictional chart follow-up");
  await booking.getByRole("button", { name: "Save record" }).click();
  await expect(booking).toBeHidden();

  await history.getByRole("button", { name: "Clear filters" }).click();
  await history.getByLabel("Search history").fill("Fictional chart follow-up");
  await history
    .getByRole("button", { name: "Open appointment Fictional chart follow-up" })
    .click();
  await page
    .getByRole("dialog", { name: "Appointment details" })
    .getByRole("button", { name: "Open source visit" })
    .click();
  await expect(
    page
      .getByRole("dialog", { name: "Consultation details" })
      .getByText("Wellness visit", { exact: true })
      .first(),
  ).toBeVisible();
  await page.goto("/calendar?view=day&date=2026-12-18");
  const agenda = page.getByRole("region", { name: "Daily appointment agenda" });
  await expect(
    agenda.getByRole("link", { name: "Bruno", exact: true }),
  ).toBeVisible();
  await expect(
    agenda.getByRole("button", {
      name: "Appointment details for Bruno",
      exact: true,
    }),
  ).toContainText("2:00 pm");

  const source = await page.evaluate(() => {
    const raw = localStorage.getItem("vetalya-demo-v3");
    const rows = raw
      ? JSON.parse(raw)["green-paws/pune-main:appointments"]
      : [];
    return rows.find(
      ({ values }: { values: Record<string, string> }) =>
        values.service === "Fictional chart follow-up",
    )?.values.sourceConsultationId;
  });
  expect(source).toBe("fixture-green-paws%2Fpune-main-consultations-3");
});
