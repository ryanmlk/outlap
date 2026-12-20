# FilterBar

One row of filters above the charts and tables it controls (driver, team, compound).

## Anatomy

- Container: `surface-1`, hairline, `radius-lg`, `space-2` padding.
- Filter chips: toggle buttons with the team colour swatch or TyreBadge; pressed = `surface-3`, `ink`, weight 600 and a check icon.
- “Clear” ghost button at the end; result count (“Showing 4 of 20 drivers”).

## States

- Chip default, hover, pressed, focus, disabled.

## Responsive

- Below `bp-md` the bar shows one “Filters (3)” button that opens a Sheet with the same controls.

## Accessibility

- Chips are `aria-pressed` buttons; the bar is a `role="group"` with a label; count changes announce politely.
