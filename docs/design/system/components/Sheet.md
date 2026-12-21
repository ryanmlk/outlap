# Sheet

A panel that slides from the bottom (phone) or side (desktop) for pickers, filters and navigation.

## Anatomy

- Grip (36×4, `line-strong`) on bottom sheets.
- Header with title and close button.
- Scrollable body; optional sticky footer with Apply / Reset.

## Variants

- Bottom (phone, default up to `bp-md`), Side (desktop filters, 400px).

## States

- Slides in over `duration-slow` with `ease-standard`; reduced motion: no slide, fades instantly.

## Sizes and spacing

- Side sheet 400px; bottom sheet full width with `radius-lg` top corners; header `control-lg`, padding `space-4`.

## Responsive

- Max height 90vh on phone; body scrolls, header and footer stay fixed.

## Accessibility

- Same as Dialog: modal, labelled, focus-trapped, Esc and close button dismiss.
- Drag-to-dismiss is optional; the close button is always present.
- Keyboard and focus order: Focus moves to the title or first field; Tab is trapped; Esc closes; focus returns to the trigger.
