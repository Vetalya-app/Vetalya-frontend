# Vetalya UI context

Vetalya is a veterinary clinic workspace for India. The product name is **Vetalya** and the tagline is **Every Pet. Health. Always.** The main users are receptionists, veterinarians, clinic managers, and organization administrators. Platform administrators work in a separate area.

This guide describes the current runnable frontend. Use it to understand the UI and design additions that fit the same workflows.

## Open the demo

Use Node 22.13 or newer in the Node 22 series. Install dependencies with `npm ci`, then start the app with `npm run dev`. Open [the local demo](http://localhost:3000).

Sign in with fictional email `demo@example.com` and password `vetalya-demo`. Choose **Green Paws Clinic → Pune Main** for the main workflow. **Pune East** is a second location of the same organization, and **Demo Solo Practice → Mumbai Main** is a separate organization.

- **Organization admin** opens the broad clinic demo, including Doctors & staff. Switch **Demo role** to **Veterinarian** to try the clinical workflow, or to **Veterinary assistant** to review restricted actions. **Platform admin** opens the separate platform workspace.
- The **Demo scenario** control can exercise slow loading, empty results, validation errors, service failures, and subscription-expired access. **Reset demo data** restores fictional fixtures after confirmation.
- Protected bookmarks resume after sign-in and workspace selection when the destination is permitted. The active demo session and workspace survive a same-tab refresh. **Log out** clears the session and cached queries, and saved fictional records are available at the next sign-in.

## Layout and visual style

Use the fixed 246 px navy sidebar on desktop with the Vetalya logo, organization and location selectors, and role-filtered navigation. The header carries breadcrumbs, a notifications shortcut where permitted, and the demo role selector in mock mode. Use the page heading for orientation, then keep the primary action close to the content it affects. At 760 px and below, the sidebar becomes a labeled navigation dialog and **Log out** is available in the header.

| Foundation                | Current UI                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------------------- |
| Navigation and headlines  | Brand navy `#173B65`                                                                                 |
| Brand accent              | Teal `#20938F`                                                                                       |
| Primary actions and focus | Dark teal `#16716E`                                                                                  |
| Brand highlight           | Coral `#FF9568`                                                                                      |
| Surfaces                  | Pale canvas `#F8FAF9`, white panels, and pale teal `#E8F3F1` for contextual emphasis.                |
| Text and shape            | System UI font, navy headings, readable body text, light borders, and the shared 8 px control radius |
| Status and motion         | Use visible status words alongside color. Keep motion and decorative elements secondary to the task. |

Reuse the shared colors, controls, logo, and icons. Let toolbars wrap on narrow screens. Use readable cards and single-column forms on phones. Keep wide tables and Week or Month calendar grids scrollable within their own region.

Use **Pet** and **Pets** in the UI, and **Pet parent** for the contact label. Use concrete actions such as **Register Pet**, **Check in**, and **Save record**. Format dates in Indian English, clinic appointments in `Asia/Kolkata`, and amounts in INR. [Shared stylesheet](../src/app/globals.css) · [Brand guidelines](design-system/BRAND_GUIDELINES.md)

## Screens and navigation

| Area              | Routes                                                                                                     | What staff do there                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entry             | `/`, `/login`, `/select-workspace`                                                                         | Sign in, choose a workspace, and resume a permitted destination.                                                                                                 |
| Overview          | `/dashboard`                                                                                               | Review today’s schedule, linked counts, the waiting room, and recent notices. Book appointments, register Pets, open charts, and check in eligible Pets.         |
| Appointments      | `/appointments`, `/calendar`                                                                               | Browse and filter bookings, open details, book from a calendar slot, edit date and time, check in, and confirm cancellation where permitted.                     |
| Pets              | `/pets`, `/pets/[petId]`                                                                                   | Search, register and edit Pets. Click a Pet name to open its chart, review visits and prescriptions, and start permitted work. `/patients` is a legacy redirect. |
| Clinical records  | `/consultations`, `/prescriptions`                                                                         | Review linked records and work on permitted drafts. Finalized consultations and issued prescriptions open for read-only review.                                  |
| Billing           | `/billing`                                                                                                 | Review and maintain permitted invoice metadata with INR amounts.                                                                                                 |
| Clinic management | `/team`, `/scheduling`, `/services`, `/subscriptions`                                                      | Review doctors and staff, weekly availability, clinic services, and illustrative subscription plans.                                                             |
| Clinic settings   | `/notifications`, `/settings`, `/verification`, `/onboarding`                                              | Review notices, edit clinic profile metadata, and use the demo onboarding or professional verification forms.                                                    |
| Platform          | `/admin`, `/admin/organizations`, `/admin/veterinarians`, `/admin/plans`, `/admin/coupons`, `/admin/audit` | Review organization and plan metadata, manually review fictional vet submissions, and inspect platform audit records.                                            |

## The day-to-day clinic flow

### Find and book a visit

The clinic overview header shows a greeting, today’s date in Indian English, and the active location. **Book appointment** and **Register Pet** appear when the role can create those records. The four linked counts are **Today**, **Waiting**, **Checked in**, and **Unscheduled**. All four reflect the active location. **Unscheduled** includes legacy time-only bookings.

**Today’s schedule** takes most of the desktop space. Each row or card shows time, Pet, veterinarian, and status. The chronological list shows the current clinic time and marks the next Confirmed appointment. Schedule filters narrow the displayed rows and cards. On phones, the schedule defaults to Cards at 620 px and below, and the secondary panels stack beneath it.

**Waiting room** lists today’s Waiting appointments in the active location. Receptionists can open billing metadata. Veterinarians can find consultation and prescription drafts for the location, and managers and organization admins can see booking counts by the recorded veterinarian name. **Recent notices** shows existing notifications for the active organization. These panels follow the current resource permissions. An individual veterinarian agenda, queue arrival times and wait estimates need additional service data. [Clinic overview spec](screens/dashboard/s-013-clinic-overview.md)

The calendar has **Day**, **Week**, and **Month**, with **Today**, **Previous**, **Next**, and **Jump to date**. Week is the default on wider screens and Day is the default on phones. The calendar keeps the selected view and date in the URL. Choosing an open time slot prefills the booking form. Use distinct **Date** and **Time** controls with suggested times and an editable time field. A new demo booking saves as Confirmed and appears on its saved day after refresh.

Use **Check in** for an eligible Confirmed or Waiting record. Changes refresh the schedule, calendar, and directory. Confirming cancellation keeps the record visible with a Cancelled status. Older time-only bookings keep their saved time and can be assigned a date by a permitted user. [Appointment lifecycle](workflows/APPOINTMENT_LIFECYCLE.md)

### Open the Pet chart and continue care

Click the **Pet name itself**, such as **Bruno**, from the directory, schedule, calendar, or a linked clinical or billing record. Keep appointment details, edits, and check-in as separate controls. Build chart links from verified Pet IDs. Older name-only records remain readable in their directories as plain text. The page resolves the Pet in the active organization and checks location and resource grants for related records.

The chart leads with **Overview**, **History**, and **Prescriptions**. Its compact overview shows available Pet and Pet parent details, the last recorded visit, the next appointment, and the latest prescription. Use History to search and filter visit-linked records, expand a visit, and open its details. A verified appointment or consultation link carries the originating visit into the chart. Returning to the source restores the view and applicable filters, search, and calendar date.

An eligible veterinarian can continue a consultation draft and choose **Save and draft prescription**. The next form carries the same Pet and visit. **Add prescription** from the chart can also start a standalone draft when there is no selected visit. A linked demo draft accepts optional clinician-entered medication, dose, and instructions. After saving, reopen it in the chart or prescription directory. **Book follow-up** from a finalized visit reuses the dated appointment form and keeps the source visit link. [Pet chart workflow](workflows/PET_CHART.md)

### Browse a directory

Put **Search**, **View**, **Sort**, and **Filters** together near the results. Table and Cards show the same scoped set and actions. Directories default to a table on desktop and use Cards at 640 px and below, with Agenda as the phone default for Appointments. Today’s schedule defaults to Cards at 620 px and below. Saved layout choices apply per page. Search, filter selections, and pagination belong to the active workspace.

| Screen                                                                              | Views               | Filters                                      |
| ----------------------------------------------------------------------------------- | ------------------- | -------------------------------------------- |
| Doctors & staff                                                                     | Table, Cards        | Role, specialty, status                      |
| Pets                                                                                | Table, Cards        | Species, status                              |
| Today’s schedule                                                                    | List, Cards         | Veterinarian, status                         |
| Appointments                                                                        | List, Cards, Agenda | Veterinarian, status, date range             |
| Calendar                                                                            | Day, Week, Month    | Veterinarian, status, date range             |
| Consultations and prescriptions                                                     | Table, Cards        | Veterinarian, status, recorded date range    |
| Pet history                                                                         | Timeline, List      | Record type, status, date range              |
| Billing                                                                             | Table, Cards        | Status, recorded date range                  |
| Availability                                                                        | Table, Cards        | Veterinarian, weekday, status                |
| Services, notifications, verification, subscription plans, and platform directories | Table, Cards        | Status, plus plan or council where available |

Choices within a filter are alternatives. Groups apply together. For example, choose **Veterinarian** and **Veterinary assistant**, then narrow both to **Active**. Apply filters before pagination so the count covers the full matching set. Show active selections, individual removals, and **Clear filters**. Dates remain available as filters when the stored resource supports them.

## Interactions and access

- Use short dialogs for create and edit flows, detail drawers for review, and stable routes for workspaces or profiles people will bookmark.
- Use semantic tables and actual links for navigation. Provide keyboard access, visible focus, descriptive labels, and focus restoration when dialogs close. Keep form errors next to their fields and retain input after a failed save.
- Show a loading state while scope or records resolve, an empty state with recovery for filtered results, a recoverable service error, and an explicit restricted state for direct URLs without access.
- Check the active role, organization, and location before showing records or enabling actions. Keep authorized reads available in an expired workspace and prevent workspace mutations. Preserve historical records and use explicit confirmations for destructive or externally visible actions.
- Clinic actions depend on grants. Receptionists handle front desk and billing metadata, veterinarians handle clinical records, and veterinary assistants have limited reads. Clinic managers and organization admins have broader clinic tools. Platform staff work against separate platform permissions. [Role matrix](product/ROLE_PERMISSION_MATRIX.md)

## Demo boundaries

Mock mode is the default and uses fictional local records. The HTTP preview uses `NEXT_PUBLIC_DATA_MODE=api`, a configurable API base URL, the existing scoped REST adapter, and `GET /session`. Chart reads can display related records when the response carries verified references. Linked chart writes use the demo repository. Live access control, session handling, and relationship validation belong to the future Spring Boot integration.

The current clinical UI covers linked bookings, consultation and prescription drafts, read-only historical records, follow-up booking, and permitted invoice metadata. Preventive care, diagnostics, finalized issuance and amendments, document delivery, refills, cashless insurance, and pharmacy require separate workflow and backend decisions. Treat those as planned phases when designing new screens. [Implementation status](IMPLEMENTATION_STATUS.md)

## Where to make changes

| Area                       | Use these files                                                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App shell and navigation   | [App shell](../src/components/layout/app-shell.tsx), [navigation](../src/config/navigation.ts), [permissions](../src/lib/permissions/permissions.ts)            |
| Shared controls and styles | [UI components](../src/components/ui/), [collection controls](../src/components/ui/collection-controls.tsx), [global tokens](../src/app/globals.css)            |
| Main features              | [Dashboard](../src/features/dashboard/), [calendar](../src/features/calendar/), [records](../src/features/records/), [Pet chart](../src/features/pets/)         |
| Data and screens           | [Record service](../src/lib/api/record-service.ts), [proposed OpenAPI](../src/contracts/openapi/vetalya-proposed.yaml), [screen index](screens/SCREEN_INDEX.md) |

Keep route entries thin. Use the existing service adapter, permission-aware queries, and scoped writes. When behavior changes, update the applicable screen and contract documentation, and verify desktop, mobile, keyboard, and workspace switching. Follow the repository’s formatting, lint, TypeScript, Vitest, production build, and Playwright checks. [Repository instructions](../AGENTS.md)
