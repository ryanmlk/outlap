# Dialog

A modal window for a short, focused task or confirmation.

## Anatomy

- Scrim: black at `opacity-scrim`.
- Panel: `surface-overlay`, `radius-lg`, `shadow-3`, max width 480px, padding `space-6`.
- Title (`heading-3`), body text (`ink-muted`), actions right-aligned: secondary first, primary last.

## Variants

- Standard; Destructive (see DestructiveConfirm); Form (fields in the body).

## States

- Enters with fade + 8px rise over `duration-slow`; reduced motion: appears instantly.

## Sizes and spacing

- Max width 480px (form 560px), padding `space-6`, title-to-body `space-2`, body-to-actions `space-6`, action gap `space-2`.

## Responsive

- Below `bp-md` dialogs that hold forms become a bottom Sheet; confirmations stay centred.

## Accessibility

- Native `<dialog>` with `showModal()` or `role="dialog"` + `aria-modal="true"` and `aria-labelledby`.
- Focus moves to the first field (or the least destructive button); Tab is trapped; Esc closes; focus returns to the trigger.
