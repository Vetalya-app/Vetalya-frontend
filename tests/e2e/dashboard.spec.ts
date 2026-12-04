import { expect, test, type Page } from "@playwright/test";
import { openDemoWorkspace } from "./demo-auth";

const clinicToday = "2026-12-17";
const mainScope = "green-paws/pune-main:appointments";
const eastScope = "green-paws/pune-east:appointments";

type DemoAppointment = {
  id: string;
  revision: number;
  values: Record<string, string>;
};

test.use({ timezoneId: "America/Los_Angeles" });

function appointment(
  patient: string,
  fields: Record<string, string>,
): DemoAppointment {
  return {
    id: `dashboard-test-${patient.toLowerCase()}`,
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

async function seedDashboard(
  page: Page,
  snapshot: Record<string, DemoAppointment[]>,
) {
  // Set the clinic clock to 01:30 on 17 December, before midnight on the browser's date.
  await page.clock.setFixedTime(new Date("2026-12-16T20:00:00Z"));
  await page.addInitScript((records) => {
    const key = "vetalya-demo-v2";
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, JSON.stringify(records));
    }
  }, snapshot);
}

const schedule = (page: Page) =>
  page.getByRole("region", { name: /today.s schedule/i });

const summary = (page: Page, label: RegExp) =>
  page.getByRole("link", { name: label });

async function expectCount(page: Page, label: RegExp, count: number) {
  await expect(summary(page, label)).toHaveAccessibleName(
    new RegExp(`^${count} ${label.source}$`, label.flags),
  );
}

function appointmentInList(page: Page, patient: string) {
  return page.getByRole("row").filter({ hasText: patient });
}

async function openOverview(page: Page) {
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Overview", exact: true })
    .click();
  await expect(schedule(page)).toBeVisible();
}

async function captureDashboard(page: Page, screen: string) {
  if (process.env.VETALYA_CAPTURE_DASHBOARD === "1") {
    await page.screenshot({
      path: `docs/screens/visuals/${screen}.png`,
      animations: "disabled",
    });
  }
}

test("books and checks in a patient from today's schedule, updating the directory and calendar", async ({
  page,
}) => {
  await seedDashboard(page, { [mainScope]: [] });
  await openDemoWorkspace(page, "/dashboard");

  await expectCount(page, /today.s bookings/i, 0);
  await expectCount(page, /checked in/i, 0);
  await expectCount(page, /upcoming/i, 0);

  await page
    .getByRole("button", { name: "Book appointment", exact: true })
    .click();
  const form = page.getByRole("dialog");
  await expect(form.getByLabel("Date", { exact: true })).toHaveValue(
    clinicToday,
  );
  await form.getByLabel("Time", { exact: true }).fill("11:15");
  await form.getByLabel("Patient", { exact: true }).fill("Quill");
  await form
    .getByLabel("Caregiver", { exact: true })
    .fill("Fictional caregiver");
  await form.getByLabel("Doctor", { exact: true }).fill("Dr. Saha");
  await form.getByLabel("Service", { exact: true }).fill("Demo wellness visit");
  await form.getByRole("button", { name: "Save record", exact: true }).click();
  await expect(form).toBeHidden();

  const todaysSchedule = schedule(page);
  await expect(todaysSchedule).toContainText("11:15");
  await expect(todaysSchedule).toContainText("Dr. Saha");
  await expect(todaysSchedule).toContainText("Confirmed");
  await expectCount(page, /today.s bookings/i, 1);
  await expectCount(page, /upcoming/i, 1);

  await todaysSchedule
    .getByRole("button", { name: "Open appointment: Quill", exact: true })
    .click();
  const details = page.getByRole("dialog", { name: "Appointment details" });
  await expect(details).toContainText("Demo wellness visit");
  await expect(details).toContainText(/17 Dec(?:ember)? 2026/);
  await details.getByRole("button", { name: "Close", exact: true }).click();

  const checkIn = todaysSchedule.getByRole("button", {
    name: "Check in Quill",
    exact: true,
  });
  await checkIn.click();
  await expect(todaysSchedule).toContainText("Checked in");
  await expect(
    page.getByText("Quill checked in.", { exact: true }),
  ).toBeVisible();
  await expect(checkIn).toHaveCount(0);
  await expectCount(page, /today.s bookings/i, 1);
  await expectCount(page, /checked in/i, 1);
  await expectCount(page, /upcoming/i, 0);

  await summary(page, /checked in/i).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/appointments" &&
      url.searchParams.get("date") === clinicToday &&
      url.searchParams.get("status") === "Checked in",
  );
  await expect(appointmentInList(page, "Quill")).toContainText("Checked in");

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Calendar", exact: true })
    .click();
  await page.getByRole("button", { name: "Day", exact: true }).click();
  await expect(page.getByRole("button", { name: /Quill/ })).toContainText(
    "Checked in",
  );
});

test("filters today's schedule, opens matching lists, and switches clinic locations", async ({
  page,
}) => {
  await seedDashboard(page, {
    [mainScope]: [
      appointment("Aster", {
        date: clinicToday,
        time: "09:15",
        status: "Waiting",
      }),
      appointment("Clove", {
        date: clinicToday,
        time: "00:15",
        doctor: "Dr. Iyer",
      }),
      appointment("Juniper", {
        date: clinicToday,
        time: "09:45",
        doctor: "Dr. Iyer",
      }),
      appointment("Mango", {
        date: clinicToday,
        time: "12:00",
        doctor: "Dr. Iyer",
        status: "Waiting",
      }),
      appointment("Cotton", {
        date: clinicToday,
        time: "10:15",
        status: "Checked in",
      }),
      appointment("Sparrow", { date: clinicToday, status: "Cancelled" }),
      appointment("Birch", {}),
      appointment("Mica", { date: "2026-12-16" }),
    ],
    [eastScope]: [appointment("Pepper", { date: clinicToday })],
  });
  await openDemoWorkspace(page, "/dashboard");
  const todaysSchedule = schedule(page);

  await expect(todaysSchedule).toContainText("Aster");
  await expect(todaysSchedule).toContainText("Juniper");
  await expect(todaysSchedule).not.toContainText("Birch");
  await expect(todaysSchedule).not.toContainText("Mica");
  await expectCount(page, /today.s bookings/i, 6);
  await expectCount(page, /checked in/i, 1);
  await expectCount(page, /waiting/i, 2);
  await expectCount(page, /upcoming/i, 1);
  await expect(summary(page, /unscheduled/i)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Recent activity" }),
  ).toBeVisible();
  await expect(
    page.getByText("Milo has checked in", { exact: true }),
  ).toBeVisible();
  await captureDashboard(page, "s-013");

  await todaysSchedule
    .getByRole("combobox", { name: "Veterinarian", exact: true })
    .selectOption("Dr. Iyer");
  await todaysSchedule
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("Waiting");
  await expect(todaysSchedule).toContainText("Mango");
  await expect(todaysSchedule).not.toContainText("Aster");
  await expect(todaysSchedule).not.toContainText("Juniper");
  await expectCount(page, /today.s bookings/i, 6);
  await expectCount(page, /waiting/i, 2);

  await summary(page, /upcoming/i).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/appointments" &&
      url.searchParams.get("date") === clinicToday &&
      url.searchParams.get("status") === "Confirmed" &&
      url.searchParams.get("from") === "01:30",
  );
  await expect(appointmentInList(page, "Juniper")).toBeVisible();
  await expect(appointmentInList(page, "Clove")).toHaveCount(0);
  await expect(appointmentInList(page, "Mango")).toHaveCount(0);

  await openOverview(page);
  await summary(page, /today.s bookings/i).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/appointments" &&
      url.searchParams.get("date") === clinicToday &&
      !url.searchParams.has("status"),
  );
  await expect(appointmentInList(page, "Aster")).toBeVisible();
  await expect(appointmentInList(page, "Sparrow")).toBeVisible();
  await expect(appointmentInList(page, "Mica")).toHaveCount(0);
  await expect(appointmentInList(page, "Birch")).toHaveCount(0);

  await openOverview(page);
  await summary(page, /waiting/i).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/appointments" &&
      url.searchParams.get("date") === clinicToday &&
      url.searchParams.get("status") === "Waiting",
  );
  await expect(appointmentInList(page, "Mango")).toBeVisible();
  await expect(appointmentInList(page, "Juniper")).toHaveCount(0);

  await openOverview(page);
  await summary(page, /unscheduled/i).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/appointments" &&
      url.searchParams.get("date") === "unscheduled",
  );
  await expect(appointmentInList(page, "Birch")).toBeVisible();
  await expect(appointmentInList(page, "Juniper")).toHaveCount(0);

  await openOverview(page);
  await todaysSchedule
    .getByRole("combobox", { name: "Veterinarian", exact: true })
    .selectOption("Dr. Iyer");
  await todaysSchedule
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("Waiting");
  await expect(todaysSchedule).toContainText("Mango");

  await page
    .getByRole("combobox", { name: "Location", exact: true })
    .selectOption({ label: "Pune East" });
  await expect(todaysSchedule).toContainText("Pepper");
  await expect(todaysSchedule).not.toContainText("Mango");
  await expectCount(page, /today.s bookings/i, 1);
});

test("keeps the phone schedule readable and preserves read-only access", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedDashboard(page, {
    [mainScope]: [
      appointment("Aster", {
        date: clinicToday,
        time: "09:15",
        status: "Waiting",
      }),
    ],
  });
  await openDemoWorkspace(page, "/dashboard");

  const todaysSchedule = schedule(page);
  const book = page.getByRole("button", {
    name: "Book appointment",
    exact: true,
  });
  const register = page.getByRole("button", {
    name: "Register patient",
    exact: true,
  });
  const open = todaysSchedule.getByRole("button", {
    name: "Open appointment: Aster",
    exact: true,
  });
  const checkIn = todaysSchedule.getByRole("button", {
    name: "Check in Aster",
    exact: true,
  });
  await expect(book).toBeVisible();
  await expect(register).toBeVisible();
  await expect(open).toBeVisible();
  await expect(checkIn).toBeVisible();
  await register.click();
  const patientForm = page.getByRole("dialog", { name: "Add · Patients" });
  await expect(patientForm.getByLabel("Pet", { exact: true })).toBeVisible();
  await patientForm.getByRole("button", { name: "Close", exact: true }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await captureDashboard(page, "s-013-mobile");

  await page
    .getByLabel("Demo scenario")
    .selectOption({ label: "Subscription expired" });
  await expect(open).toBeVisible();
  await expect(book).toHaveCount(0);
  await expect(register).toHaveCount(0);
  await expect(checkIn).toHaveCount(0);
  await open.click();
  const details = page.getByRole("dialog", { name: "Appointment details" });
  await expect(details).toContainText("Aster");
  await expect(
    details.getByRole("button", { name: "Edit appointment" }),
  ).toHaveCount(0);
  await details.getByRole("button", { name: "Close", exact: true }).click();

  await page.getByLabel("Demo scenario").selectOption({ label: "Success" });
  await page
    .getByLabel("Demo role")
    .selectOption({ label: "Veterinary assistant" });
  await expect(open).toBeVisible();
  await expect(book).toHaveCount(0);
  await expect(register).toHaveCount(0);
  await expect(checkIn).toHaveCount(0);
});
