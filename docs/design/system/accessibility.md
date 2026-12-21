# Accessibility

Target: **WCAG 2.2 AA** in both themes, from 375px phones to large desktops.

## Contrast

Every text/background pair the system uses, computed from `tokens.json` (WCAG 2.x relative luminance). Text needs 4.5:1; graphics that carry meaning (focus ring, control borders, chart lines and marks) need 3:1. All pairs pass in both themes.

### Text pairs

| Foreground | Background | Dark | Light | Needs |
|---|---|---|---|---|
| `ink` | `bg` | 17.17 ✓ | 16.92 ✓ | 4.5:1 |
| `ink` | `surface-1` | 15.86 ✓ | 18.29 ✓ | 4.5:1 |
| `ink` | `surface-2` | 14.60 ✓ | 16.31 ✓ | 4.5:1 |
| `ink` | `surface-3` | 12.73 ✓ | 14.73 ✓ | 4.5:1 |
| `ink` | `surface-overlay` | 13.61 ✓ | 18.29 ✓ | 4.5:1 |
| `ink-muted` | `bg` | 8.99 ✓ | 7.31 ✓ | 4.5:1 |
| `ink-muted` | `surface-1` | 8.30 ✓ | 7.91 ✓ | 4.5:1 |
| `ink-muted` | `surface-2` | 7.64 ✓ | 7.05 ✓ | 4.5:1 |
| `ink-muted` | `surface-3` | 6.66 ✓ | 6.37 ✓ | 4.5:1 |
| `ink-muted` | `surface-overlay` | 7.12 ✓ | 7.91 ✓ | 4.5:1 |
| `ink-subtle` | `bg` | 6.67 ✓ | 5.62 ✓ | 4.5:1 |
| `ink-subtle` | `surface-1` | 6.15 ✓ | 6.08 ✓ | 4.5:1 |
| `ink-subtle` | `surface-2` | 5.67 ✓ | 5.42 ✓ | 4.5:1 |
| `ink-subtle` | `surface-overlay` | 5.28 ✓ | 6.08 ✓ | 4.5:1 |
| `tooltip-ink` | `tooltip-bg` | 15.56 ✓ | 14.60 ✓ | 4.5:1 |
| `accent` | `bg` | 8.60 ✓ | 4.79 ✓ | 4.5:1 |
| `accent` | `surface-1` | 7.94 ✓ | 5.18 ✓ | 4.5:1 |
| `accent` | `surface-2` | 7.31 ✓ | 4.62 ✓ | 4.5:1 |
| `accent-ink` | `accent` | 8.41 ✓ | 5.18 ✓ | 4.5:1 |
| `accent-soft-ink` | `accent-soft` | 8.71 ✓ | 6.60 ✓ | 4.5:1 |
| `ink-inverse` | `ink` | 16.15 ✓ | 18.29 ✓ | 4.5:1 |
| `info` | `info-bg` | 7.30 ✓ | 5.91 ✓ | 4.5:1 |
| `info` | `surface-1` | 8.41 ✓ | 6.70 ✓ | 4.5:1 |
| `success` | `success-bg` | 8.03 ✓ | 4.50 ✓ | 4.5:1 |
| `success` | `surface-1` | 9.31 ✓ | 5.02 ✓ | 4.5:1 |
| `warning` | `warning-bg` | 9.37 ✓ | 5.45 ✓ | 4.5:1 |
| `warning` | `surface-1` | 11.03 ✓ | 5.93 ✓ | 4.5:1 |
| `danger` | `danger-bg` | 7.08 ✓ | 5.66 ✓ | 4.5:1 |
| `danger` | `surface-1` | 7.92 ✓ | 6.47 ✓ | 4.5:1 |
| `danger-fill-ink` | `danger-fill` | 5.00 ✓ | 6.47 ✓ | 4.5:1 |
| `timing-overall` | `surface-1` | 6.80 ✓ | 6.98 ✓ | 4.5:1 |
| `timing-overall` | `surface-2` | 6.26 ✓ | 6.23 ✓ | 4.5:1 |
| `timing-overall` | `timing-overall-bg` | 6.08 ✓ | 6.03 ✓ | 4.5:1 |
| `timing-personal` | `surface-1` | 10.31 ✓ | 7.13 ✓ | 4.5:1 |
| `timing-personal` | `surface-2` | 9.49 ✓ | 6.36 ✓ | 4.5:1 |
| `timing-personal` | `timing-personal-bg` | 8.82 ✓ | 6.38 ✓ | 4.5:1 |
| `timing-slower` | `surface-1` | 11.73 ✓ | 5.93 ✓ | 4.5:1 |
| `timing-slower` | `surface-2` | 10.80 ✓ | 5.28 ✓ | 4.5:1 |
| `delta-gain` | `surface-1` | 9.31 ✓ | 7.13 ✓ | 4.5:1 |
| `delta-gain` | `surface-2` | 8.57 ✓ | 6.36 ✓ | 4.5:1 |
| `delta-loss` | `surface-1` | 6.67 ✓ | 6.29 ✓ | 4.5:1 |
| `delta-loss` | `surface-2` | 6.15 ✓ | 5.60 ✓ | 4.5:1 |
| `position-gain` | `surface-1` | 9.31 ✓ | 7.13 ✓ | 4.5:1 |
| `position-gain` | `surface-2` | 8.57 ✓ | 6.36 ✓ | 4.5:1 |
| `position-gain` | `accent-soft` | 7.61 ✓ | 6.44 ✓ | 4.5:1 |
| `ink` | `timing-overall-bg` | 14.18 ✓ | 15.81 ✓ | 4.5:1 |
| `ink` | `timing-personal-bg` | 13.57 ✓ | 16.38 ✓ | 4.5:1 |
| `ink` | `info-bg` | 13.76 ✓ | 16.14 ✓ | 4.5:1 |
| `ink` | `success-bg` | 13.67 ✓ | 16.42 ✓ | 4.5:1 |
| `ink` | `warning-bg` | 13.47 ✓ | 16.83 ✓ | 4.5:1 |
| `ink` | `danger-bg` | 14.18 ✓ | 16.02 ✓ | 4.5:1 |
| `ink` | `accent-soft` | 12.96 ✓ | 16.53 ✓ | 4.5:1 |

### Graphic pairs (3:1)

| Graphic | Against | Dark | Light | Needs |
|---|---|---|---|---|
| `focus` | `bg` | 11.54 ✓ | 4.79 ✓ | 3:1 |
| `focus` | `surface-1` | 10.65 ✓ | 5.18 ✓ | 3:1 |
| `focus` | `surface-2` | 9.81 ✓ | 4.62 ✓ | 3:1 |
| `focus` | `surface-3` | 8.55 ✓ | 4.17 ✓ | 3:1 |
| `focus` | `surface-overlay` | 9.14 ✓ | 5.18 ✓ | 3:1 |
| `line-strong` | `surface-1` | 3.64 ✓ | 3.63 ✓ | 3:1 |
| `line-strong` | `surface-2` | 3.35 ✓ | 3.24 ✓ | 3:1 |
| `line-strong` | `bg` | 3.94 ✓ | 3.36 ✓ | 3:1 |
| `tyre-soft` | `surface-1` | 5.49 ✓ | 3.73 ✓ | 3:1 |
| `tyre-edge` | `surface-1` | 6.89 ✓ | 6.08 ✓ | 3:1 |
| `tyre-inter` | `surface-1` | 7.99 ✓ | 3.66 ✓ | 3:1 |
| `tyre-wet` | `surface-1` | 5.42 ✓ | 3.94 ✓ | 3:1 |
| `flag-sc` | `surface-1` | 8.36 ✓ | 5.02 ✓ | 3:1 |
| `flag-red` | `surface-1` | 4.77 ✓ | 6.47 ✓ | 3:1 |
| `flag-yellow` | `surface-1` | 11.73 ✓ | 4.92 ✓ | 3:1 |
| `chart-crosshair` | `surface-1` | 10.89 ✓ | 10.31 ✓ | 3:1 |
| `delta-gain` | `surface-1` | 9.31 ✓ | 7.13 ✓ | 3:1 |
| `delta-loss` | `surface-1` | 6.67 ✓ | 6.29 ✓ | 3:1 |
| `position-gain` | `surface-1` | 9.31 ✓ | 7.13 ✓ | 3:1 |

Notes:
- `ink-disabled` is used only for disabled controls, which WCAG exempts; it never carries information.
- Gridlines (`chart-grid`), the x baseline (`chart-axis`) and `line` hairlines are decorative; the tick labels and control borders that carry meaning are checked above.
- The **Medium** tyre ring (yellow) is under 3:1 on the light theme's white surface, so on light it always carries the 1px `tyre-edge` outline, and the letter M (in `ink`) carries the meaning. The same applies to the white **Hard** ring in both themes.
- Compound letters inside stint segments are `#12151a` bold; every compound fill gives at least 4.5:1 with it (the lowest is Wet on light: 4.65:1).
- Team colours are data, not tokens. The team-colour rule (see *Chart guidelines*) raises any team colour to 3:1 against the chart surface at render time and picks a 4.5:1 ink for placeholders.

## Focus

- Every interactive element shows `:focus-visible` as a **2px solid `focus` outline with a 2px offset** (the gap shows the surface colour). `focus` reaches at least 4:1 on every surface in both themes (3:1 is required).
- Inputs draw the outline at offset 0 and also switch their border to `focus`.
- Listbox options show the active option with `surface-2` plus an inset 2px `focus` bar.
- Focus is never removed; a sticky header never covers the focused element (`scroll-padding-top: var(--nav-height)` on the page).
- Focus order follows reading order: skip link → nav → page header actions → filters → content → footer.

## Keyboard

| Component | Keys |
|---|---|
| Tabs | ←/→ move and select, Home/End |
| SegmentedControl, radio groups | ←/→ or ↑/↓ move and select; one tab stop |
| Picker (combobox) | type to filter, ↑/↓ move, Enter select, Esc close, Home/End |
| Dialog, Sheet | Tab trapped, Esc closes, focus returns to trigger |
| Charts | plot is focusable; ←/→ move the crosshair (1 lap or 50 m; Shift = 500 m); ↑/↓ change the highlighted driver in the position chart; tooltip mirrored to a polite live region |
| DataTable | sort buttons in headers; Enter/Space sorts |
| ChatInput | Enter sends, Shift+Enter new line |

## Targets

- WCAG 2.2 AA minimum 24×24px; Out Lap uses 36px controls on desktop and **44px under `pointer: coarse`** (and below `bp-md`).
- Inline links in text are exempt but get 2px underline offset for clarity.
- Chart hit areas (dots, line hover) are at least 24px even when the mark is smaller.

## Colour independence

See *Chart guidelines › Colour-blind strategy*. In the UI: favourite rows add a star and an inner bar, invalid fields add an icon and text, status pills always have words, toggles show thumb position, selected segments change fill, border and weight.

## Reduced motion

`@media (prefers-reduced-motion: reduce)`:
- All `duration-*` tokens become 0ms (tokens.css redefines them).
- Skeleton shimmer, indeterminate progress stripes and spinners stop; a static, half-opacity bar or ring remains so the state is still visible.
- The streaming caret stops blinking; analyst text is revealed in sentence chunks rather than per token.
- Charts never animate in; crosshair and tooltip move instantly.
- Sheets and dialogs appear without sliding.

## Screen readers and structure

- One `<h1>` per page (PageHeader). Landmarks: `nav`, `main#content`, `footer`.
- Tables are real `<table>`s with captions and `scope`; charts are `role="img"` with an `aria-label` that states the takeaway, plus a Table view.
- Live regions: analyst thread (`role="log"`, polite, sentence chunks), job progress (`role="status"`, at most every 15 s), toasts (`role="status"`), errors (`role="alert"`).
- Images: driver photo `alt` = full name; team logo `alt=""` beside the team name; placeholders `aria-hidden` with the name in text.
- Language: `<html lang="en">`; abbreviations (DNF, VSC, SC) are `<abbr>` with the full term.

## Testing checklist

- `node docs/design/system/tokens/src/build-tokens.mjs /tmp/out docs/design/system` rebuilds the tokens and prints “all pass” when every pair above meets its target.
- axe-core on each screen in both themes, at 375px and 1280px.
- Keyboard-only run through each journey in the PRD (§3).
- Chrome DevTools vision deficiency emulation (protanopia, deuteranopia, tritanopia, achromatopsia) on every chart.
- `prefers-reduced-motion` and `forced-colors: active` spot checks (borders and focus remain visible).
