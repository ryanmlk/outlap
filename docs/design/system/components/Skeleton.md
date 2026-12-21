# Skeleton

Placeholder shapes that hold the exact size of tables and charts while they load.

## Anatomy

- `surface-2` blocks, `radius-sm`, a `surface-3` shimmer every `duration-skeleton`.
- Table skeleton: header + 8 rows at row height; chart skeleton: see ChartStates.

## Variants

- Text line, block, avatar circle, table rows, chart (see ChartStates).

## States

- Shown after 150ms (avoid flashes); replaced in place.

## Sizes and spacing

- Text lines at the line height of the text they replace; widths vary 60–90% so it reads as text.

## Responsive

- Matches the responsive layout of what it replaces.

## Accessibility

- `aria-hidden="true"`; the container has `aria-busy="true"` and an `ol-sr` “Loading…”.
- Reduced motion: no shimmer, static blocks.
- Keyboard and focus order: Not focusable.
