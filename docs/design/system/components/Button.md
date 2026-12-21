# Button

Triggers an action; verb-first, sentence-case labels (“Compare drivers”, “Save comparison”).

## Anatomy

- Label (`body-strong`), optional leading icon (16px), `radius-md`, height `control-md`.

## Variants

- Primary: `accent` fill, `accent-ink` text — at most one per view, for the thing the page is for.
- Secondary (default): `surface-1` with `line-strong` border.
- Ghost: no border, `ink-muted`; for toolbars and icon buttons.
- Danger: `danger-fill`; only inside DestructiveConfirm.
- Icon-only: square; requires `aria-label` and a Tooltip.

## States

- Hover, active (pressed), focus ring (2px `focus`, 2px offset), disabled (`opacity-disabled`, `aria-disabled` when it must stay focusable to explain why), loading (`aria-busy="true"`, spinner replaces the icon, label stays, width fixed).

## Sizes and spacing

- sm 28px (desktop table toolbars only), md 36px, lg 44px. Under `pointer: coarse` every button is at least 44px tall.

## Responsive

- Under `pointer: coarse` minimum height 44px; a page’s single primary action may go full-width below `bp-sm`.

## Accessibility

- Use `<button>` for actions and `<a>` for navigation, styled the same.
- Loading buttons keep focus and announce “Saving…” via a live region.
- Keyboard and focus order: Enter and Space activate; buttons follow DOM order (no positive tabindex). Icon-only buttons show their Tooltip on focus.
