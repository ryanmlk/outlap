# CopyLink

A read-only share URL with a copy button that confirms in place.

## Anatomy

- Read-only input (`code` font, `ink-muted`) joined to a secondary button “Copy link”.

## Variants

- Inline (field + button) and Button-only (in a card’s action row).

## States

- Default; copied: button shows check + “Copied” for 2 s and a polite live-region message; error: “Couldn’t copy — select the link and copy it” with the text selected.

## Sizes and spacing

- Height `control-md`; field and button share a border with no gap; button min width 112px so “Copied” doesn’t shift layout.

## Responsive

- Below `bp-sm` the button moves under the field at full width.

## Accessibility

- The input selects all on focus; the button label changes are announced.
- Keyboard and focus order: Focus order: field → button. Enter on the button copies.
