# Tooltip

A short text label for an icon or abbreviation, shown on hover and on keyboard focus.

## Anatomy

- `tooltip-bg` (inverted), `tooltip-ink`, `caption` text, `radius-sm`, `shadow-2`, max width 260px.

## Variants

- Text (default) and Chart tooltip (ChartFrame).

## States

- Shows after 300ms hover or immediately on focus; hides on Esc, blur or pointer leave (WCAG 1.4.13: hoverable, dismissible, persistent).

## Sizes and spacing

- Padding `space-1`/`space-2`, offset 6px, max width 260px, `z-tooltip`.

## Responsive

- On touch it opens on tap and closes on outside tap.

## Accessibility

- Trigger references it with `aria-describedby`; content is never the only place essential information lives.
- On touch, abbreviations (DNF, VSC) open the tooltip on tap.
- Keyboard and focus order: Appears on focus of its trigger; Esc hides it without moving focus.

## The consumer provides

Chart tooltips use the same surface but are specified in ChartFrame.
