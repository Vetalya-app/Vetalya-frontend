# Component catalog

Feature screens compose layout, data and feedback components. Keep domain validation and service callbacks in features. The shared components accept display data and implement reusable interactions.

## Layout

| Component            | Props and context                                                | Behavior and usage                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AppShell             | `children`, optional `platform`. Reads active workspace context. | Mount in a workspace or platform layout. Provides skip navigation, the main landmark and session, expiry and restriction feedback. Demo controls include scenario selection and reset confirmation. |
| Brand                | Reads no workspace context.                                      | Render the supplied logo and Vetalya identity as a home link.                                                                                                                                       |
| Sidebar              | `path` and optional `onNavigate`. Reads active scope.            | Render permitted navigation groups and current-page links. Trigger `onNavigate` to close mobile navigation after routing.                                                                           |
| Header               | `path` and `onOpen`. Reads active scope and demo session.        | Render the mobile menu control, breadcrumbs, permitted notifications link and demo role selection.                                                                                                  |
| Breadcrumbs          | Current `path`.                                                  | Announce platform or workspace context and the current page in a named landmark.                                                                                                                    |
| OrganizationSwitcher | Reads memberships and active organization from context.          | Select an eligible organization, reset the previous location selection, and trigger loading for the new scope.                                                                                      |
| LocationSwitcher     | Reads membership locations and active location from context.     | Choose a location within the current organization. The control is present only in workspace scope.                                                                                                  |
| PermissionGuard      | Required `permission`, `children`, optional `fallback`.          | Evaluate the active role and show the requested content or access feedback. Combine with permission-gated queries and backend authorization.                                                        |
| FeatureGuard         | `children`, optional `fallback`.                                 | Show workspace actions while the current subscription allows writes. Use a visible fallback when the missing action needs explanation.                                                              |

See [app shell](../../src/components/layout/app-shell.tsx) and [guards](../../src/components/layout/guards.tsx).

```tsx
<PermissionGuard permission="patient.read">
  <PetDirectory />
</PermissionGuard>
```

## Page structure and data

| Component   | Props                                                                              | Behavior and usage                                                                                                                                                             |
| ----------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PageHeader  | Required `title`. Optional `description` and `action`.                             | Render the page heading and optional supporting copy. Supply the primary action when the screen permits it.                                                                    |
| Panel       | `title`, `children`, optional `action`.                                            | Group related content under a section heading.                                                                                                                                 |
| StatCard    | `label`, string or numeric `value`, optional `icon`.                               | Display one overview metric.                                                                                                                                                   |
| StatusBadge | String `value`.                                                                    | Render visible status text with success, warning, error or information tone derived from the value.                                                                            |
| DataTable   | `label`, `rows` with stable IDs, TanStack `columns`, optional `sort` and `onSort`. | Use semantic table markup and a named, focusable overflow region. Supply record action buttons through a column definition. Controlled sorting announces the active direction. |
| SearchInput | String `value`, `onChange`.                                                        | Render a named, controlled search input. Reset pagination when the feature updates query criteria.                                                                             |
| FilterBar   | `children`.                                                                        | Wrap controlled search and filter elements next to the affected list.                                                                                                          |
| Pagination  | One-based `page`, `pageSize`, `total`, `onChange`.                                 | Announce the page count and record count. Disable unavailable previous or next actions.                                                                                        |

Source modules are [structure](../../src/components/ui/structure.tsx) and [data table](../../src/components/ui/data-table.tsx).

## Forms and feedback

| Component          | Props                                                                                        | Behavior and usage                                                                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FormField          | `label`, optional `error`, render callback in `children`.                                    | Apply the supplied `id`, `aria-invalid` and `aria-describedby` attributes to the control. Errors appear alongside the labeled field.                                              |
| DatePicker         | Native input props excluding `type`.                                                         | Render a native date-only control. Used with `FormField` for coupon expiry. Apply `min` and `max` only when the domain defines date bounds.                                       |
| Dialog             | `title`, `children`, `onClose`, optional `busy` and `placement` (`center` or `end`).         | Open a native modal, associate its heading, restore trigger focus on close and ignore Escape during a busy state.                                                                 |
| DetailDrawer       | `title`, `children`, `onClose`.                                                              | Place a native modal at the end of the viewport. Use it for read-only record details, including issued prescription metadata.                                                     |
| ConfirmationDialog | `title`, description in `children`, `confirmLabel`, `onConfirm`, `onClose`, optional `busy`. | Present a confirm and cancel choice. Use `busy` while an asynchronous confirmation is pending to prevent duplicate actions and dismissal. The workspace uses this for demo reset. |
| EmptyState         | Optional `title` and `children`.                                                             | Explain the absence of records or missing results.                                                                                                                                |
| ErrorState         | `error`, optional `retry`.                                                                   | Distinguish expired session, denied access, missing record and service failure. Show the supplied correlation ID and recovery when available.                                     |
| RestrictedState    | Optional `children`.                                                                         | Display a standard access denied state with context-specific message when provided.                                                                                               |
| LoadingSkeleton    | Optional `label`.                                                                            | Announce pending work through a polite status and keep the decorative placeholder out of the accessibility tree.                                                                  |

Source modules are [form field](../../src/components/ui/form-field.tsx), [date picker](../../src/components/ui/date-picker.tsx), [dialog](../../src/components/ui/dialog.tsx), and [feedback](../../src/components/ui/feedback.tsx).

```tsx
<Panel title="Clinic profile">
  <FormField label="Clinic name" error={errors.name?.message}>
    {(attributes) => <input {...register("name")} {...attributes} />}
  </FormField>
</Panel>
```

```tsx
<FilterBar>
  <SearchInput value={search} onChange={setSearch} />
</FilterBar>
<DataTable label="Pet directory" rows={pets} columns={petColumns} />
<Pagination page={page} pageSize={pageSize} total={total} onChange={setPage} />
```

## Proposed components

These interfaces are illustrative and subject to workflow approval. Create a shared component when the feature needs it, and document exact properties alongside source.

| Component        | Proposed inputs and variants                                                                        | Behavior and usage                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| PetSummary       | Pet identifier, demographics, caregiver context and permitted clinical alerts.                      | Compose in an encounter header after checking clinical and organization visibility.                                     |
| ClinicalTimeline | Authorized entries, sort order, scope and selected revision.                                        | Show encounter dates, authorship and linked amendments in chronological context.                                        |
| AuditTimeline    | Authorized events containing actor, timestamp, type and subject identifier.                         | View audit history with stable event labels and correct scope.                                                          |
| DocumentPreview  | Document revision, draft or issued state, metadata, safe print action and optional release history. | Apply the draft warning to preview and print. Use the selected finalized revision when preparing an authorized release. |

See [responsive guidance](RESPONSIVE_GUIDELINES.md) and [accessibility guidelines](ACCESSIBILITY_GUIDELINES.md) before introducing a new variant.

## Collection views and filters

Use the shared collection toolbar for **Search**, **View**, **Sort** and **Filters**. Directory views share the same records and actions. The filter dialog exposes multiple selections, a matching count, individual removals and **Clear filters**. Search and filters belong to the active workspace. Only presentation choices are saved as view preferences.

| Screen                                                       | Views               | Filters                                      |
| ------------------------------------------------------------ | ------------------- | -------------------------------------------- |
| Doctors & staff                                              | Table, Cards        | Role, specialty, status                      |
| Pets                                                         | Table, Cards        | Species, status                              |
| Today’s schedule                                             | List, Cards         | Veterinarian, status                         |
| Appointments                                                 | List, Cards, Agenda | Veterinarian, status, date range             |
| Calendar                                                     | Day, Week, Month    | Veterinarian, status, date range             |
| Consultations and prescriptions                              | Table, Cards        | Veterinarian, status, recorded date range    |
| Pet history                                                  | Timeline, List      | Record type, status, date range              |
| Billing                                                      | Table, Cards        | Status, recorded date range                  |
| Availability                                                 | Table, Cards        | Veterinarian, weekday, status                |
| Services, notifications, verification and subscription plans | Table, Cards        | Status                                       |
| Platform directories                                         | Table, Cards        | Status, plus plan or council where available |

The Pet name itself is the chart link in record rows, cards and appointment details when a verified ID and Pet read access are present. Keep the separate record action keyboard-accessible. Calendar time navigation, booking slots and existing permission checks apply in every view.
