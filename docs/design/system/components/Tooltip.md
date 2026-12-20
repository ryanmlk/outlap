# Tooltip

A short text label for an icon or abbreviation, shown on hover and on keyboard focus.

## Anatomy

- `tooltip-bg` (inverted), `tooltip-ink`, `caption` text, `radius-sm`, `shadow-2`, max width 260px.

## States

- Shows after 300ms hover or immediately on focus; hides on Esc, blur or pointer leave (WCAG 1.4.13: hoverable, dismissible, persistent).

## Accessibility

- Trigger references it with `aria-describedby`; content is never the only place essential information lives.
- On touch, abbreviations (DNF, VSC) open the tooltip on tap.

## The consumer provides

Chart tooltips use the same surface but are specified in ChartFrame.
