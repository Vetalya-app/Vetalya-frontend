# Veterinarian personal dashboard

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-014                                                      |
| Screen name           | Veterinarian personal dashboard                            |
| Module                | Dashboard                                                  |
| Route or parent       | `/dashboard`                                               |
| Presentation          | Role-specific dashboard view                               |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 2 target sequence                                    |

**Baseline.** Generic clinic overview for every role.

**Current clinical workflow.** Veterinarians can use the [Clinic overview](s-013-clinic-overview.md) and its veterinarian filter to review bookings in the active location. The overview previews location consultation and prescription drafts with the existing read grants. Authorized veterinarians can continue a verified linked consultation in the demo Pet chart and start new clinical records from Quick actions. The dedicated personal agenda below needs verified veterinarian assignments from the service.

## Business purpose

Surface the signed-in veterinarian's schedule and clinical work.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/dashboard` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Appointment list](../appointment-management/s-018-appointment-list.md), [Consultation queue](../consultation-management/s-039-consultation-queue.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                     | Label         | Description               | TypeScript type | Required | Editability | Default        | Example | Validation                                                   | Source          | Proposed API property     | Classification | Visibility                        |
| ------------------------- | ------------- | ------------------------- | --------------- | -------- | ----------- | -------------- | ------- | ------------------------------------------------------------ | --------------- | ------------------------- | -------------- | --------------------------------- |
| `dashboard.appointments`  | Appointments  | Dashboard · appointments  | `number`        | Required | Read-only   | Existing value | 4       | Nonnegative count of scoped records                          | Proposed entity | `dashboard.appointments`  | Aggregate      | When the authorized state renders |
| `dashboard.consultations` | Consultations | Dashboard · consultations | `number`        | Required | Read-only   | Existing value | 2       | Nonnegative count of scoped records                          | Proposed entity | `dashboard.consultations` | Aggregate      | When the authorized state renders |
| `appointment.time`        | Time          | Appointment · time        | `string`        | Required | Read-only   | Existing value | 09:00   | Require a valid local time and match approved booking rules  | Proposed entity | `appointment.time`        | Appointment    | When the authorized state renders |
| `pet.name`                | Pet           | Pet · pet                 | `string`        | Required | Read-only   | Existing value | Bruno   | Trim whitespace and require a name or select an existing pet | Proposed entity | `pet.name`                | Pet            | When the authorized state renders |

## User actions

- **Open next encounter.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

References must be restricted to the veterinarian's permitted clinic locations and scheduled work.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open next encounter” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “References must be restricted to the veterinarian's permitted clinic locations and scheduled work”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open next encounter”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “References must be restricted to the veterinarian's permitted clinic locations and scheduled work”.

## Visual reference

No browser screenshot is recorded for this state.
