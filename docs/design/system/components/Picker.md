# Picker

Searchable combobox for season, event, session, driver and lap, showing rich identity in each option.

## Anatomy

- Trigger: looks like a field (`surface-2`, `line-strong`, chevron); shows the selection with its identity (DriverChip, TyreBadge) or a placeholder (“Pick a driver”).
- Listbox: `surface-overlay`, `radius-lg`, `shadow-2`, max height 280px; search field on top for lists over 8 items; optional group labels (`overline`).
- Option: 36px min height; leading identity, label, trailing meta (`ink-subtle`, tabular: car number, lap time, date).

## Variants

- Season (2023–2026, no search).
- Event (grouped by month, search).
- Session (FP1…Race; sessions without data disabled with reason).
- Driver (search by code, name, number; team colour bar; favourites group first).
- Lap (lap number, time, tyre; “Fastest” tag on the default; invalid/deleted laps disabled).

## States

- Closed, open, active option (`surface-2` + inset focus bar), selected (`surface-3`, check), disabled option (`ink-disabled`, not selectable), no results (“No drivers match ‘xyz’”), loading (skeleton options).

## Sizes and spacing

- Trigger `control-md`; options 36px (44px in Sheets); listbox max height 280px, padding `space-1`.

## Responsive

- Below `bp-md` the listbox opens in a bottom Sheet with the search field focused and 44px options.

## Accessibility

- WAI-ARIA combobox pattern: input `role="combobox"` with `aria-expanded`, `aria-controls`, `aria-activedescendant`; listbox `role="listbox"`, options `role="option"` + `aria-selected`.
- ↑/↓ move, Enter selects, Esc closes, typing filters; Home/End jump.

## The consumer provides

The option list (already filtered to the session), the default selection and the change handler.
