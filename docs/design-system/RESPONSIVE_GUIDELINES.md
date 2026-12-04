# Responsive guidelines

Keep the active organization, location, page title and primary task within a usable viewport. The workspace starts with a 246 px sidebar. At 1100 px and below, split panels stack and stat cards use a two-column grid. At 760 px and below, navigation moves into a labeled modal and forms and record details use one column. [Shared stylesheet](../../src/app/globals.css)

| Layout              | Guidance                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Desktop             | Keep workspace navigation visible beside the main area when space allows. Group filters near tables and place overview cards on a grid.                                                                |
| Tablet              | Wrap dense header controls and reduce overview columns before clipping content. Offer collapsible navigation at its existing breakpoint.                                                               |
| Mobile              | Use the menu control to reveal navigation. Stack context selectors and action groups. Keep feedback and submit controls within the form flow, and give dialogs an internal scrolling area when needed. |
| Data tables         | Preserve semantic table structure. A horizontally scrollable table can preserve two-dimensional meaning. Keep the containing page and its surrounding controls reflowable.                             |
| Calendar            | Default to a single-day appointment agenda at phone widths. Keep date navigation and filters above the agenda, and confine overflow to the Week or Month board when one is selected.                   |
| Printable artifacts | For an approved clinical document, maintain readable text, split pages safely and include document state and audit identifiers. Draft prescription warnings must survive print output.                 |

Test at 320 CSS pixels and common phone, tablet and desktop sizes. Check 200% zoom, page versus container scrolling, gesture-free access to all operations, focused controls near sticky regions, and long organization and record labels. Review each implementation screen's notes for verified behavior. [WCAG 2.2 reflow](https://www.w3.org/TR/WCAG22/#reflow)

## Verified in the production preview

The patient directory maintained page-width reflow at 1360, 900, 390 and 320 CSS pixels in Chromium 128. The sidebar was visible at 1360 and 900 pixels. At 390 and 320 pixels, keyboard activation opened the navigation modal, the organization selector was available, and Escape closed the modal and restored focus. The skip link moved focus to the main landmark at all four widths.
