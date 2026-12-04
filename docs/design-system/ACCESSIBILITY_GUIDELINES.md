# Accessibility guidelines

Target WCAG 2.2 AA for applicable frontend experiences. Record checks at the screen and workflow level. A representative browser check covers only the tested flow and environment. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Semantics and inputs

- Use page and section headings in order. Use native links for navigation and buttons for actions.
- Provide a skip target, named navigation, a main landmark and a visible current-page indicator. Expose the current link with `aria-current="page"`.
- Give inputs visible labels. Connect help and error text to their control, expose invalid state, and bring actionable errors into the keyboard and screen-reader reading order.
- Use column headers and real cells in tables. Provide each record action with a named button and announce the current sort direction for sortable columns. When a table scrolls horizontally, keep its wrapper usable by keyboard.
- Give icons an accessible name where the icon is the only content of an interactive control. Adjacent text supplies the accessible name for decorative icons.

## Keyboard, focus and feedback

- Exercise the complete task with keyboard navigation and standard keyboard activation.
- Opening a dialog moves focus inside, contains sequential keyboard navigation and supports Escape when dismissal is safe. Closing it returns focus to the trigger or the next sensible control.
- Use a visible focus state that contrasts with its surrounding surface. Keep focus visible when headers and overlays scroll.
- Meet the 24-by-24 CSS pixel pointer target requirement or its spacing and other exceptions. Allow more space for frequently used controls where the layout supports it. [WCAG 2.2 target size](https://www.w3.org/TR/WCAG22/#target-size-minimum)
- Use an appropriately scoped status announcement for save and load results and a clear alert for a blocking error. Status labels accompany their color.
- Verify that access denied, loading and empty states have readable copy, consistent landmarks and available recovery actions when applicable.

## Verification

Use automated checks to supplement manual keyboard, zoom, contrast, screen-reader and mobile spot checks. Test context switching and permission changes in addition to component examples. Record the tested browser, viewport, assistive technology and state. Track gaps against the corresponding screen's acceptance criteria. See [design tokens](DESIGN_TOKENS.md) and [responsive guidelines](RESPONSIVE_GUIDELINES.md).
