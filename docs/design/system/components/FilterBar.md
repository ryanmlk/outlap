# FilterBar

One row of filters above the charts and tables it controls (driver, team, compound).

## Anatomy

- Container: `surface-1`, hairline, `radius-lg`, `space-2` padding.
- Filter chips: toggle buttons with the team colour swatch or TyreBadge; pressed = `surface-3`, `ink`, weight 600 and a check icon.
- “Clear” ghost button at the end; result count (“Showing 4 of 20 drivers”).

## Variants

- Drivers (team swatch chips), Teams, Compounds (TyreBadge chips), Admin (Selects and inputs instead of chips).

## States

- Chip default, hover, pressed, focus, disabled.

## Sizes and spacing

- Chips `control-sm` (28px; 44px under `pointer: coarse`), gap `space-1`; container padding `space-2`.

## Responsive

- Below `bp-md` the bar shows one “Filters (3)” button that opens a Sheet with the same controls.

## Accessibility

- Chips are `aria-pressed` buttons; the bar is a `role="group"` with a label; count changes announce politely.
- Keyboard and focus order: Focus order: chips in display order → Clear. Space/Enter toggles a chip.
