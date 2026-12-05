# Glossary

| Term                     | Meaning                                                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Organization             | Tenant representing a veterinary practice or hospital group. It owns its clinic configuration and records.                          |
| Membership               | Relationship granting a user roles or permissions in an organization, with location assignments when applicable.                    |
| Location                 | Physical or operational clinic site belonging to one organization.                                                                  |
| Veterinarian             | A clinical team member whose professional registration and approval status can be recorded.                                         |
| Pet                      | A pet whose clinic profile or medical record is managed in an organization.                                                         |
| Pet parent               | The named contact shown in the pet and appointment demo records.                                                                    |
| Authorized caregiver     | Person with separately recorded authority to receive an explicitly released record for a pet.                                       |
| Walk-in                  | Arrival registered without a pre-existing appointment.                                                                              |
| Consultation             | Clinical encounter with an editable draft and a defined finalization boundary.                                                      |
| Amendment                | Linked correction preserving the previous finalized record and its authorship.                                                      |
| Issued prescription      | Approved, identified clinical document retained as an immutable version.                                                            |
| Release                  | Explicit grant of caregiver access to a selected finalized document version, with an auditable event.                               |
| Entitlement              | Subscription-derived capability or commercial allowance.                                                                            |
| Subscription restriction | Product-defined access reduction after a subscription transition while protected history remains available under its access policy. |
| Audit event              | Record identifying an action, actor, subject, scope and timestamp.                                                                  |
| DTO                      | Wire representation used at the API boundary. The frontend maps it to a UI model when needed.                                       |
| Problem Details          | Proposed structured error payload for REST responses.                                                                               |
| Opaque identifier        | Identifier treated as uninterpreted by the client, typically a UUID or an agreed alternative.                                       |
