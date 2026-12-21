# PositionChange

Places gained, lost or unchanged since the start (or since a given lap).

## Anatomy

- Arrow ▲ / ▼ / ● + number, `caption` weight 600, tabular.

## Variants

- Gained: `position-gain` (green) ▲2. Lost: `delta-loss` (rose) ▼3. Same: `delta-neutral` ●.

## States

- Static. Unknown grid (pit-lane start): “PL” in `ink-muted` with tooltip “Started from the pit lane”.

## Sizes and spacing

- `caption` 600, arrow 8px, `space-hair` gap; column width 48px in tables.

## Responsive

- Same at all widths; always kept in the phone results table.

## Accessibility

- The arrow and number carry the meaning; colour is a third cue. Green and rose can look alike to red-green colour-blind users, so ▲/▼ must always be shown.
- Accessible text: “Gained 2 places”.
- Keyboard and focus order: Not focusable.
