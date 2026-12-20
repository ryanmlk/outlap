# Skeleton

Placeholder shapes that hold the exact size of tables and charts while they load.

## Anatomy

- `surface-2` blocks, `radius-sm`, a `surface-3` shimmer every `duration-skeleton`.
- Table skeleton: header + 8 rows at row height; chart skeleton: see ChartStates.

## States

- Shown after 150ms (avoid flashes); replaced in place.

## Accessibility

- `aria-hidden="true"`; the container has `aria-busy="true"` and an `ol-sr` “Loading…”.
- Reduced motion: no shimmer, static blocks.
