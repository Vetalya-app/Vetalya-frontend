# Request and response contracts

The proposed record lists take one-based `page`, `pageSize`, `search`, `status`, and optional stable sort field and direction. The response contains `items`, `total`, `page`, `pageSize` and `statuses`. Records include an opaque ID, integer revision, and a named metadata field map. Writes carry `values` and updates also carry the last known revision. Reject conflicting revisions with HTTP 409. The service validates response shapes before exposing them to the UI.

## Appointment date and time

The calendar, dashboard and appointment-directory presets use the existing [location record endpoints](API_ENDPOINT_INVENTORY.md) with `resource=appointments`. They read all scoped pages for local date and time filtering, appointment counts, and veterinarian or status filters. Dashboard links use the frontend page parameters `date`, `status` and `from`. The record service keeps the same wire contract in mock and HTTP mode.

| Property      | Wire format         | Meaning                                                                     |
| ------------- | ------------------- | --------------------------------------------------------------------------- |
| `values.date` | String `YYYY-MM-DD` | Clinic-local calendar date required on create, optional on existing records |
| `values.time` | String `HH:mm`      | Clinic-local clock time interpreted in Asia/Kolkata                         |

A legacy response can omit `values.date` and retain its time. The calendar and dashboard make it available under **Unscheduled** until a permitted update assigns a date. An appointment update that omits the date preserves the saved date or the existing unscheduled state. The calendar places new bookings on their persisted date. Filters and navigation leave the saved date intact. The local mock persists bookings, including their dates. The temporary HTTP preview serves fixed response fixtures and can display earlier time-only appointments.

A create request includes the date and time with the remaining appointment fields.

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
