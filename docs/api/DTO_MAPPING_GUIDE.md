# DTO mapping guide

Parse service payloads with the schemas in `src/contracts`. The metadata record DTO uses property keys defined in the resource contract. UI headers and display formatting live in the feature configuration. Use the property key for a form issue, the UI label in the form, and the opaque record ID for a table row.

The adapter maps `pets` to the existing `patients` wire resource and translates legacy pet name fields at the service boundary. Mock reads migrate legacy snapshots to the same canonical model. See the [Pet record compatibility contract](REQUEST_RESPONSE_CONTRACTS.md#pet-record-compatibility).

Future clinical DTOs should use dedicated mappers to resolve references, dates, audit fields, and fields requiring restricted display.
