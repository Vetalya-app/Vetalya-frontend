import { expect, test } from "@playwright/test";
import { openDemoWorkspace } from "./demo-auth";

test("sign-in resumes a bookmarked Pet chart in the selected workspace", async ({
  page,
}) => {
  const chart = "/pets/fixture-green-paws-patients-1";
  await openDemoWorkspace(page, chart);
  await expect(
    page.getByRole("heading", { name: "Bruno", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL((url) => url.pathname === chart);
  await expect(
    page.getByRole("heading", { name: "Bruno", exact: true }),
  ).toBeVisible();
});

test("returns to the Pet directory with its search and status filter", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/pets");
  const search = page.getByRole("textbox", { name: "Search records" });
  const status = page.getByRole("combobox", { name: "Filter status" });
  await search.fill("Bruno");
  await status.selectOption({ label: "Active" });
  await page.getByRole("link", { name: "Bruno", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Bruno", exact: true }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Back to Pets" }).click();
  await expect(search).toHaveValue("Bruno");
  await expect(status).toHaveValue("Active");
  await expect(
    page.getByRole("link", { name: "Bruno", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Milo", exact: true }),
  ).toHaveCount(0);
});

test("returns from a Pet chart to the selected calendar day and filters", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-17T03:00:00Z"));
  await openDemoWorkspace(page, "/calendar");
  await page.getByRole("button", { name: "Day", exact: true }).click();
  const date = page.getByLabel("Jump to date");
  const veterinarian = page.getByRole("combobox", { name: "Veterinarian" });
  const status = page.getByRole("combobox", { name: "Status" });
  await date.fill("2026-12-18");
  await veterinarian.selectOption({ label: "Dr. Mehta" });
  await status.selectOption({ label: "Waiting" });

  const booking = page.getByRole("button", { name: /Luna/ });
  await booking.click();
  const detail = page.getByRole("dialog", { name: "Appointment details" });
  await detail.getByRole("link", { name: "Open Pet", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Luna", exact: true }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Back to Calendar" }).click();
  await expect(date).toHaveValue("2026-12-18");
  await expect(
    page.getByRole("button", { name: "Day", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(veterinarian).toHaveValue("Dr. Mehta");
  await expect(status).toHaveValue("Waiting");
  await expect(booking).toBeVisible();
});
