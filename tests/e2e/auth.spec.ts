import { expect, test, type Page } from "@playwright/test";
import {
  chooseDemoWorkspace,
  demoEmail,
  demoPassword,
  openDemoWorkspace,
  submitDemoCredentials,
} from "./demo-auth";

test("requires a fictional demo account and reports invalid credentials accessibly", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL((url) => url.pathname === "/login");
  await expect(
    page.getByRole("heading", { name: "Demo sign in" }),
  ).toBeVisible();
  await expect(page.getByRole("main")).toContainText(demoEmail);
  await expect(page.getByRole("main")).toContainText(demoPassword);
  await captureAuthScreen(page, "s-001");

  await submitDemoCredentials(page, "wrong-fictional-password");
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    /demo email|credentials|password/i,
  );
  await expect(page).toHaveURL((url) => url.pathname === "/login");
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toHaveCount(0);

  await submitDemoCredentials(page);
  await chooseDemoWorkspace(page);
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("resumes a permitted deep link and keeps the selected workspace through refresh", async ({
  page,
}) => {
  await page.goto("/appointments?source=demo#schedule");
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/login" &&
      url.searchParams.get("returnTo") === "/appointments?source=demo#schedule",
  );
  await submitDemoCredentials(page);
  await expect(
    page.getByRole("heading", { name: "Choose your workspace" }),
  ).toBeVisible();
  await captureAuthScreen(page, "s-d03-workspace-selection");

  const organization = page.getByRole("combobox", {
    name: "Organization",
    exact: true,
  });
  const location = page.getByRole("combobox", {
    name: "Location",
    exact: true,
  });
  await organization.selectOption({ label: "Demo Solo Practice" });
  await expect(
    location.locator("option").filter({ hasText: "Mumbai Main" }),
  ).toHaveCount(1);
  await expect(
    location.locator("option").filter({ hasText: "Pune Main" }),
  ).toHaveCount(0);
  await organization.selectOption({ label: "Green Paws Clinic" });
  await location.selectOption({ label: "Pune East" });
  await page.getByRole("button", { name: "Continue to workspace" }).click();

  await expect(page).toHaveURL(/\/appointments\?source=demo#schedule$/);
  await expect(page.getByText("No matching records")).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/\/appointments\?source=demo#schedule$/);
  await expect(organization).toHaveValue("green-paws");
  await expect(location).toHaveValue("pune-east");
  await expect(page.getByText("No matching records")).toBeVisible();

  const serializedStorageValues = await page.evaluate(() =>
    JSON.stringify([
      ...Object.values(window.sessionStorage),
      ...Object.values(window.localStorage),
    ]),
  );
  expect(serializedStorageValues).not.toContain(demoEmail);
  expect(serializedStorageValues).not.toContain(demoPassword);
});

test("uses the dashboard when the requested route requires a different role", async ({
  page,
}) => {
  await page.goto("/admin/audit");
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/login" &&
      url.searchParams.get("returnTo") === "/admin/audit",
  );
  await submitDemoCredentials(page);
  await chooseDemoWorkspace(page);

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(
    page.getByRole("link", { name: "Audit history", exact: true }),
  ).toHaveCount(0);
});

test("ignores a return destination outside the workspace", async ({ page }) => {
  await page.goto("/login?returnTo=%2F%2Fexample.invalid%2Foutside");
  await submitDemoCredentials(page);
  await chooseDemoWorkspace(page);
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("resumes a legacy Pets destination saved in a login link", async ({
  page,
}) => {
  const returnTo = new URLSearchParams({
    returnTo: "/patients?source=legacy-login#directory",
  });
  await page.goto(`/login?${returnTo}`);
  await submitDemoCredentials(page);
  await chooseDemoWorkspace(page);

  await expect(page).toHaveURL(/\/pets\?source=legacy-login#directory$/);
  await expect(
    page.getByRole("heading", { name: "Pets", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Pets", exact: true }),
  ).toHaveAttribute("href", "/pets");
});

test("logout blocks Back and direct routes while preserving fictional records", async ({
  page,
}) => {
  await page.addInitScript(() => {
    function detectProtectedContent() {
      if (
        sessionStorage.getItem("vetalya-test:watch-protected") === "yes" &&
        document.querySelector("main table")?.getClientRects().length
      ) {
        sessionStorage.setItem("vetalya-test:protected-content-flashed", "yes");
      }
    }

    new MutationObserver(detectProtectedContent).observe(document, {
      subtree: true,
      childList: true,
      attributes: true,
    });
    window.addEventListener("pageshow", detectProtectedContent);
  });

  await openDemoWorkspace(page, "/pets");
  await page.getByRole("button", { name: "Add record" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Pet", { exact: true }).fill("Indigo");
  await form.getByLabel("Species / breed").fill("Cat / Indie");
  await form.getByLabel("Pet parent").fill("Fictional pet parent");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "Indigo" }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Appointments", exact: true })
    .click();
  await expect(page).toHaveURL(/\/appointments$/);
  const logout = page.getByRole("button", { name: "Log out", exact: true });
  await expect(page.getByRole("table")).toBeVisible();
  await logout.focus();
  await captureAuthScreen(page, "s-d04-log-out");
  await logout.press("Enter");
  await expect(page).toHaveURL((url) => url.pathname === "/login");
  await expect(
    page.getByRole("heading", { name: "Demo sign in" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() =>
      sessionStorage.getItem("vetalya-demo-session-v1"),
    ),
  ).toBeNull();

  await page.evaluate(() =>
    sessionStorage.setItem("vetalya-test:watch-protected", "yes"),
  );
  await page.goBack();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/login" && url.searchParams.get("returnTo") === "/pets",
  );
  await expect(page.getByRole("table")).toHaveCount(0);

  await page.goto("/patients?source=bookmark#directory");
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/login" &&
      url.searchParams.get("returnTo") === "/pets?source=bookmark#directory",
  );
  await expect(page.getByRole("table")).toHaveCount(0);
  expect(
    await page.evaluate(() =>
      sessionStorage.getItem("vetalya-test:protected-content-flashed"),
    ),
  ).toBeNull();
  await page.evaluate(() =>
    sessionStorage.removeItem("vetalya-test:watch-protected"),
  );

  await submitDemoCredentials(page);
  await chooseDemoWorkspace(page);
  await expect(page).toHaveURL(/\/pets\?source=bookmark#directory$/);
  await expect(
    page.getByRole("row").filter({ hasText: "Indigo" }),
  ).toBeVisible();
});

test("the mobile header provides keyboard-accessible logout", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await openDemoWorkspace(page, "/dashboard");
  const logout = page
    .getByRole("banner")
    .getByRole("button", { name: "Log out", exact: true });
  await expect(logout).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await logout.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL((url) => url.pathname === "/login");
});

async function captureAuthScreen(page: Page, name: string) {
  if (process.env.VETALYA_CAPTURE_VISUALS === "1") {
    await page.screenshot({
      path: `docs/screens/visuals/${name}.png`,
      animations: "disabled",
    });
  }
}
