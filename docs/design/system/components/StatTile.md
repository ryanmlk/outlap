# StatTile

One headline number with its label and context.

## Anatomy

- Label (`overline`).
- Value (`data-lg`, tabular).
- Context line (`body-sm`, `ink-muted`): who/when, optional delta or a mini identity (DriverChip, TyreBadge).

## Variants

- Plain, With delta, With identity.

## States

- Loading: skeleton value bar (32px tall). No data: value “—” with context “Not enough data”.

## Responsive

- 1 per row under `bp-sm`, 2 from `bp-sm`, 4 from `bp-lg`; never shrink the value below `data-lg`.

## Accessibility

- Rendered as a `<dl>`-like group: label is `<dt>`, value `<dd>`.
