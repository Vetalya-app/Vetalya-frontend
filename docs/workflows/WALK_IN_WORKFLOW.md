# Walk-in workflow

The existing appointment metadata can represent a walk-in manually. Dedicated arrival registration and waiting queue behavior are proposed operational scope. A walk-in uses the same appointment and patient identifiers as scheduled visits after registration.

1. Confirm active location and permission to create an appointment.
2. Search for the pet using approved identifying fields. Use patient registration if no match exists.
3. Record the arrival against the selected pet and an authorized or appropriate contact. Select service and record the visit reason if applicable.
4. Create the walk-in appointment with an arrival timestamp and a documented initial state, proposed as Checked in.
5. Show the resulting queue position where supported and let authorized staff open the appointment.
6. If creation fails after patient registration, retain the registered patient and offer a retry for the walk-in operation.

An appointment waiting queue needs an approved ordering rule for scheduled bookings, walk-ins and urgent triage. Frontend validation checks required inputs and selected context. The backend owns deduplication, timestamps, queue ordering and authorization. See [appointments](APPOINTMENT_LIFECYCLE.md) and [patient registration](PATIENT_REGISTRATION.md).
