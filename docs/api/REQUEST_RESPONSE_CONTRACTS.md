# Request and response contracts

The proposed record lists take one-based `page`, `pageSize`, `search`, `status`, and optional stable sort field and direction. The response contains `items`, `total`, `page`, `pageSize` and `statuses`. Records include an opaque ID, integer revision, and a named metadata field map. Writes carry `values` and updates also carry the last known revision. Reject conflicting revisions with HTTP 409. The service validates response shapes before exposing them to the UI.

The collection views use scoped pages from the existing list endpoints. They apply search, filters, and sort to the complete returned set before paginating the matching records. Multiple choices within one filter are alternatives. Different filter groups apply together. Date bounds match valid stored dates, and undated records are available with the date bounds cleared. The mock and HTTP adapters use their current wire paths and response envelope. The frontend stores layout preferences separately from in-memory search and filters.

## Pet record compatibility

The frontend uses `pets` for the organization-scoped Pets directory, `values.pet` for a pet name, and `petId` for linked pet references in planned workflow fixtures. The record service translates the existing preview contract at the HTTP boundary.

| Surface                                                               | Frontend                                           | HTTP preview                                                                                                         |
| --------------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Pets directory                                                        | `/pets`, resource `pets`                           | `/organizations/{organizationId}/records/patients` and `/organizations/{organizationId}/records/patients/{recordId}` |
| Pet name in directory records                                         | `values.pet`                                       | `values.pet`                                                                                                         |
| Pet name in appointments, consultations, prescriptions and billing    | `values.pet`                                       | `values.patient`                                                                                                     |
| Sort by pet in appointments, consultations, prescriptions and billing | `sortField=pet`                                    | `sortField=patient`                                                                                                  |
| Pet parent display name in Pets and appointments                      | `values.caregiver`                                 | `values.caregiver`                                                                                                   |
| Directory capability keys                                             | `patient.read`, `patient.create`, `patient.update` | Existing grant names                                                                                                 |

**Pet parent** labels fictional contact text in the workspace. Releasing clinical documents requires separately recorded authorization and its approved workflow. The generic preview contract is described in the [proposed OpenAPI document](../../src/contracts/openapi/vetalya-proposed.yaml).

## Pet chart data

The chart at `/pets/[petId]` resolves the Pet by its saved ID using the organization-scoped directory. Its related record reads use the existing location-scoped appointment, consultation, prescription and billing feeds, subject to each resource's read capability. The chart reads an explicit Pet ID and verifies that it identifies the selected Pet. The directory remains the entry point for legacy records whose Pet field contains a display name only.

| Field                                                     | Used in                                                 | Meaning                                                      |
| --------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `values.petId`                                            | Appointments, consultations, prescriptions and invoices | Stable ID of an existing Pet in the active organization      |
| `values.appointmentId`                                    | Consultations                                           | Linked appointment for the same Pet in the active location   |
| `values.consultationId`                                   | Prescriptions and invoices                              | Linked consultation for the same Pet in the active location  |
| `values.sourceConsultationId`                             | Follow-up appointments                                  | Source consultation for the same Pet in the active location  |
| `values.recordedDate`                                     | Consultations, prescriptions and invoices               | Recorded clinic calendar date in `YYYY-MM-DD` when available |
| `values.medication`, `values.dose`, `values.instructions` | Linked demo prescription drafts                         | Optional clinician-entered metadata                          |

The mock repository validates linked writes against active scope, resource permissions and existing revisions. Verified relationship IDs stay with their records through standard edits. Chart reads use the same resource query families as the directories so linked creates and edits update the chart after the relevant resource is invalidated.

The HTTP preview keeps its existing routes and metadata envelope. The chart uses explicit references when the HTTP service provides them. Chart-originated linked writes use the demo repository pending an approved server contract for relationship validation. Production needs an authoritative scoped Pet lookup and related-record reads, server-supplied dates and authorship, and verified relationship fields for writes. See the [Pet chart workflow](../workflows/PET_CHART.md) for dependencies on later clinical and practice-management contracts.

## Appointment date and time

The calendar, dashboard and appointment-directory presets use the existing [location record endpoints](API_ENDPOINT_INVENTORY.md) with `resource=appointments`. They read all scoped pages for local date and time filtering, appointment counts, and veterinarian or status filters. Dashboard links use the frontend page parameters `date`, `status` and `from`. The record service keeps the same wire contract in mock and HTTP mode.

| Property      | Wire format         | Meaning                                                                     |
| ------------- | ------------------- | --------------------------------------------------------------------------- |
| `values.date` | String `YYYY-MM-DD` | Clinic-local calendar date required on create, optional on existing records |
| `values.time` | String `HH:mm`      | Clinic-local clock time interpreted in Asia/Kolkata                         |

A legacy response can omit `values.date` and retain its time. The calendar and dashboard make it available under **Unscheduled** until a permitted update assigns a date. An appointment update that omits the date preserves the saved date or the existing unscheduled state. The calendar places new bookings on their persisted date. Filters and navigation leave the saved date intact. The local mock persists bookings, including their dates. The temporary HTTP preview serves fixed response fixtures and can display earlier time-only appointments.

An HTTP create request includes the date and time with the wire names for the remaining appointment fields.

```json
{
  "values": {
    "date": "2026-12-04",
    "time": "09:00",
    "patient": "Bruno",
    "caregiver": "Demo caregiver",
    "doctor": "Dr. Mehta",
    "service": "Check-up",
    "status": "Confirmed"
  }
}
```

The pair represents a booked local wall time. Use ISO 8601 instants with an offset or UTC marker for authoritative event timestamps, and format displayed times in Asia/Kolkata. Future clinical and financial DTOs should define named date, time, currency and audit properties.
