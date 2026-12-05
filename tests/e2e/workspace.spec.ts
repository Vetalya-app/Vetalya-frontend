import { expect, test, type Page } from "@playwright/test";
import { openDemoWorkspace } from "./demo-auth";

test("switch organizations without displaying previous tenant records", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/pets");
  const table = page.getByRole("table");
  await expect(table.getByText("Bruno", { exact: true })).toBeVisible();

  await page
    .getByRole("combobox", { name: "Organization", exact: true })
    .selectOption({ label: "Demo Solo Practice" });
  await expect(table.getByText("Pepper", { exact: true })).toBeVisible();
  await expect(table.getByText("Bruno", { exact: true })).toHaveCount(0);
  await capture(page, "s-011");

  await page
    .getByRole("combobox", { name: "Organization", exact: true })
    .selectOption({ label: "Green Paws Clinic" });
  await expect(table.getByText("Bruno", { exact: true })).toBeVisible();
  await expect(table.getByText("Pepper", { exact: true })).toHaveCount(0);
});

test("register a Pet and reopen the record after reload", async ({ page }) => {
  await openDemoWorkspace(page, "/pets");
  await page.getByRole("button", { name: "Add record" }).click();

  const form = page.getByRole("dialog");
  await expect(form).toBeVisible();
  await capture(page, "s-030");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form.getByLabel("Pet", { exact: true })).toBeFocused();
  await expect(form.getByText("Enter pet.")).toBeVisible();
  await form.getByLabel("Pet", { exact: true }).fill("Maple");
  await form.getByLabel("Species / breed").fill("Dog / Indie");
  await form.getByLabel("Pet parent").fill("Fictional pet parent");
  await form.getByLabel("Phone").fill("+12025550123");
  await form.getByLabel("Status").selectOption({ label: "Active" });
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form).toBeHidden();

  const record = page.getByRole("row").filter({ hasText: "Maple" });
  await expect(record).toBeVisible();
  await page.reload();
  await expect(record).toBeVisible();
  await expect(record).toContainText("Dog / Indie");
  await record.getByRole("button", { name: "Open record: Maple" }).click();
  await expect(form.getByLabel("Pet", { exact: true })).toHaveValue("Maple");
  await capture(page, "s-031");
});

test("book an appointment and check in the Pet", async ({ page }) => {
  await openDemoWorkspace(page, "/appointments");
  await page.getByRole("button", { name: "Add record" }).click();

  const form = page.getByRole("dialog");
  await expect(form).toBeVisible();
  await capture(page, "s-022");
  await form.getByLabel("Date", { exact: true }).fill("2026-12-21");
  await form.getByLabel("Time", { exact: true }).fill("12:30");
  await form.getByLabel("Pet", { exact: true }).fill("Bruno");
  await form.getByLabel("Pet parent").fill("Aarav Sharma");
  await form.getByLabel("Doctor").fill("Dr. Mehta");
  await form.getByLabel("Service").fill("Demo follow-up");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form).toBeHidden();

  const appointment = page
    .getByRole("row")
    .filter({ hasText: "Demo follow-up" });
  await expect(appointment).toContainText("Confirmed");
  await appointment.getByRole("button", { name: "Check in" }).click();
  await expect(appointment).toContainText("Checked in");
  await expect(
    page.getByText("Pet checked in.", { exact: true }),
  ).toBeVisible();
  await expect(
    appointment.getByRole("button", { name: "Check in" }),
  ).toHaveCount(0);
  await capture(page, "s-027");
});

test("switches appointment locations and confirms cancellation without deleting the row", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/appointments");
  const location = page.getByRole("combobox", {
    name: "Location",
    exact: true,
  });
  await location.selectOption({ label: "Pune East" });
  await expect(page.getByText("No matching records")).toBeVisible();
  await capture(page, "s-012");
  await location.selectOption({ label: "Pune Main" });

  const record = page.getByRole("row").filter({ hasText: "Bruno" });
  await expect(record).toContainText("Confirmed");
  await record.getByRole("button", { name: "Open record: 09:00" }).click();
  const detail = page.getByRole("dialog");
  await expect(detail.getByLabel("Time", { exact: true })).toHaveValue("09:00");
  await capture(page, "s-023");
  await detail.getByRole("button", { name: "Close" }).click();

  await record.getByRole("button", { name: "Cancel appointment" }).click();
  const confirmation = page.getByRole("dialog", {
    name: "Cancel appointment?",
  });
  await expect(confirmation).toBeVisible();
  await capture(page, "s-025");
  await confirmation
    .getByRole("button", { name: "Cancel appointment" })
    .click();
  await expect(confirmation).toBeHidden();
  await expect(record).toContainText("Cancelled");
  await expect(record.getByRole("button", { name: "Check in" })).toHaveCount(0);

  await page.getByLabel("Filter status").selectOption({ label: "Waiting" });
  await expect(page.getByRole("row").filter({ hasText: "Luna" })).toContainText(
    "Waiting",
  );
  await expect(record).toHaveCount(0);
  await capture(page, "s-028");
});

test("creates and reopens editable consultation draft metadata", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/consultations");
  await page.getByRole("button", { name: "Add record" }).click();
  const form = page.getByRole("dialog");
  await expect(form).toBeVisible();
  await capture(page, "s-040");
  await form.getByLabel("Pet", { exact: true }).fill("Luna");
  await form.getByLabel("Doctor").fill("Dr. Mehta");
  await form.getByLabel("Reason").fill("Fictional follow-up");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form).toBeHidden();
  const draft = page
    .getByRole("row")
    .filter({ hasText: "Fictional follow-up" });
  await expect(draft).toContainText("Draft");
  await draft.getByRole("button", { name: "Open record: Luna" }).click();
  await expect(form.getByLabel("Reason")).toHaveValue("Fictional follow-up");
  await capture(page, "s-047");
});

test("labels draft prescription metadata and presents issued metadata read-only", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/prescriptions");
  await page.getByRole("button", { name: "Add record" }).click();
  const form = page.getByRole("dialog");
  await expect(
    form.getByText("DRAFT — NOT VALID FOR DISPENSING"),
  ).toBeVisible();
  await capture(page, "s-051");
  await form.getByLabel("Rx ID").fill("RX-DEMO-03");
  await form.getByLabel("Pet", { exact: true }).fill("Luna");
  await form.getByLabel("Doctor").fill("Dr. Mehta");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form).toBeHidden();
  await expect(
    page.getByRole("row").filter({ hasText: "RX-DEMO-03" }),
  ).toContainText("Draft");

  await page.getByRole("button", { name: "Open record: RX-1001" }).click();
  await expect(form.getByText("Issued", { exact: true })).toBeVisible();
  await expect(form.getByRole("button", { name: "Save record" })).toHaveCount(
    0,
  );
  await capture(page, "s-055");
});

test("saves validated invoice and invited staff metadata", async ({ page }) => {
  await openDemoWorkspace(page, "/billing");
  await page.getByRole("button", { name: "Add record" }).click();
  const form = page.getByRole("dialog");
  await expect(form).toBeVisible();
  await capture(page, "s-065");
  await form.getByLabel("Invoice").fill("DEMO-INV-3");
  await form.getByLabel("Pet", { exact: true }).fill("Luna");
  await form.getByLabel("Amount (₹)").fill("42.50");
  await form.getByLabel("Status").selectOption({ label: "Pending" });
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "DEMO-INV-3" }),
  ).toContainText("₹42.50");

  await page.goto("/team");
  await page.getByRole("button", { name: "Add record" }).click();
  await form.getByLabel("Name").fill("Demo staff");
  await form.getByLabel("Role").fill("Receptionist");
  await form.getByLabel("Specialty").fill("Front desk");
  await form.getByLabel("Status").selectOption({ label: "Invited" });
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "Demo staff" }),
  ).toContainText("Invited");
});

test("retains Pet reads and removes writes when a subscription expires", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/pets");
  await expect(page.getByRole("button", { name: "Add record" })).toBeVisible();
  await page
    .getByLabel("Demo scenario")
    .selectOption({ label: "Subscription expired" });
  await expect(
    page.getByText("Subscription expired. This workspace is read-only."),
  ).toBeVisible();
  await expect(
    page.getByRole("table").getByText("Bruno", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Add record" })).toHaveCount(0);
  await page.getByRole("button", { name: "Open record: Bruno" }).click();
  const detail = page.getByRole("dialog");
  await expect(detail.getByText("Bruno", { exact: true })).toBeVisible();
  await expect(detail.getByRole("button", { name: "Save record" })).toHaveCount(
    0,
  );
  await detail.getByRole("button", { name: "Close" }).click();
  await capture(page, "s-095");
});

test("maps a rejected record to the form and exposes recoverable read errors", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/pets");
  const scenario = page.getByLabel("Demo scenario");
  await scenario.selectOption({ label: "Validation error" });
  await page.getByRole("button", { name: "Add record" }).click();
  const form = page.getByRole("dialog");
  const pet = form.getByLabel("Pet", { exact: true });
  await pet.fill("Maple");
  await form.getByLabel("Species / breed").fill("Dog / Indie");
  await form.getByLabel("Pet parent").fill("Fictional pet parent");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(pet).toBeFocused();
  await expect(pet).toHaveAccessibleDescription(
    "This field was rejected by the demo service.",
  );
  await expect(form.getByRole("alert")).toContainText(
    "Review the highlighted fields.",
  );
  await form.getByRole("button", { name: "Close" }).click();

  const alert = page.getByRole("main").getByRole("alert");
  await scenario.selectOption({ label: "Unauthorized" });
  await expect(alert).toContainText("Session expired");
  await expect(
    page.getByRole("link", { name: "Go to sign in" }),
  ).toHaveAttribute("href", "/login");
  await capture(page, "s-110");

  await scenario.selectOption({ label: "Server error" });
  await expect(alert).toContainText("Service unavailable");
  await expect(page.getByRole("button", { name: "Try again" })).toBeVisible();
  await capture(page, "s-111");
});

test("submits a professional credential and records the platform review in audit", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/verification");
  await page.getByRole("button", { name: "Add record" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Full name").fill("Dr. Fictional");
  await form.getByLabel("Council").fill("Demo council");
  await form.getByLabel("Registration number").fill("DEMO-VERIFY-12");
  await form.getByLabel("Qualification").fill("Demo qualification");
  await form.getByRole("button", { name: "Save record" }).click();

  const submission = page
    .getByRole("row")
    .filter({ hasText: "DEMO-VERIFY-12" });
  await expect(submission).toContainText("Pending");
  await capture(page, "s-008");

  const role = page.getByLabel("Demo role");
  await role.selectOption({ label: "Platform admin" });
  await expect(page).toHaveURL(/\/admin$/);
  await page.getByRole("link", { name: "Vet approvals" }).click();
  await submission
    .getByRole("button", { name: "Open record: Dr. Fictional" })
    .click();
  await expect(form.getByLabel("Status")).toHaveValue("Pending");
  await capture(page, "s-100");
  await form.getByLabel("Status").selectOption({ label: "Approved" });
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(submission).toContainText("Approved");

  await page.getByRole("link", { name: "Audit history" }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "DEMO-VERIFY-12" }),
  ).toContainText("Pending → Approved");
  await role.selectOption({ label: "Organization admin" });
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.getByRole("link", { name: "Vet verification" }).click();
  await expect(submission).toContainText("Approved");
});

test("direct navigation keeps platform records out of the clinic view", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/dashboard");
  await page.goto("/admin/audit");
  await expect(
    page.getByRole("heading", { name: "Access denied" }),
  ).toBeVisible();
  await expect(page.getByRole("table")).toHaveCount(0);
});

test("mobile controls restore focus and tablet content stays within the viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openDemoWorkspace(page, "/pets");
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const navigation = page.getByRole("dialog", { name: "Navigation" });
  await expect(navigation.getByRole("link", { name: "Pets" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(navigation).toBeHidden();
  await expect(menu).toBeFocused();

  const create = page.getByRole("button", { name: "Add record" });
  await create.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(create).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await capture(page, "s-029-mobile");

  await page.setViewportSize({ width: 820, height: 1100 });
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    820,
  );
  await capture(page, "s-029-tablet");
});

test("displays a proper not-found response for an unknown URL", async ({
  page,
}) => {
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /not found/i })).toBeVisible();
});

async function capture(page: Page, screen: string) {
  if (process.env.VETALYA_CAPTURE_VISUALS === "1") {
    await page.screenshot({
      path: `docs/screens/visuals/${screen}.png`,
      animations: "disabled",
    });
  }
}
