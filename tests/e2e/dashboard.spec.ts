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
  pet: string,
  fields: Record<string, string>,
): DemoAppointment {
  return {
    id: `dashboard-test-${pet.toLowerCase()}`,
    revision: 1,
    values: {
      pet,
      caregiver: "Fictional pet parent",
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
    const key = "vetalya-demo-v3";
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, JSON.stringify(records));
    }
  }, snapshot);
}

const schedule = (page: Page) =>
  page.getByRole("region", { name: /today.s schedule/i });

const summary = (page: Page, label: RegExp) =>
  page
    .getByRole("region", { name: /today.s appointment counts/i })
    .getByRole("link", { name: label });

async function expectCount(page: Page, label: RegExp, count: number) {
  await expect(summary(page, label)).toHaveAccessibleName(
    new RegExp(`^${label.source} ${count}$`, label.flags),
  );
}

function scheduleRow(page: Page, pet: string) {
  return schedule(page)
    .getByRole("list", { name: /today.s appointments/i })
    .getByRole("listitem")
    .filter({ hasText: pet });
}

function appointmentInList(page: Page, pet: string) {
  return page.getByRole("row").filter({ hasText: pet });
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

test("books and checks in a Pet from today's schedule, updating the directory and calendar", async ({
  page,
}) => {
  await seedDashboard(page, { [mainScope]: [] });
  await openDemoWorkspace(page, "/dashboard");

  await expectCount(page, /today/i, 0);
  await expectCount(page, /checked in/i, 0);
  await expectCount(page, /unscheduled/i, 0);

  await page
    .getByRole("button", { name: "Book appointment", exact: true })
    .click();
  const form = page.getByRole("dialog");
  await expect(form.getByLabel("Date", { exact: true })).toHaveValue(
    clinicToday,
  );
  await form.getByLabel("Time", { exact: true }).fill("11:15");
  await form.getByLabel("Pet", { exact: true }).fill("Quill");
  await form
    .getByLabel("Pet parent", { exact: true })
    .fill("Fictional pet parent");
  await form.getByLabel("Doctor", { exact: true }).fill("Dr. Saha");
  await form.getByLabel("Service", { exact: true }).fill("Demo wellness visit");
  await form.getByRole("button", { name: "Save record", exact: true }).click();
  await expect(form).toBeHidden();

  const todaysSchedule = schedule(page);
  await expect(todaysSchedule).toContainText("11:15");
  await expect(todaysSchedule).toContainText("Dr. Saha");
  await expect(todaysSchedule).toContainText("Confirmed");
  await expectCount(page, /today/i, 1);
  await expect(
    scheduleRow(page, "Quill").getByText("Next", { exact: true }),
  ).toBeVisible();

  await todaysSchedule
    .getByRole("button", { name: "Open appointment: Quill", exact: true })
    .click();
  const details = page.getByRole("dialog", { name: "Appointment details" });
  await expect(details).toContainText("Demo wellness visit");
  await expect(details).toContainText(/17 Dec(?:ember)? 2026/);
  await details
    .getByRole("button", { name: "Edit appointment", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Edit · Appointments" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    todaysSchedule.getByRole("button", { name: "Open appointment: Quill" }),
  ).toBeFocused();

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
  await expect(
    todaysSchedule.getByRole("heading", { name: "Today’s schedule" }),
  ).toBeFocused();
  await expectCount(page, /today/i, 1);
  await expectCount(page, /checked in/i, 1);
  await expect(todaysSchedule.getByText("Next", { exact: true })).toHaveCount(
    0,
  );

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
  await expectCount(page, /today/i, 6);
  await expectCount(page, /checked in/i, 1);
  await expectCount(page, /waiting/i, 2);
  await expectCount(page, /unscheduled/i, 1);
  await expect(
    page.getByRole("heading", { name: "Recent notices" }),
  ).toBeVisible();
  await expect(
    page.getByText("Milo has checked in", { exact: true }),
  ).toBeVisible();
  await expect(todaysSchedule.getByText(/Now.*1:30\s*am IST/i)).toBeVisible();
  await expect(
    scheduleRow(page, "Juniper").getByText("Next", { exact: true }),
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
  await expectCount(page, /today/i, 6);
  await expectCount(page, /waiting/i, 2);

  await summary(page, /today/i).click();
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
  await expectCount(page, /today/i, 1);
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
    name: "Register Pet",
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
  const view = todaysSchedule.getByRole("combobox", { name: "View" });
  await expect(view).toHaveValue("cards");
  await view.selectOption({ label: "List" });
  await expect(open).toBeVisible();
  await view.selectOption({ label: "Cards" });
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeVisible();
  for (const action of [book, register, open, checkIn, view]) {
    expect((await action.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  await register.focus();
  await page.keyboard.press("Enter");
  const petForm = page.getByRole("dialog", { name: "Add · Pets" });
  await expect(petForm.getByLabel("Pet", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(petForm).toBeHidden();
  await expect(register).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await captureDashboard(page, "s-013-mobile");

  await page
    .getByLabel("Demo scenario")
    .selectOption({ label: "Subscription expired" });
  await expect(
    page.getByText("Subscription expired. This workspace is read-only."),
  ).toBeVisible();
  await expect(open).toBeVisible();
  await expectCount(page, /waiting/i, 1);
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

test("keeps role panels scoped and links to existing clinic records", async ({
  page,
}) => {
  await seedDashboard(page, {
    [mainScope]: [
      appointment("Aster", { date: clinicToday, status: "Waiting" }),
    ],
    [eastScope]: [
      appointment("Pepper", { date: clinicToday, status: "Waiting" }),
    ],
  });
  await openDemoWorkspace(page, "/dashboard");

  const role = page.getByLabel("Demo role");
  const waitingRoom = page.getByRole("region", { name: "Waiting room" });
  const workload = page.getByRole("region", { name: "Veterinarian workload" });
  const billing = page.getByRole("region", { name: "Billing metadata" });
  const drafts = page.getByRole("region", { name: "Location drafts" });
  const notices = page.getByRole("region", { name: "Recent notices" });

  await expect(workload).toContainText("Dr. Mehta");
  for (const width of [1440, 1024, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(schedule(page)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }

  await role.selectOption({ label: "Clinic manager" });
  await expect(workload).toContainText("Dr. Mehta");

  await role.selectOption({ label: "Receptionist" });
  await expect(waitingRoom).toContainText("Aster");
  await expect(
    waitingRoom.getByRole("link", { name: "View waiting appointments" }),
  ).toHaveAttribute("href", /date=2026-12-17&status=Waiting/);
  await expect(
    billing.getByRole("link", { name: "View billing" }),
  ).toHaveAttribute("href", /^\/billing/);
  await expect(drafts).toHaveCount(0);
  await expect(workload).toHaveCount(0);

  await page
    .getByRole("combobox", { name: "Location", exact: true })
    .selectOption({ label: "Pune East" });
  await expect(waitingRoom).toContainText("Pepper");
  await expect(waitingRoom).not.toContainText("Aster");
  await expect(notices).toContainText("Milo has checked in");
  await page
    .getByRole("combobox", { name: "Location", exact: true })
    .selectOption({ label: "Pune Main" });
  await role.selectOption({ label: "Veterinarian" });
  await expect(
    drafts.getByRole("link", { name: "View consultations" }),
  ).toHaveAttribute("href", /^\/consultations/);
  await expect(
    drafts.getByRole("link", { name: "View prescriptions" }),
  ).toHaveAttribute("href", /^\/prescriptions/);
  await drafts
    .getByRole("link", { name: "Continue consultation for Bruno" })
    .click();
  await expect(
    page.getByRole("button", { name: "Continue consultation", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to dashboard" }).click();
  await expect(drafts).toBeVisible();
  await expect(billing).toHaveCount(0);
  await expect(workload).toHaveCount(0);

  await role.selectOption({ label: "Veterinary assistant" });
  await expect(schedule(page)).toContainText("Aster");
  await expect(notices).toBeVisible();
  await expect(billing).toHaveCount(0);
  await expect(drafts).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Start consultation" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Check in Aster" }),
  ).toHaveCount(0);
});

test("recovers from filtered, empty, and failed schedule reads", async ({
  page,
}) => {
  await seedDashboard(page, {
    [mainScope]: [appointment("Quill", { date: clinicToday })],
  });
  await openDemoWorkspace(page, "/dashboard");
  const todaysSchedule = schedule(page);
  const scenario = page.getByLabel("Demo scenario");
  const search = todaysSchedule.getByRole("searchbox", {
    name: "Search schedule",
  });

  await search.fill("No such Pet");
  await expect(
    todaysSchedule.getByText("No appointments match these filters"),
  ).toBeVisible();
  await expectCount(page, /today/i, 1);
  await todaysSchedule.getByRole("button", { name: "Clear filters" }).click();
  await expect(todaysSchedule).toContainText("Quill");

  await scenario.selectOption({ label: "Slow response" });
  await expect(
    todaysSchedule.getByText("Loading today’s appointments…"),
  ).toBeAttached();
  await expect(todaysSchedule).toContainText("Quill");

  await scenario.selectOption({ label: "Empty dataset" });
  await expect(
    todaysSchedule.getByText("No appointments scheduled for today"),
  ).toBeVisible();
  await expectCount(page, /today/i, 0);
  await expect(
    todaysSchedule.getByRole("button", { name: "Book appointment for today" }),
  ).toBeEnabled();

  await scenario.selectOption({ label: "Server error" });
  await expect(todaysSchedule.getByRole("alert")).toContainText(
    "Service unavailable",
  );
  await todaysSchedule.getByRole("button", { name: "Try again" }).click();
  await expect(todaysSchedule.getByRole("alert")).toContainText(
    "Service unavailable",
  );
  await expect(todaysSchedule).not.toContainText("Quill");

  await scenario.selectOption({ label: "Forbidden" });
  await expect(todaysSchedule.getByRole("alert")).toContainText(
    "Access denied",
  );
  await expect(todaysSchedule).not.toContainText("Quill");
  await scenario.selectOption({ label: "Success" });
  await expect(todaysSchedule).toContainText("Quill");

  await page.getByLabel("Demo role").selectOption({ label: "Platform admin" });
  await expect(page).toHaveURL(/\/admin$/);
  await page.goto("/dashboard");
  await expect(
    page.getByRole("heading", { name: "Access denied" }),
  ).toBeVisible();
  await expect(todaysSchedule).toHaveCount(0);
});
