import { expect, test } from "@playwright/test";
import { openDemoWorkspace } from "./demo-auth";

test("Doctors & staff filters the entire collection across tables and cards", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (localStorage.getItem("vetalya-demo-v3")) return;
    const filler = Array.from({ length: 12 }, (_, index) => ({
      id: `staff-filler-${index}`,
      revision: 1,
      values: {
        name: `Demo coordinator ${index}`,
        role: "Coordinator",
        specialty: "Operations",
        status: "Active",
      },
    }));
    const staff = [
      ["Dr. Asha", "Veterinarian", "General medicine", "Active"],
      ["Demo assistant", "Veterinary assistant", "Internal medicine", "Active"],
      ["Demo receptionist", "Receptionist", "General medicine", "Active"],
      ["Dr. Iyer", "Veterinarian", "Internal medicine", "Inactive"],
    ].map(([name, role, specialty, status], index) => ({
      id: `staff-test-${index}`,
      revision: 1,
      values: { name, role, specialty, status },
    }));
    localStorage.setItem(
      "vetalya-demo-v3",
      JSON.stringify({ "green-paws:team": [...filler, ...staff] }),
    );
  });

  await openDemoWorkspace(page, "/team");
  const main = page.getByRole("main");
  const view = main.getByRole("combobox", { name: "View", exact: true });
  await expect(view).toHaveValue("table");
  await expect(
    main.getByRole("row").filter({ hasText: "Dr. Asha" }),
  ).toHaveCount(0);
  const filters = main.getByRole("button", { name: "Filters", exact: true });
  await filters.click();
  const picker = page.getByRole("dialog", { name: "Filters" });
  await picker
    .getByRole("checkbox", { name: "Veterinarian", exact: true })
    .check();
  await picker
    .getByRole("checkbox", { name: "Veterinary assistant", exact: true })
    .check();
  await picker
    .getByRole("checkbox", { name: "General medicine", exact: true })
    .check();
  await picker
    .getByRole("checkbox", { name: "Internal medicine", exact: true })
    .check();
  await picker.getByRole("checkbox", { name: "Active", exact: true }).check();
  await picker.getByRole("button", { name: "Done", exact: true }).click();

  await expect(
    main.getByText("2 matching records", { exact: true }),
  ).toBeVisible();
  await expect(
    main.getByRole("row").filter({ hasText: "Dr. Asha" }),
  ).toBeVisible();
  await expect(
    main.getByRole("row").filter({ hasText: "Demo assistant" }),
  ).toBeVisible();
  await view.selectOption({ label: "Cards" });
  const cards = main.getByRole("list", { name: "Doctors & staff cards" });
  await expect(
    cards.getByRole("heading", { name: "Dr. Asha", exact: true }),
  ).toBeVisible();
  await expect(
    cards.getByRole("heading", { name: "Demo assistant", exact: true }),
  ).toBeVisible();
  await main
    .getByRole("button", { name: "Remove filter General medicine" })
    .click();
  await expect(
    main.getByText("1 matching record", { exact: true }),
  ).toBeVisible();
  await expect(
    cards.getByRole("heading", { name: "Dr. Asha", exact: true }),
  ).toHaveCount(0);
  await main
    .getByRole("button", { name: "Clear filters", exact: true })
    .click();
  await expect(
    main.getByText("16 matching records", { exact: true }),
  ).toBeVisible();

  await page.reload();
  await expect(view).toHaveValue("cards");
  await expect(cards).toBeVisible();
  await page
    .getByRole("combobox", { name: "Organization", exact: true })
    .selectOption({ label: "Demo Solo Practice" });
  await expect(
    main.getByText("16 matching records", { exact: true }),
  ).toHaveCount(0);
  await expect(
    main.getByText("Demo coordinator 0", { exact: true }),
  ).toHaveCount(0);
});

test("a linked prescription name opens the correct chart by keyboard and restores the directory", async ({
  page,
}) => {
  await openDemoWorkspace(page, "/prescriptions");
  const main = page.getByRole("main");
  const view = main.getByRole("combobox", { name: "View", exact: true });
  const search = main.getByRole("textbox", { name: "Search records" });
  const row = main.getByRole("row").filter({ hasText: "RX-1001" });
  await row.getByRole("button", { name: "Open record: RX-1001" }).click();
  const detail = page.getByRole("dialog", { name: "Prescriptions record" });
  await expect(
    detail.getByRole("link", { name: "Bruno", exact: true }),
  ).toBeVisible();
  await detail.getByRole("button", { name: "Close" }).click();

  await search.fill("RX-1001");
  await view.selectOption({ label: "Cards" });
  const bruno = main
    .getByRole("list", { name: "Prescriptions cards" })
    .getByRole("link", { name: "Bruno", exact: true });
  await bruno.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/pets/fixture-green-paws-patients-1" &&
      url.searchParams.get("consultationId") ===
        "fixture-green-paws%2Fpune-main-consultations-3",
  );
  await main.getByRole("link", { name: "Back to Prescriptions" }).click();
  await expect(view).toHaveValue("cards");
  await expect(search).toHaveValue("RX-1001");
  await expect(bruno).toBeVisible();
});

test("the phone directory defaults to cards and restores focus after filters", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openDemoWorkspace(page, "/team");
  const main = page.getByRole("main");
  await expect(
    main.getByRole("combobox", { name: "View", exact: true }),
  ).toHaveValue("cards");
  const filters = main.getByRole("button", { name: "Filters", exact: true });
  await filters.press("Enter");
  await expect(page.getByRole("dialog", { name: "Filters" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(filters).toBeFocused();
  await expect(
    main.getByRole("list", { name: "Doctors & staff cards" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});
