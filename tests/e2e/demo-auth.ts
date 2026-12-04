import { expect, type Page } from "@playwright/test";

export const demoEmail = "demo@example.com";
export const demoPassword = "vetalya-demo";

export async function submitDemoCredentials(
  page: Page,
  password = demoPassword,
) {
  await expect(page.getByLabel("Email", { exact: true })).toHaveValue(
    demoEmail,
  );
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Demo sign in", exact: true }).click();
}

export async function chooseDemoWorkspace(
  page: Page,
  organization = "Green Paws Clinic",
  location = "Pune Main",
) {
  await expect(
    page.getByRole("heading", { name: "Choose your workspace" }),
  ).toBeVisible();
  await page
    .getByRole("combobox", { name: "Organization", exact: true })
    .selectOption({ label: organization });
  await page
    .getByRole("combobox", { name: "Location", exact: true })
    .selectOption({ label: location });
  await page.getByRole("button", { name: "Continue to workspace" }).click();
}

export async function openDemoWorkspace(page: Page, destination: string) {
  await page.goto(destination);
  await expect(
    page.getByRole("heading", { name: "Demo sign in" }),
  ).toBeVisible();
  await submitDemoCredentials(page);
  await chooseDemoWorkspace(page);
  await expect(page).toHaveURL((url) => url.pathname === destination);
}
