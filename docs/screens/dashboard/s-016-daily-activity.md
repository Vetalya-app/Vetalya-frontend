# Daily activity

## Screen identification

| Field                 | Value                                         |
| --------------------- | --------------------------------------------- |
| Screen ID             | S-016                                         |
| Screen name           | Daily activity                                |
| Module                | Dashboard                                     |
| Route                 | `/dashboard`                                  |
| Presentation          | Recent activity section                       |
| Implementation file   | `src/features/dashboard/dashboard-screen.tsx` |
| Implementation status | Implemented demo subset                       |
| Release phase         | Phase 2 target sequence                       |

**Baseline.** Hardcoded activity entries.

**Current demo.** The smaller **Recent activity** panel uses existing notifications for the active organization.

## Business purpose and access

Give staff a quick way to review notifications while working with the day's schedule. The panel requires `dashboard.read` and `notification.read`. The notification resource is organization-wide and shared across its permitted locations. The schedule beside it applies the selected location.

## Entry and exit points

Open [Clinic overview](s-013-clinic-overview.md) to see recent notifications or select **View notifications** to open the [Notification center](../common-system-screens/s-107-notification-center.md) for the full list. Service errors offer a retry in place.

## UI structure and field-level data dictionary

The panel identifies the source as **Organization notifications** and has its own heading and loading, empty, and error states. It shows up to four entries from the existing notification resource, whose record fields are read-only here.

| Field            | Label   | TypeScript type | Meaning and source                                   |
| ---------------- | ------- | --------------- | ---------------------------------------------------- |
| `values.title`   | Title   | `string`        | Notification title from the active organization      |
| `values.details` | Details | `string`        | Existing summary text supplied with the notification |

## Data dependencies and business rules

Read the `notifications` resource from the current organization through the scoped record query. The dashboard excerpt uses existing record order and notification metadata. It has independent loading and error handling from the appointment schedule. An expired subscription still permits authorized notification reads.

## Responsive behavior and accessibility

Recent activity uses the smaller desktop panel and stacks beneath the schedule at phone widths. Controls are labeled and keyboard-operable. Visible text conveys the notification title and details.

## Acceptance criteria

- A permitted viewer sees notifications from the active organization and can open the full notification center.
- A location change updates the schedule. The organization-wide notification scope follows organization changes.
- An empty or failed notification read shows its own recovery state while leaving the schedule available.
