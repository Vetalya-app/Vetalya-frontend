# Folder structure

| Original                     | Target                                                                | Purpose                                                     |
| ---------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------- |
| `app/[[...screen]]/page.jsx` | `src/app/(workspace)`, `(public)`, `(onboarding)`, `(platform-admin)` | Server route entry points and separate layouts              |
| `app/workspace.jsx`          | `src/features`, `src/components`, `src/providers`                     | Screens, shared primitives, session and query wiring        |
| `app/globals.css`            | `src/app/globals.css`                                                 | Global Tailwind setup, brand and semantic tokens            |
| Inline arrays                | `src/mocks`, `src/contracts`                                          | Fictional data, storage, runtime schemas                    |
| `public/logo.png`            | `public/logo.png`                                                     | Preserve the supplied logo and existing URL                 |
| Root README                  | `docs/` and root contributor guides                                   | Product, architecture, workflows, tests and release process |

Create a feature folder when there is code to own. Add subfolders for hooks, screens, UI, and contracts when a feature grows enough to need them.
