# SegmentedControl

Two to five mutually exclusive options that change how the current content is shown.

**Use it for:** Chart views (Position / Gap), units (Gap to leader / Interval), scope (Session / Weekend).

## Anatomy

- Track (`surface-2`, hairline, `radius-md`, 2px padding).
- Segments: `body-sm` labels; selected segment is `surface-1` with a `line-strong` border and `shadow-1`.

## Variants

- Text segments; icon segments (with `aria-label` and Tooltip).

## States

- Default, hover (`ink`), selected, focus ring, disabled (whole control at `opacity-disabled`).

## Sizes and spacing

- Height `control-md` (36px); 44px under `pointer: coarse`.

## Responsive

- If labels do not fit at 375px, switch to a Select with the same options.

## Accessibility

- `role="radiogroup"` with `role="radio"` + `aria-checked` buttons; arrow keys move and select; one tab stop.
- Selected state is shown by fill, border and weight — not colour alone.
