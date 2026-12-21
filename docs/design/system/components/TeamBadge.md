# TeamBadge

Team identity: logo or placeholder plus name.

## Anatomy

- Logo box 24×24 (`radius-sm`, hairline inset): the team logo (contain-fit), or the placeholder — the first two letters of the team name on the team colour.
- Team name (`body`), optional season-specific colour swatch.

## Variants

- Logo + name (default), logo only (with `aria-label`), name only with swatch (images off in dense tables).

## States

- Images off or failed: placeholder, same box size.

## Sizes and spacing

- Logo box 24px (32px in headers), gap `space-2`.

## Responsive

- Name truncates below `bp-sm`; the logo box never shrinks.

## Accessibility

- Logo `alt=""` when the name is shown next to it (avoids double reading).
- Keyboard and focus order: Not focusable on its own.

## The consumer provides

Team name, team colour, logo URL or null.
