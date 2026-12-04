# Feature inventory

This is the Phase 0 baseline against the 113 requested screen and workflow states. Baseline evidence comes from the original optional catch-all route and `app/workspace.jsx`. A reusable table, required text fields or a demo toast established partial coverage where the action was visible. No baseline entry met the brief’s full definition of done.

The phase column records the requested sequencing. Phase 1 foundation and Phase 2 clinic operations are proposed MVP candidates beyond the existing demo behavior. Phase 3–6 targets are planned for later phases and existing demo representations can remain available. Product approval is required before treating proposed capabilities as committed release scope.

[Current demo coverage and individual specifications](../screens/SCREEN_INDEX.md).

## Authentication and onboarding

| ID    | Screen or state                        | Baseline                | Evidence                                                 | Phase | Release disposition     | Proposed UX                              |
| ----- | -------------------------------------- | ----------------------- | -------------------------------------------------------- | ----- | ----------------------- | ---------------------------------------- |
| S-001 | Login                                  | Existing but incomplete | Required email and password input and a local toast      | 1     | Proposed MVP candidate  | Public page at `/login`                  |
| S-002 | Forgot password                        | Missing                 | No recovery route                                        | 1     | Proposed MVP candidate  | Public page at `/forgot-password`        |
| S-003 | Reset password                         | Missing                 | No reset route                                           | 1     | Proposed MVP candidate  | Public page at `/reset-password`         |
| S-004 | Account verification                   | Missing                 | No account verification state                            | 1     | Proposed MVP candidate  | Public workflow state at `/login`        |
| S-005 | Organization registration              | Existing but incomplete | A shared clinic profile form with no registration action | 1     | Proposed MVP candidate  | Form step at `/onboarding`               |
| S-006 | Clinic setup                           | Existing but incomplete | The shared settings fields appear in onboarding          | 1     | Proposed MVP candidate  | Form step at `/onboarding`               |
| S-007 | Veterinarian professional verification | Existing but incomplete | Credential labels and a toast with no stored submission  | 5     | Planned for later phase | Form page at `/verification`             |
| S-008 | Verification pending                   | Missing                 | No applicant status view                                 | 5     | Planned for later phase | Workflow state at `/verification`        |
| S-009 | Verification rejected                  | Missing                 | No rejection result or resubmission                      | 5     | Planned for later phase | Workflow state at `/verification`        |
| S-010 | Staff invitation acceptance            | Missing                 | No invitation token or acceptance route                  | 4     | Planned for later phase | Public workflow state at `/onboarding`   |
| S-011 | Organization selection                 | Missing                 | One hardcoded organization                               | 1     | Proposed MVP candidate  | Workspace sidebar select at `/dashboard` |
| S-012 | Location selection                     | Missing                 | No location scope                                        | 1     | Proposed MVP candidate  | Workspace sidebar select at `/dashboard` |

## Dashboard

| ID    | Screen or state                 | Baseline                | Evidence                                                                | Phase | Release disposition    | Proposed UX                                  |
| ----- | ------------------------------- | ----------------------- | ----------------------------------------------------------------------- | ----- | ---------------------- | -------------------------------------------- |
| S-013 | Clinic overview                 | Existing but incomplete | Static greeting, table counts, appointments, quick actions and activity | 2     | Proposed MVP candidate | Workspace page at `/dashboard`               |
| S-014 | Veterinarian personal dashboard | Missing                 | Generic clinic overview for every role                                  | 2     | Proposed MVP candidate | Role-specific dashboard view at `/dashboard` |
| S-015 | Receptionist dashboard          | Missing                 | Generic clinic overview for every role                                  | 2     | Proposed MVP candidate | Role-specific dashboard view at `/dashboard` |
| S-016 | Daily activity                  | Existing but incomplete | Hardcoded recent activity                                               | 2     | Proposed MVP candidate | Dashboard section at `/dashboard`            |
| S-017 | Pending actions                 | Missing                 | Quick actions without a pending task queue                              | 2     | Proposed MVP candidate | Dashboard section at `/dashboard`            |

## Appointment management

| ID    | Screen or state        | Baseline                | Evidence                                                                | Phase | Release disposition    | Proposed UX                            |
| ----- | ---------------------- | ----------------------- | ----------------------------------------------------------------------- | ----- | ---------------------- | -------------------------------------- |
| S-018 | Appointment list       | Existing but incomplete | Search, status filter and generic metadata editing                      | 2     | Proposed MVP candidate | List page at `/appointments`           |
| S-019 | Daily calendar         | Missing                 | Only the illustrative week grid                                         | 2     | Proposed MVP candidate | Calendar view at `/calendar`           |
| S-020 | Weekly calendar        | Existing but incomplete | Illustrative week and selectable time slots                             | 2     | Proposed MVP candidate | Calendar page at `/calendar`           |
| S-021 | Monthly calendar       | Missing                 | No month view                                                           | 2     | Proposed MVP candidate | Calendar view at `/calendar`           |
| S-022 | Create appointment     | Existing but incomplete | Generic required text fields available from list, overview and calendar | 2     | Proposed MVP candidate | Record dialog at `/appointments`       |
| S-023 | Appointment details    | Existing but incomplete | Selecting a row opens the generic metadata editor                       | 2     | Proposed MVP candidate | Record dialog at `/appointments`       |
| S-024 | Reschedule appointment | Existing but incomplete | Free-text time edits with no rescheduling workflow                      | 2     | Proposed MVP candidate | Record dialog at `/appointments`       |
| S-025 | Cancel appointment     | Existing but incomplete | Free-text status edits with no cancellation workflow                    | 2     | Proposed MVP candidate | Confirmation dialog at `/appointments` |
| S-026 | Walk-in registration   | Existing but incomplete | Bookings and walk-ins share an undifferentiated form                    | 2     | Proposed MVP candidate | Record dialog at `/appointments`       |
| S-027 | Patient check-in       | Existing but incomplete | Fixture contains a checked-in status and status can be entered as text  | 2     | Proposed MVP candidate | Appointment action at `/appointments`  |
| S-028 | Waiting queue          | Existing but incomplete | Waiting appears as a fixture and status filter                          | 2     | Proposed MVP candidate | List filter or tab at `/appointments`  |

## Patient management

| ID    | Screen or state                     | Baseline                | Evidence                                                                    | Phase | Release disposition     | Proposed UX                                   |
| ----- | ----------------------------------- | ----------------------- | --------------------------------------------------------------------------- | ----- | ----------------------- | --------------------------------------------- |
| S-029 | Patient directory                   | Existing but incomplete | Searchable pet metadata with generic add and edit                           | 2     | Proposed MVP candidate  | List page at `/patients`                      |
| S-030 | Register new pet                    | Existing but incomplete | Generic pet, species or breed, caregiver, phone and status fields           | 2     | Proposed MVP candidate  | Record dialog at `/patients`                  |
| S-031 | Edit pet details                    | Existing but incomplete | Existing pet rows open the metadata editor                                  | 2     | Proposed MVP candidate  | Record dialog at `/patients`                  |
| S-032 | Patient profile                     | Existing but incomplete | Editor exposes row metadata only                                            | 2     | Proposed MVP candidate  | Detail drawer or page at `/patients`          |
| S-033 | Medical history                     | Missing                 | No clinical history projection                                              | 3     | Planned for later phase | Patient profile tab at `/patients`            |
| S-034 | Vaccination history                 | Missing                 | No vaccination history                                                      | 3     | Planned for later phase | Patient profile tab at `/patients`            |
| S-035 | Allergy and health-alert management | Missing                 | No allergy or alert fields                                                  | 3     | Planned for later phase | Patient profile tab and dialog at `/patients` |
| S-036 | Document history                    | Missing                 | No document relationship or file view                                       | 3     | Planned for later phase | Patient profile tab at `/patients`            |
| S-037 | Caregiver management                | Existing but incomplete | Caregiver names and contacts appear as row text with no authorization model | 2     | Proposed MVP candidate  | List page and patient tab at `/caregivers`    |
| S-038 | Add authorized caregiver            | Missing                 | No linked caregiver authorization action                                    | 2     | Proposed MVP candidate  | Record dialog at `/caregivers`                |

## Consultation management

| ID    | Screen or state                | Baseline                | Evidence                                                     | Phase | Release disposition     | Proposed UX                                             |
| ----- | ------------------------------ | ----------------------- | ------------------------------------------------------------ | ----- | ----------------------- | ------------------------------------------------------- |
| S-039 | Consultation queue             | Existing but incomplete | Searchable draft and waiting metadata                        | 3     | Planned for later phase | List page at `/consultations`                           |
| S-040 | Consultation workspace         | Existing but incomplete | Generic patient, doctor, reason and status fields            | 3     | Planned for later phase | Workspace page or drawer at `/consultations`            |
| S-041 | Vitals entry                   | Missing                 | No structured vitals fields                                  | 3     | Planned for later phase | Workspace section at `/consultations`                   |
| S-042 | Clinical history and symptoms  | Existing but incomplete | Reason is available as free text                             | 3     | Planned for later phase | Workspace section at `/consultations`                   |
| S-043 | Clinical examination           | Missing                 | No examination fields                                        | 3     | Planned for later phase | Workspace section at `/consultations`                   |
| S-044 | Assessment and diagnosis       | Missing                 | No assessment fields                                         | 3     | Planned for later phase | Workspace section at `/consultations`                   |
| S-045 | Treatment plan                 | Missing                 | No treatment fields                                          | 3     | Planned for later phase | Workspace section at `/consultations`                   |
| S-046 | Follow-up scheduling           | Missing                 | No connection between a consultation and a follow-up booking | 3     | Planned for later phase | Workspace action and booking dialog at `/consultations` |
| S-047 | Draft consultation review      | Existing but incomplete | Draft status and generic editor only                         | 3     | Planned for later phase | Review step at `/consultations`                         |
| S-048 | Finalized consultation details | Missing                 | No immutable consultation details                            | 3     | Planned for later phase | Read-only detail at `/consultations`                    |
| S-049 | Clinical amendment workflow    | Missing                 | No amendment entity or history                               | 3     | Planned for later phase | Amendment dialog and timeline at `/consultations`       |

## Prescription management

| ID    | Screen or state                       | Baseline                | Evidence                                                  | Phase | Release disposition     | Proposed UX                                         |
| ----- | ------------------------------------- | ----------------------- | --------------------------------------------------------- | ----- | ----------------------- | --------------------------------------------------- |
| S-050 | Prescription directory                | Existing but incomplete | Search, filter and generic metadata editing               | 3     | Planned for later phase | List page at `/prescriptions`                       |
| S-051 | Create prescription                   | Existing but incomplete | Rx ID, patient, doctor and status metadata only           | 3     | Planned for later phase | Record dialog at `/prescriptions`                   |
| S-052 | Medication editor                     | Missing                 | No medication fields                                      | 3     | Planned for later phase | Workspace section or dialog at `/prescriptions`     |
| S-053 | Draft prescription preview            | Missing                 | No rendering of draft content                             | 3     | Planned for later phase | Document preview state at `/prescriptions`          |
| S-054 | Finalization confirmation             | Missing                 | An issued status can be typed with no finalization action | 3     | Planned for later phase | Confirmation dialog at `/prescriptions`             |
| S-055 | Issued prescription details           | Existing but incomplete | Issued item appears as an editable metadata row           | 3     | Planned for later phase | Read-only detail at `/prescriptions`                |
| S-056 | Prescription document preview         | Missing                 | No printable document preview                             | 3     | Planned for later phase | Document preview page or dialog at `/prescriptions` |
| S-057 | Prescription amendment or replacement | Missing                 | No replacement relationship or history                    | 3     | Planned for later phase | Amendment dialog and timeline at `/prescriptions`   |
| S-058 | Caregiver document release            | Missing                 | No caregiver release action or audit                      | 3     | Planned for later phase | Release dialog and history at `/prescriptions`      |

## Vaccination and reminders

| ID    | Screen or state        | Baseline                | Evidence                                                    | Phase | Release disposition     | Proposed UX                                                   |
| ----- | ---------------------- | ----------------------- | ----------------------------------------------------------- | ----- | ----------------------- | ------------------------------------------------------------- |
| S-059 | Vaccination records    | Missing                 | No vaccinations route or records                            | 3     | Planned for later phase | List page at `/vaccinations`                                  |
| S-060 | Add vaccination record | Missing                 | No vaccination form                                         | 3     | Planned for later phase | Record dialog at `/vaccinations`                              |
| S-061 | Upcoming vaccinations  | Missing                 | No upcoming vaccination view                                | 3     | Planned for later phase | List filter or tab at `/vaccinations`                         |
| S-062 | Follow-up reminders    | Existing but incomplete | Notifications have generic details but no reminder schedule | 3     | Planned for later phase | Notification category and schedule dialog at `/notifications` |
| S-063 | Reminder history       | Missing                 | No prior reminder delivery records                          | 3     | Planned for later phase | Notification history tab at `/notifications`                  |

## Billing

| ID    | Screen or state      | Baseline                | Evidence                                                  | Phase | Release disposition     | Proposed UX                                   |
| ----- | -------------------- | ----------------------- | --------------------------------------------------------- | ----- | ----------------------- | --------------------------------------------- |
| S-064 | Billing dashboard    | Existing but incomplete | Searchable invoice metadata and INR column                | 4     | Planned for later phase | List page at `/billing`                       |
| S-065 | Create invoice       | Existing but incomplete | Generic invoice number, patient, amount and status fields | 4     | Planned for later phase | Record dialog at `/billing`                   |
| S-066 | Invoice details      | Existing but incomplete | Selecting a row opens a generic metadata editor           | 4     | Planned for later phase | Detail drawer or page at `/billing`           |
| S-067 | Record payment       | Existing but incomplete | Paid can be entered as status text with no payment record | 4     | Planned for later phase | Payment dialog at `/billing`                  |
| S-068 | Payment history      | Missing                 | No payment event history                                  | 4     | Planned for later phase | Invoice tab or drawer section at `/billing`   |
| S-069 | Receipt preview      | Missing                 | No printable receipt                                      | 4     | Planned for later phase | Document preview page or dialog at `/billing` |
| S-070 | Outstanding payments | Existing but incomplete | Generic status filter can show Pending rows               | 4     | Planned for later phase | List filter or tab at `/billing`              |

## Team and scheduling

| ID    | Screen or state                | Baseline                | Evidence                                                           | Phase | Release disposition     | Proposed UX                                  |
| ----- | ------------------------------ | ----------------------- | ------------------------------------------------------------------ | ----- | ----------------------- | -------------------------------------------- |
| S-071 | Doctors directory              | Existing but incomplete | Doctors share the generic staff table                              | 4     | Planned for later phase | List page or tab at `/team`                  |
| S-072 | Staff directory                | Existing but incomplete | Searchable mixed team table                                        | 4     | Planned for later phase | List page or tab at `/team`                  |
| S-073 | Invite staff                   | Existing but incomplete | Generic add dialog creates local staff metadata with no invitation | 4     | Planned for later phase | Invitation dialog at `/team`                 |
| S-074 | Staff profile                  | Existing but incomplete | A row opens generic name, role and specialty editing               | 4     | Planned for later phase | Detail drawer at `/team`                     |
| S-075 | Role and permission management | Existing but incomplete | Editable role name with no permission model                        | 4     | Planned for later phase | Membership settings section at `/team`       |
| S-076 | Doctor availability            | Existing but incomplete | Searchable doctor, day, start and end text fields                  | 4     | Planned for later phase | List page at `/scheduling`                   |
| S-077 | Weekly working schedule        | Existing but incomplete | Weekly day and time metadata exists                                | 4     | Planned for later phase | List and edit dialog at `/scheduling`        |
| S-078 | Leave and unavailable periods  | Missing                 | No leave or unavailable periods                                    | 4     | Planned for later phase | Calendar overlay and dialog at `/scheduling` |

## Clinic administration

| ID    | Screen or state                 | Baseline                | Evidence                                             | Phase | Release disposition     | Proposed UX                                |
| ----- | ------------------------------- | ----------------------- | ---------------------------------------------------- | ----- | ----------------------- | ------------------------------------------ |
| S-079 | Organization profile            | Existing but incomplete | Clinic name, city, email and hours persist on typing | 4     | Planned for later phase | Form page at `/settings`                   |
| S-080 | Clinic locations                | Missing                 | No location management route                         | 4     | Planned for later phase | List page at `/locations`                  |
| S-081 | Location details                | Missing                 | No location editing                                  | 4     | Planned for later phase | Detail drawer or page at `/locations`      |
| S-082 | Services and consultation types | Existing but incomplete | Generic service, duration, price and status metadata | 4     | Planned for later phase | List page and record dialog at `/services` |
| S-083 | Clinic operating hours          | Existing but incomplete | One free-text hours field                            | 4     | Planned for later phase | Profile form section at `/settings`        |
| S-084 | Document configuration          | Missing                 | No document configuration                            | 4     | Planned for later phase | Settings tab at `/settings`                |
| S-085 | Notification preferences        | Missing                 | No notification preferences                          | 4     | Planned for later phase | Settings tab at `/settings`                |
| S-086 | Account profile                 | Missing                 | Clinic form only                                     | 4     | Planned for later phase | Settings tab at `/settings`                |
| S-087 | Security settings               | Missing                 | No security settings                                 | 4     | Planned for later phase | Settings tab at `/settings`                |
| S-088 | Clinic audit history            | Missing                 | Platform log only                                    | 4     | Planned for later phase | Settings tab at `/settings`                |

## Subscription management

| ID    | Screen or state                                  | Baseline                | Evidence                                   | Phase | Release disposition     | Proposed UX                            |
| ----- | ------------------------------------------------ | ----------------------- | ------------------------------------------ | ----- | ----------------------- | -------------------------------------- |
| S-089 | Current subscription                             | Existing but incomplete | Hardcoded demo trial card                  | 4     | Planned for later phase | Summary section at `/subscriptions`    |
| S-090 | Plan comparison                                  | Existing but incomplete | Illustrative plan cards and interest toast | 4     | Planned for later phase | Comparison section at `/subscriptions` |
| S-091 | Trial status                                     | Existing but incomplete | Static six-month pilot copy                | 4     | Planned for later phase | Summary state at `/subscriptions`      |
| S-092 | Subscription usage                               | Missing                 | No usage measurement                       | 4     | Planned for later phase | Usage section at `/subscriptions`      |
| S-093 | Apply coupon                                     | Missing                 | Platform coupon metadata only              | 4     | Planned for later phase | Coupon dialog at `/subscriptions`      |
| S-094 | Subscription history                             | Missing                 | No historical organization plans           | 4     | Planned for later phase | History tab at `/subscriptions`        |
| S-095 | Subscription expired or restricted-access screen | Missing                 | No entitlement check                       | 4     | Planned for later phase | Restriction state at `/subscriptions`  |

## Platform administration

| ID    | Screen or state                  | Baseline                | Evidence                                                    | Phase | Release disposition     | Proposed UX                                           |
| ----- | -------------------------------- | ----------------------- | ----------------------------------------------------------- | ----- | ----------------------- | ----------------------------------------------------- |
| S-096 | Platform dashboard               | Existing but incomplete | Cards show counts and link to six platform areas            | 5     | Planned for later phase | Platform page at `/admin`                             |
| S-097 | Organization directory           | Existing but incomplete | Searchable organization metadata                            | 5     | Planned for later phase | List page at `/admin/organizations`                   |
| S-098 | Organization details             | Existing but incomplete | Generic organization, city, plan and status editor          | 5     | Planned for later phase | Detail drawer or page at `/admin/organizations`       |
| S-099 | Veterinarian verification queue  | Existing but incomplete | Single pending credential row with generic editing          | 5     | Planned for later phase | List page at `/admin/veterinarians`                   |
| S-100 | Veterinarian verification review | Existing but incomplete | Metadata editor allows status edits without review history  | 5     | Planned for later phase | Review drawer or page at `/admin/veterinarians`       |
| S-101 | Subscription plan management     | Existing but incomplete | Illustrative plan, price, seats, locations and status table | 5     | Planned for later phase | List page at `/admin/plans`                           |
| S-102 | Create or edit plan              | Existing but incomplete | Generic plan metadata create and edit                       | 5     | Planned for later phase | Record dialog at `/admin/plans`                       |
| S-103 | Coupon management                | Existing but incomplete | Searchable coupon metadata                                  | 5     | Planned for later phase | List page at `/admin/coupons`                         |
| S-104 | Create or edit coupon            | Existing but incomplete | Generic code, discount, expiry and status editor            | 5     | Planned for later phase | Record dialog at `/admin/coupons`                     |
| S-105 | Trial management                 | Missing                 | Trial appears as plan text with no actions                  | 5     | Planned for later phase | Organization detail section at `/admin/organizations` |
| S-106 | Platform audit history           | Existing but incomplete | One illustrative release event and generic status filtering | 5     | Planned for later phase | Read-only list page at `/admin/audit`                 |

## Common system screens

| ID    | Screen or state     | Baseline                | Evidence                                     | Phase | Release disposition     | Proposed UX                                       |
| ----- | ------------------- | ----------------------- | -------------------------------------------- | ----- | ----------------------- | ------------------------------------------------- |
| S-107 | Notification center | Existing but incomplete | List with editable title, details and status | 4     | Planned for later phase | List page at `/notifications`                     |
| S-108 | Access denied       | Existing but incomplete | Platform demo views have a role gate only    | 1     | Proposed MVP candidate  | Guard state under requested route at `/dashboard` |
| S-109 | Page not found      | Missing                 | Catch-all displays an empty Workspace view   | 1     | Proposed MVP candidate  | HTTP 404 page at `/unknown`                       |
| S-110 | Session expired     | Missing                 | No session lifetime                          | 1     | Proposed MVP candidate  | Public sign-in state at `/login`                  |
| S-111 | Service unavailable | Missing                 | No application service or retry state        | 1     | Proposed MVP candidate  | Inline service error state at `/dashboard`        |
| S-112 | Maintenance         | Missing                 | No maintenance view                          | 6     | Planned for later phase | System page or service state at `/dashboard`      |
| S-113 | Unexpected error    | Missing                 | No custom error screen                       | 1     | Proposed MVP candidate  | Route or root error boundary at `/dashboard`      |
