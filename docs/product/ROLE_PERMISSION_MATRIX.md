# Role and permission matrix

The Pets directory and registration use the existing `patient.read`, `patient.create` and `patient.update` capability keys. See the [Pet record compatibility contract](../api/REQUEST_RESPONSE_CONTRACTS.md#pet-record-compatibility).

The [frontend role rules](../../src/lib/permissions/permissions.ts) implement the following demo grants. An individual can hold memberships in several organizations. The active organization membership determines clinic permissions and available locations, and platform permissions come from a separate context.

| Role                   | Grants                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ORGANIZATION_ADMIN`   | All front desk, clinical and management grants.                                                                                                                            |
| `CLINIC_MANAGER`       | All front desk grants. Clinical grants except `consultation.finalize`, `prescription.issue` and `clinical_record.release`. Management grants except `subscription.manage`. |
| `VETERINARIAN`         | All clinical grants. Dashboard read, appointment read/create/update, pet read/create/update, notifications read, schedule read and verification submit.                    |
| `RECEPTIONIST`         | All front desk grants.                                                                                                                                                     |
| `VETERINARY_ASSISTANT` | Dashboard read, appointment read, pet read, notifications read and schedule read.                                                                                          |
| `PLATFORM_ADMIN`       | All platform grants. Clinical access requires a separately authorized clinic membership.                                                                                   |

| Grant group | Permission identifiers                                                                                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Front desk  | `dashboard.read`, `appointment.read`, `appointment.create`, `appointment.update`, `patient.read`, `patient.create`, `patient.update`, `notification.read`, `notification.manage`, `billing.read`, `billing.manage` |
| Clinical    | `consultation.read`, `consultation.create`, `consultation.update`, `consultation.finalize`, `prescription.read`, `prescription.create`, `prescription.update`, `prescription.issue`, `clinical_record.release`     |
| Management  | `staff.read`, `staff.manage`, `schedule.read`, `schedule.manage`, `service.read`, `service.manage`, `profile.read`, `profile.manage`, `subscription.read`, `subscription.manage`, `verification.submit`            |
| Platform    | `platform.read`, `platform.manage`, `veterinarian.verify`, `platform.audit.read`                                                                                                                                   |

Record access also requires the applicable tenant and location context. A defined grant can precede its workflow. Consultation finalization, prescription issuance and caregiver release are modeled grants for proposed workflows. Production requires approved clinical eligibility, authorized authorship and valid record state in addition to a UI grant. Proposed verification review uses `veterinarian.verify` and requires platform review and audit scope.

The client uses these grants to shape navigation, surface actions and report restricted states. Production authorities come from verified identity and current membership. The server revalidates actor, tenant, location, permission, entity state and relevant entitlement on every protected request. See [business rules](BUSINESS_RULES.md).
