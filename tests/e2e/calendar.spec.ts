import { expect, test, type Page } from "@playwright/test";
import { openDemoWorkspace } from "./demo-auth";

const mainLocation = "green-paws/pune-main:appointments";
const eastLocation = "green-paws/pune-east:appointments";
const clinicToday = "2026-12-17";

type AppointmentFixture = {
  id: string;
  revision: number;
  values: Record<string, string>;
};

test.use({ timezoneId: "America/Los_Angeles" });

function fixture(
  patient: string,
  fields: Record<string, string>,
): AppointmentFixture {
  return {
    id: `calendar-test-${patient.toLowerCase().replaceAll(" ", "-")}`,
    revision: 1,
    values: {
      patient,
      caregiver: "Fictional caregiver",
      doctor: "Dr. Mehta",
      service: "Demo wellness visit",
      time: "11:05",
      status: "Confirmed",
      ...fields,
    },
  };
}

async function seedCalendar(
  page: Page,
  locations: Record<string, AppointmentFixture[]>,
) {
  // The clinic is already on 17 December while this browser is on 16 December.
  await page.clock.setFixedTime(new Date("2026-12-16T19:00:00Z"));
  await page.addInitScript((snapshot) => {
    const key = "vetalya-demo-v2";
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, JSON.stringify(snapshot));
    }
  }, locations);
}

async function captureCalendar(page: Page, screen: string) {
  if (process.env.VETALYA_CAPTURE_CALENDAR === "1") {
    await page.screenshot({
      path: `docs/screens/visuals/${screen}.png`,
      animations: "disabled",
    });
  }
}

test("prefills a calendar slot, saves a custom date and time, and reopens the booking after refresh", async ({
  page,
}) => {
  await seedCalendar(page, { [mainLocation]: [] });
  await openDemoWorkspace(page, "/calendar");
  await page.getByRole("button", { name: "Day", exact: true }).click();

  const jump = page.getByLabel("Jump to date", { exact: true });
  await jump.fill("2026-12-18");
  await page
    .getByRole("button", { name: "Book 9:00 am on 18 December 2026" })
    .click();

  const form = page.getByRole("dialog");
  const date = form.getByLabel("Date", { exact: true });
  const time = form.getByLabel("Time", { exact: true });
  await expect(date).toHaveValue("2026-12-18");
  await expect(time).toHaveValue("09:00");

  await form
    .getByLabel("Suggested time", { exact: true })
    .selectOption("10:00");
  await expect(time).toHaveValue("10:00");
  await date.fill("2026-12-21");
  await time.fill("10:45");
  const summary = form.getByRole("status", {
    name: "Selected appointment slot",
  });
  await expect(summary).toContainText(/21 Dec(?:ember)? 2026/);
  await expect(summary).toContainText("10:45");
  await expect(summary).toContainText("Asia/Kolkata");

  await form.getByLabel("Patient", { exact: true }).fill("Quill");
  await form
    .getByLabel("Caregiver", { exact: true })
    .fill("Fictional caregiver");
  await form.getByLabel("Doctor", { exact: true }).fill("Dr. Saha");
  await form.getByLabel("Service", { exact: true }).fill("Demo wellness visit");
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form).toBeHidden();

  await jump.fill("2026-12-18");
  await expect(page.getByRole("button", { name: /Quill/ })).toHaveCount(0);
  await jump.fill("2026-12-21");
  const booking = page.getByRole("button", { name: /Quill/ });
  await expect(booking).toBeVisible();
  await expect(booking).toContainText("10:45");
  await expect(booking).toContainText("Confirmed");
  await page.reload();
  await expect(jump).toHaveValue("2026-12-21");
  await expect(
    page.getByRole("button", { name: "Day", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(booking).toBeVisible();
  await captureCalendar(page, "s-019");

  await booking.click();
  const details = page.getByRole("dialog", { name: "Appointment details" });
  await expect(details.getByRole("heading", { name: "Quill" })).toBeVisible();
  await expect(details).toContainText("Dr. Saha");
  await expect(details).toContainText("Demo wellness visit");
});

test("navigates day, week and month views across dates in the clinic timezone", async ({
  page,
}) => {
  await seedCalendar(page, {
    [mainLocation]: [
      fixture("Biscuit", { date: "2026-12-15", time: "09:00" }),
      fixture("Milo", {
        date: "2026-12-16",
        time: "09:30",
        status: "Checked in",
      }),
      fixture("Today patient", { date: clinicToday }),
      fixture("Bruno", { date: clinicToday, time: "13:15", status: "Waiting" }),
      fixture("Coco", { date: "2026-12-18", time: "10:00" }),
    ],
  });
  await openDemoWorkspace(page, "/calendar");

  const view = (name: string) =>
    page.getByRole("button", { name, exact: true });
  const jump = page.getByLabel("Jump to date", { exact: true });
  await expect(view("Week")).toHaveAttribute("aria-pressed", "true");
  await expect(jump).toHaveValue(clinicToday);
  await expect(
    page.getByRole("button", { name: "Show 17 December 2026 in Day view" }),
  ).toHaveAttribute("aria-current", "date");
  await expect(
    page.getByRole("button", { name: /Today patient/ }),
  ).toBeVisible();
  await captureCalendar(page, "s-020");

  await view("Day").click();
  await jump.fill("2026-12-31");
  await view("Next").click();
  await expect(jump).toHaveValue("2027-01-01");
  await view("Previous").click();
  await expect(jump).toHaveValue("2026-12-31");

  await view("Month").click();
  await expect(view("Month")).toHaveAttribute("aria-pressed", "true");
  await view("Next").click();
  await expect(jump).toHaveValue(/^2027-01-/);
  await view("Today").click();
  await expect(jump).toHaveValue(clinicToday);
  await captureCalendar(page, "s-021");
  await page
    .getByRole("region", { name: "Monthly appointment calendar" })
    .getByRole("button", { name: "Show 17 December 2026 in Day view" })
    .click();
  await expect(view("Day")).toHaveAttribute("aria-pressed", "true");
  await expect(jump).toHaveValue(clinicToday);
  await view("Week").click();
  await view("Next").click();
  await expect(jump).toHaveValue("2026-12-24");
});

test("combines veterinarian and status filters, isolates locations and respects read-only access", async ({
  page,
}) => {
  await seedCalendar(page, {
    [mainLocation]: [
      ...Array.from({ length: 100 }, (_, index) =>
        fixture(`Other date ${index + 1}`, { date: "2026-11-03" }),
      ),
      fixture("Bruno", { date: clinicToday, time: "09:10" }),
      fixture("Milo", {
        date: clinicToday,
        doctor: "Dr. Iyer",
        status: "Waiting",
      }),
      fixture("Luna", { date: clinicToday, status: "Waiting" }),
    ],
    [eastLocation]: [fixture("Pepper", { date: clinicToday })],
  });
  await openDemoWorkspace(page, "/calendar");
  await page.getByRole("button", { name: "Day", exact: true }).click();

  const booking = (name: RegExp) => page.getByRole("button", { name });
  await expect(booking(/Bruno/)).toBeVisible();
  await expect(booking(/Milo/)).toBeVisible();
  await expect(booking(/Luna/)).toBeVisible();
  await page
    .getByRole("combobox", { name: "Veterinarian", exact: true })
    .selectOption("Dr. Mehta");
  await page
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("Waiting");
  await expect(booking(/Bruno/)).toHaveCount(0);
  await expect(booking(/Milo/)).toHaveCount(0);
  await expect(booking(/Luna/)).toBeVisible();
  await expect(booking(/Book 9:00 am on 17 December 2026/)).toHaveCount(0);

  await page
    .getByRole("combobox", { name: "Location", exact: true })
    .selectOption({ label: "Pune East" });
  await expect(booking(/Luna/)).toHaveCount(0);
  await expect(booking(/Pepper/)).toBeVisible();

  await page
    .getByLabel("Demo scenario")
    .selectOption({ label: "Subscription expired" });
  await expect(
    page.getByRole("button", { name: "Book appointment", exact: true }),
  ).toHaveCount(0);
  await expect(booking(/^Book \d/)).toHaveCount(0);
  await booking(/Pepper/).click();
  const details = page.getByRole("dialog", { name: "Appointment details" });
  await expect(details.getByRole("heading", { name: "Pepper" })).toBeVisible();
  await expect(
    details.getByRole("button", { name: "Edit appointment" }),
  ).toHaveCount(0);
  await details.getByRole("button", { name: "Close", exact: true }).click();

  await page.getByLabel("Demo scenario").selectOption({ label: "Success" });
  await page
    .getByLabel("Demo role")
    .selectOption({ label: "Veterinary assistant" });
  await expect(booking(/Pepper/)).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Book appointment", exact: true }),
  ).toHaveCount(0);
  await expect(booking(/^Book \d/)).toHaveCount(0);
});

test("defaults to the daily agenda on a narrow phone and assigns a date to an older booking", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedCalendar(page, { [mainLocation]: [fixture("Legacy Coco", {})] });
  await openDemoWorkspace(page, "/calendar");

  await expect(
    page.getByRole("button", { name: "Day", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  const jump = page.getByLabel("Jump to date", { exact: true });
  await expect(jump).toHaveValue(clinicToday);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );

  await expect(
    page.getByRole("heading", { name: "Unscheduled appointments" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Legacy Coco/ }).click();
  const details = page.getByRole("dialog", { name: "Appointment details" });
  await details
    .getByRole("button", { name: "Assign date", exact: true })
    .click();
  const form = page.getByRole("dialog");
  await expect(form.getByLabel("Time", { exact: true })).toHaveValue("11:05");
  await form.getByLabel("Date", { exact: true }).fill(clinicToday);
  await form.getByRole("button", { name: "Save record" }).click();
  await expect(form).toBeHidden();
  await expect(
    page.getByRole("heading", { name: "Unscheduled appointments" }),
  ).toHaveCount(0);
  const scheduled = page
    .getByRole("region", { name: "Daily appointment agenda" })
    .getByRole("button", { name: /Legacy Coco/ });
  await expect(scheduled).toBeVisible();
  await expect(scheduled).toContainText("11:05");
  await expect(scheduled).toContainText("Confirmed");
});
