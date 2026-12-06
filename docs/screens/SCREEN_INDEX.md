# Screen index

This index covers 113 target screens and major states. The starting demo had 58 partial entries and 55 missing entries under the brief’s definition of done. Each specification records current demo coverage and the intended workflow.

The [Phase 0 feature inventory](../product/FEATURE_INVENTORY.md) preserves baseline evidence. The [MVP scope](../product/MVP_SCOPE.md) records the product approval boundary.

The Pets directory and its dialogs use `/pets`. Historical screenshots may show earlier wording. See the [bookmark and sign-in compatibility rules](../architecture/ROUTING_ARCHITECTURE.md#demo-navigation-and-route-protection).

## Authentication and onboarding

| ID    | Screen                                                                                                                  | Target route or parent | Demo coverage               |
| ----- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------- | --------------------------- |
| S-001 | [Login](authentication-and-onboarding/s-001-login.md)                                                                   | `/login`               | Implemented demo foundation |
| S-002 | [Forgot password](authentication-and-onboarding/s-002-forgot-password.md)                                               | `/forgot-password`     | Proposed                    |
| S-003 | [Reset password](authentication-and-onboarding/s-003-reset-password.md)                                                 | `/reset-password`      | Proposed                    |
| S-004 | [Account verification](authentication-and-onboarding/s-004-account-verification.md)                                     | `/login`               | Proposed                    |
| S-005 | [Organization registration](authentication-and-onboarding/s-005-organization-registration.md)                           | `/onboarding`          | Implemented demo subset     |
| S-006 | [Clinic setup](authentication-and-onboarding/s-006-clinic-setup.md)                                                     | `/onboarding`          | Implemented demo subset     |
| S-007 | [Veterinarian professional verification](authentication-and-onboarding/s-007-veterinarian-professional-verification.md) | `/verification`        | Implemented demo subset     |
| S-008 | [Verification pending](authentication-and-onboarding/s-008-verification-pending.md)                                     | `/verification`        | Implemented demo subset     |
| S-009 | [Verification rejected](authentication-and-onboarding/s-009-verification-rejected.md)                                   | `/verification`        | Implemented demo subset     |
| S-010 | [Staff invitation acceptance](authentication-and-onboarding/s-010-staff-invitation-acceptance.md)                       | `/onboarding`          | Proposed                    |
| S-011 | [Organization selection](authentication-and-onboarding/s-011-organization-selection.md)                                 | `/select-workspace`    | Implemented demo foundation |
| S-012 | [Location selection](authentication-and-onboarding/s-012-location-selection.md)                                         | `/select-workspace`    | Implemented demo foundation |

## Dashboard

| ID    | Screen                                                                                | Target route or parent | Demo coverage                                                                         |
| ----- | ------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------- |
| S-013 | [Clinic overview](dashboard/s-013-clinic-overview.md)                                 | `/dashboard`           | Schedule, linked counts, check-in, role panels, and shared booking and registration   |
| S-014 | [Veterinarian personal dashboard](dashboard/s-014-veterinarian-personal-dashboard.md) | `/dashboard`           | Location drafts in clinic overview. Personal agenda proposed                          |
| S-015 | [Receptionist dashboard](dashboard/s-015-receptionist-dashboard.md)                   | `/dashboard`           | Waiting appointments and billing metadata in clinic overview. Queue workflow proposed |
| S-016 | [Recent notices](dashboard/s-016-daily-activity.md)                                   | `/dashboard`           | Organization notification excerpt                                                     |
| S-017 | [Pending actions](dashboard/s-017-pending-actions.md)                                 | `/dashboard`           | Shared quick actions in clinic overview. Task queue proposed                          |

## Appointment management

| ID    | Screen                                                                           | Target route or parent       | Demo coverage           |
| ----- | -------------------------------------------------------------------------------- | ---------------------------- | ----------------------- |
| S-018 | [Appointment list](appointment-management/s-018-appointment-list.md)             | `/appointments`              | Implemented demo subset |
| S-019 | [Daily calendar](appointment-management/s-019-daily-calendar.md)                 | `/calendar`                  | Implemented demo subset |
| S-020 | [Weekly calendar](appointment-management/s-020-weekly-calendar.md)               | `/calendar`                  | Implemented demo subset |
| S-021 | [Monthly calendar](appointment-management/s-021-monthly-calendar.md)             | `/calendar`                  | Implemented demo subset |
| S-022 | [Create appointment](appointment-management/s-022-create-appointment.md)         | `/calendar`, `/appointments` | Implemented demo subset |
| S-023 | [Appointment details](appointment-management/s-023-appointment-details.md)       | `/calendar`, `/appointments` | Implemented demo subset |
| S-024 | [Reschedule appointment](appointment-management/s-024-reschedule-appointment.md) | `/calendar`, `/appointments` | Implemented demo subset |
| S-025 | [Cancel appointment](appointment-management/s-025-cancel-appointment.md)         | `/appointments`              | Implemented demo subset |
| S-026 | [Walk-in registration](appointment-management/s-026-walk-in-registration.md)     | `/appointments`              | Implemented demo subset |
| S-027 | [Pet check-in](appointment-management/s-027-pet-check-in.md)                     | `/appointments`              | Implemented demo subset |
| S-028 | [Waiting queue](appointment-management/s-028-waiting-queue.md)                   | `/appointments`              | Implemented demo subset |

## Pet management

| ID    | Screen                                                                                             | Target route or parent | Demo coverage           |
| ----- | -------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-029 | [Pet directory](pet-management/s-029-pet-directory.md)                                             | `/pets`                | Implemented demo subset |
| S-030 | [Register new pet](pet-management/s-030-register-new-pet.md)                                       | `/pets`                | Implemented demo subset |
| S-031 | [Edit pet details](pet-management/s-031-edit-pet-details.md)                                       | `/pets`                | Implemented demo subset |
| S-032 | [Pet profile](pet-management/s-032-pet-profile.md)                                                 | `/pets/[petId]`        | Implemented demo subset |
| S-033 | [Medical history](pet-management/s-033-medical-history.md)                                         | `/pets/[petId]`        | Implemented demo subset |
| S-034 | [Vaccination history](pet-management/s-034-vaccination-history.md)                                 | `/pets`                | Proposed                |
| S-035 | [Allergy and health-alert management](pet-management/s-035-allergy-and-health-alert-management.md) | `/pets`                | Proposed                |
| S-036 | [Document history](pet-management/s-036-document-history.md)                                       | `/pets`                | Proposed                |
| S-037 | [Caregiver management](pet-management/s-037-caregiver-management.md)                               | `/caregivers`          | Implemented demo subset |
| S-038 | [Add authorized caregiver](pet-management/s-038-add-authorized-caregiver.md)                       | `/caregivers`          | Proposed                |

## Consultation management

| ID    | Screen                                                                                            | Target route or parent | Demo coverage           |
| ----- | ------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-039 | [Consultation queue](consultation-management/s-039-consultation-queue.md)                         | `/consultations`       | Implemented demo subset |
| S-040 | [Consultation workspace](consultation-management/s-040-consultation-workspace.md)                 | `/consultations`       | Implemented demo subset |
| S-041 | [Vitals entry](consultation-management/s-041-vitals-entry.md)                                     | `/consultations`       | Proposed                |
| S-042 | [Clinical history and symptoms](consultation-management/s-042-clinical-history-and-symptoms.md)   | `/consultations`       | Implemented demo subset |
| S-043 | [Clinical examination](consultation-management/s-043-clinical-examination.md)                     | `/consultations`       | Proposed                |
| S-044 | [Assessment and diagnosis](consultation-management/s-044-assessment-and-diagnosis.md)             | `/consultations`       | Proposed                |
| S-045 | [Treatment plan](consultation-management/s-045-treatment-plan.md)                                 | `/consultations`       | Proposed                |
| S-046 | [Follow-up scheduling](consultation-management/s-046-follow-up-scheduling.md)                     | `/pets/[petId]`        | Implemented demo subset |
| S-047 | [Draft consultation review](consultation-management/s-047-draft-consultation-review.md)           | `/consultations`       | Implemented demo subset |
| S-048 | [Finalized consultation details](consultation-management/s-048-finalized-consultation-details.md) | `/consultations`       | Implemented demo subset |
| S-049 | [Clinical amendment workflow](consultation-management/s-049-clinical-amendment-workflow.md)       | `/consultations`       | Proposed                |

## Prescription management

| ID    | Screen                                                                                                          | Target route or parent | Demo coverage           |
| ----- | --------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-050 | [Prescription directory](prescription-management/s-050-prescription-directory.md)                               | `/prescriptions`       | Implemented demo subset |
| S-051 | [Create prescription](prescription-management/s-051-create-prescription.md)                                     | `/prescriptions`       | Implemented demo subset |
| S-052 | [Medication editor](prescription-management/s-052-medication-editor.md)                                         | `/prescriptions`       | Proposed                |
| S-053 | [Draft prescription preview](prescription-management/s-053-draft-prescription-preview.md)                       | `/prescriptions`       | Implemented demo subset |
| S-054 | [Finalization confirmation](prescription-management/s-054-finalization-confirmation.md)                         | `/prescriptions`       | Proposed                |
| S-055 | [Issued prescription details](prescription-management/s-055-issued-prescription-details.md)                     | `/prescriptions`       | Implemented demo subset |
| S-056 | [Prescription document preview](prescription-management/s-056-prescription-document-preview.md)                 | `/prescriptions`       | Proposed                |
| S-057 | [Prescription amendment or replacement](prescription-management/s-057-prescription-amendment-or-replacement.md) | `/prescriptions`       | Proposed                |
| S-058 | [Caregiver document release](prescription-management/s-058-caregiver-document-release.md)                       | `/prescriptions`       | Proposed                |

## Vaccination and reminders

| ID    | Screen                                                                              | Target route or parent | Demo coverage           |
| ----- | ----------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-059 | [Vaccination records](vaccination-and-reminders/s-059-vaccination-records.md)       | `/vaccinations`        | Proposed                |
| S-060 | [Add vaccination record](vaccination-and-reminders/s-060-add-vaccination-record.md) | `/vaccinations`        | Proposed                |
| S-061 | [Upcoming vaccinations](vaccination-and-reminders/s-061-upcoming-vaccinations.md)   | `/vaccinations`        | Proposed                |
| S-062 | [Follow-up reminders](vaccination-and-reminders/s-062-follow-up-reminders.md)       | `/notifications`       | Implemented demo subset |
| S-063 | [Reminder history](vaccination-and-reminders/s-063-reminder-history.md)             | `/notifications`       | Proposed                |

## Billing

| ID    | Screen                                                        | Target route or parent | Demo coverage           |
| ----- | ------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-064 | [Billing dashboard](billing/s-064-billing-dashboard.md)       | `/billing`             | Implemented demo subset |
| S-065 | [Create invoice](billing/s-065-create-invoice.md)             | `/billing`             | Implemented demo subset |
| S-066 | [Invoice details](billing/s-066-invoice-details.md)           | `/billing`             | Implemented demo subset |
| S-067 | [Record payment](billing/s-067-record-payment.md)             | `/billing`             | Implemented demo subset |
| S-068 | [Payment history](billing/s-068-payment-history.md)           | `/billing`             | Proposed                |
| S-069 | [Receipt preview](billing/s-069-receipt-preview.md)           | `/billing`             | Proposed                |
| S-070 | [Outstanding payments](billing/s-070-outstanding-payments.md) | `/billing`             | Implemented demo subset |

## Team and scheduling

| ID    | Screen                                                                                        | Target route or parent | Demo coverage           |
| ----- | --------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-071 | [Doctors directory](team-and-scheduling/s-071-doctors-directory.md)                           | `/team`                | Implemented demo subset |
| S-072 | [Staff directory](team-and-scheduling/s-072-staff-directory.md)                               | `/team`                | Implemented demo subset |
| S-073 | [Invite staff](team-and-scheduling/s-073-invite-staff.md)                                     | `/team`                | Implemented demo subset |
| S-074 | [Staff profile](team-and-scheduling/s-074-staff-profile.md)                                   | `/team`                | Implemented demo subset |
| S-075 | [Role and permission management](team-and-scheduling/s-075-role-and-permission-management.md) | `/team`                | Implemented demo subset |
| S-076 | [Doctor availability](team-and-scheduling/s-076-doctor-availability.md)                       | `/scheduling`          | Implemented demo subset |
| S-077 | [Weekly working schedule](team-and-scheduling/s-077-weekly-working-schedule.md)               | `/scheduling`          | Implemented demo subset |
| S-078 | [Leave and unavailable periods](team-and-scheduling/s-078-leave-and-unavailable-periods.md)   | `/scheduling`          | Proposed                |

## Clinic administration

| ID    | Screen                                                                                            | Target route or parent | Demo coverage           |
| ----- | ------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-079 | [Organization profile](clinic-administration/s-079-organization-profile.md)                       | `/settings`            | Implemented demo subset |
| S-080 | [Clinic locations](clinic-administration/s-080-clinic-locations.md)                               | `/locations`           | Proposed                |
| S-081 | [Location details](clinic-administration/s-081-location-details.md)                               | `/locations`           | Proposed                |
| S-082 | [Services and consultation types](clinic-administration/s-082-services-and-consultation-types.md) | `/services`            | Implemented demo subset |
| S-083 | [Clinic operating hours](clinic-administration/s-083-clinic-operating-hours.md)                   | `/settings`            | Implemented demo subset |
| S-084 | [Document configuration](clinic-administration/s-084-document-configuration.md)                   | `/settings`            | Proposed                |
| S-085 | [Notification preferences](clinic-administration/s-085-notification-preferences.md)               | `/settings`            | Proposed                |
| S-086 | [Account profile](clinic-administration/s-086-account-profile.md)                                 | `/settings`            | Proposed                |
| S-087 | [Security settings](clinic-administration/s-087-security-settings.md)                             | `/settings`            | Proposed                |
| S-088 | [Clinic audit history](clinic-administration/s-088-clinic-audit-history.md)                       | `/settings`            | Proposed                |

## Subscription management

| ID    | Screen                                                                                                                                | Target route or parent | Demo coverage           |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-089 | [Current subscription](subscription-management/s-089-current-subscription.md)                                                         | `/subscriptions`       | Implemented demo subset |
| S-090 | [Plan comparison](subscription-management/s-090-plan-comparison.md)                                                                   | `/subscriptions`       | Implemented demo subset |
| S-091 | [Trial status](subscription-management/s-091-trial-status.md)                                                                         | `/subscriptions`       | Implemented demo subset |
| S-092 | [Subscription usage](subscription-management/s-092-subscription-usage.md)                                                             | `/subscriptions`       | Proposed                |
| S-093 | [Apply coupon](subscription-management/s-093-apply-coupon.md)                                                                         | `/subscriptions`       | Proposed                |
| S-094 | [Subscription history](subscription-management/s-094-subscription-history.md)                                                         | `/subscriptions`       | Proposed                |
| S-095 | [Subscription expired or restricted-access screen](subscription-management/s-095-subscription-expired-or-restricted-access-screen.md) | `/subscriptions`       | Implemented demo subset |

## Platform administration

| ID    | Screen                                                                                                | Target route or parent | Demo coverage           |
| ----- | ----------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------- |
| S-096 | [Platform dashboard](platform-administration/s-096-platform-dashboard.md)                             | `/admin`               | Implemented demo subset |
| S-097 | [Organization directory](platform-administration/s-097-organization-directory.md)                     | `/admin/organizations` | Implemented demo subset |
| S-098 | [Organization details](platform-administration/s-098-organization-details.md)                         | `/admin/organizations` | Implemented demo subset |
| S-099 | [Veterinarian verification queue](platform-administration/s-099-veterinarian-verification-queue.md)   | `/admin/veterinarians` | Implemented demo subset |
| S-100 | [Veterinarian verification review](platform-administration/s-100-veterinarian-verification-review.md) | `/admin/veterinarians` | Implemented demo subset |
| S-101 | [Subscription plan management](platform-administration/s-101-subscription-plan-management.md)         | `/admin/plans`         | Implemented demo subset |
| S-102 | [Create or edit plan](platform-administration/s-102-create-or-edit-plan.md)                           | `/admin/plans`         | Implemented demo subset |
| S-103 | [Coupon management](platform-administration/s-103-coupon-management.md)                               | `/admin/coupons`       | Implemented demo subset |
| S-104 | [Create or edit coupon](platform-administration/s-104-create-or-edit-coupon.md)                       | `/admin/coupons`       | Implemented demo subset |
| S-105 | [Trial management](platform-administration/s-105-trial-management.md)                                 | `/admin/organizations` | Proposed                |
| S-106 | [Platform audit history](platform-administration/s-106-platform-audit-history.md)                     | `/admin/audit`         | Implemented demo subset |

## Common system screens

| ID    | Screen                                                                    | Target route or parent | Demo coverage               |
| ----- | ------------------------------------------------------------------------- | ---------------------- | --------------------------- |
| S-107 | [Notification center](common-system-screens/s-107-notification-center.md) | `/notifications`       | Implemented demo subset     |
| S-108 | [Access denied](common-system-screens/s-108-access-denied.md)             | `/dashboard`           | Implemented demo foundation |
| S-109 | [Page not found](common-system-screens/s-109-page-not-found.md)           | `/unknown`             | Implemented demo foundation |
| S-110 | [Session expired](common-system-screens/s-110-session-expired.md)         | `/login`               | Implemented demo foundation |
| S-111 | [Service unavailable](common-system-screens/s-111-service-unavailable.md) | `/dashboard`           | Implemented demo foundation |
| S-112 | [Maintenance](common-system-screens/s-112-maintenance.md)                 | `/dashboard`           | Proposed                    |
| S-113 | [Unexpected error](common-system-screens/s-113-unexpected-error.md)       | `/dashboard`           | Implemented demo foundation |

## Demo workspace controls

- [Reset demo data confirmation](common-system-screens/s-d01-reset-demo-data.md)
- [Mobile navigation dialog](common-system-screens/s-d02-mobile-navigation.md)
- [Demo logout](common-system-screens/s-d03-demo-logout.md)
