# Veterinarian verification

The demo includes a verification form and an administrative veterinarian approvals directory. Submitting fictional name, council, registration number and qualification creates a pending review. A platform reviewer can change the decision status. The mock repository records the transition, demo actor and timestamp in platform audit history and updates the corresponding applicant record.

Production review adds approved evidence handling, reviewer identity, rejection reasons and documented resubmission rules.

| State                | Applicant experience                                                         | Reviewer action                                                                                        |
| -------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Draft                | Enter name, council, registration number and qualification.                  | No action.                                                                                             |
| Submitted or pending | Show the pending status. A submission timestamp is proposed.                 | Review submitted demo fields. Evidence review is proposed.                                             |
| Approved             | Show approved status. An applicant-facing decision date is proposed.         | The demo audit records actor, timestamp and registration.                                              |
| Rejected             | Show rejected status. An approved reason and resubmission path are proposed. | Distinguish applicant-visible feedback from private reviewer notes when reason capture is implemented. |
| Resubmitted          | Proposed. Retain previous review events and submit a new revision.           | Review the specific submitted revision.                                                                |

A platform reviewer requires `veterinarian.verify`. Access to evidence must be purpose-limited and logged under the production access policy. Support manual evidence review because councils may use different verification methods. The frontend validates required fields. Identity, registration uniqueness, evidence storage, verification status and audit enforcement belong to the future backend. Clarify whether credential expiry or license changes trigger subsequent reviews.
