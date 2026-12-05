# Proposed API endpoint inventory

| Method    | Relative path                                                                          | Consumer                                           |
| --------- | -------------------------------------------------------------------------------------- | -------------------------------------------------- |
| GET       | `/session`                                                                             | API mode session and workspace membership          |
| GET, POST | `/organizations/{organizationId}/locations/{locationId}/records/{resource}`            | Location lists and creates                         |
| PATCH     | `/organizations/{organizationId}/locations/{locationId}/records/{resource}/{recordId}` | Location updates                                   |
| GET, POST | `/organizations/{organizationId}/records/{resource}`                                   | Organization lists and creates                     |
| PATCH     | `/organizations/{organizationId}/records/{resource}/{recordId}`                        | Organization updates                               |
| GET, POST | `/platform/records/{resource}`                                                         | Platform records                                   |
| PATCH     | `/platform/records/{resource}/{recordId}`                                              | Platform edits                                     |
| POST      | `/organizations/{organizationId}/files`                                                | Reserved upload transport, pending policy approval |

Calendar reads and booking writes use the location record endpoints with `resource=appointments`. The [appointment date and time contract](REQUEST_RESPONSE_CONTRACTS.md#appointment-date-and-time) describes support for dated and legacy time-only records.

The Pets directory uses the organization record endpoints with `resource=patients` in the HTTP preview. Field mappings and existing capability names are recorded in the [Pet record compatibility contract](REQUEST_RESPONSE_CONTRACTS.md#pet-record-compatibility).

Clinical issue, amendment, document release, and billing payment commands need dedicated contracts once their workflows are approved.

OIDC login, callback, and logout are detailed in the [proposed Spring Boot authentication contract](SPRING_BOOT_AUTHENTICATION_CONTRACT.md).
