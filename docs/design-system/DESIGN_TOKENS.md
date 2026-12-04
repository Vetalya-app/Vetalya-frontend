# Design tokens

The shared stylesheet defines color, layout and radius variables. Feature components use shared classes and the configured Tailwind utilities. Apply the semantic role that describes the control, data or feedback. [Shared stylesheet](../../src/app/globals.css)

| Role              | CSS variable                            | Value and application                                                                                |
| ----------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Brand navy        | `--brand-navy`                          | `#173B65` for navigation and emphasis.                                                               |
| Brand teal        | `--brand-teal`                          | `#20938F` for verified accents.                                                                      |
| Brand coral       | `--brand-coral`                         | `#FF9568` for decorative brand emphasis and the inverse focus cue.                                   |
| Canvas            | `--canvas`                              | `#F8FAF9` for the workspace background.                                                              |
| Surface           | `--surface`                             | `#FFFFFF` for panels, controls and dialogs.                                                          |
| Secondary surface | `--pale-teal`                           | `#E8F3F1` for quiet emphasis and contextual backgrounds.                                             |
| Text              | `--text`                                | `#293B4A` for body text and data.                                                                    |
| Muted text        | `--muted`                               | `#526676` for supporting information.                                                                |
| Primary action    | `--primary`, `--primary-hover`          | `#16716E` and `#115C59` with white action text.                                                      |
| Secondary action  | `--secondary`, `--surface`              | Navy text on white.                                                                                  |
| Borders           | `--border`, `--control-border`          | `#DCE5E9` for dividers and decoration. `#7D909E` for control boundaries.                             |
| Focus             | `--focus`, `--inverse-focus`            | Dark teal on light surfaces, coral on navy navigation, and navy inside the selected navigation item. |
| Success           | `--success-text`, `--success-surface`   | `#17614E` on pale teal.                                                                              |
| Warning           | `--warning-text`, `--warning-surface`   | `#793E22` on `#FFF1E9`.                                                                              |
| Error             | `--error-text`, `--error-surface`       | `#9A2533` on `#FFF0F2`.                                                                              |
| Information       | `--info-text`, `--info-surface`         | Navy on `#EAF2FB`.                                                                                   |
| Disabled          | `--disabled-text`, `--disabled-surface` | `#637685` on `#EDF2F4`. Apply the native disabled state as appropriate.                              |

## Calendar surfaces

The calendar uses a warm neutral surface for date controls and time headings with a softly tinted current-day cell. The selected calendar view and current-day badge use the shared primary teal. Appointment cards use the shared status palette and carry a readable status label. [Calendar stylesheet](../../src/features/calendar/calendar.module.css)

## Verified palette pairs

Ratios use WCAG relative luminance and are rounded to two decimals. Normal text requires a ratio of at least 4.5:1 at Level AA. Meaningful non-text controls and graphics generally require 3:1 against adjacent colors. Test actual adjacent colors for focus indicators, borders and enabled controls. [WCAG 2.2 contrast criteria](https://www.w3.org/TR/WCAG22/#contrast-minimum)

| Foreground on background                |   Ratio | Use                                                  |
| --------------------------------------- | ------: | ---------------------------------------------------- |
| White on navy                           | 11.35:1 | Sidebar title and prominent links.                   |
| Primary text on canvas                  | 11.01:1 | Body text.                                           |
| Primary text on pale teal               | 10.18:1 | Text within a contextual panel.                      |
| Muted text on white                     |  5.96:1 | Supporting text in cards and controls.               |
| White on dark teal                      |  5.80:1 | Primary action labels.                               |
| Dark teal on canvas                     |  5.53:1 | Text links and light-surface focus.                  |
| Navy on coral                           |  5.27:1 | Text on an accent fill.                              |
| Control border on white                 |  3.30:1 | Boundary of enabled controls.                        |
| Success text on success surface         |  6.48:1 | Status and feedback.                                 |
| Warning text on warning surface         |  7.53:1 | Status and feedback.                                 |
| Error text on error surface             |  7.07:1 | Status and feedback.                                 |
| Information text on information surface | 10.05:1 | Status and feedback.                                 |
| White on brand teal                     |  3.73:1 | Use a darker teal for normal-size white action text. |
| White on coral                          |  2.15:1 | Use navy for accent text.                            |
| Dark teal on navy                       |  1.96:1 | Choose a light focus color for the navy navigation.  |

The base typography uses the system UI stack with a compact body size. A page has one page heading followed by group headings. The standard control minimum height is 40 px and the shared radius is 8 px. Individual controls may be compact where pointer targets and spacing remain usable. Evaluate new tokens across keyboard, loading, disabled and error states before using them in a feature.
