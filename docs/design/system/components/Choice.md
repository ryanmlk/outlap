# Choice

Checkboxes and radio groups.

## Anatomy

- 18px box (checkbox `radius-sm`, radio circle), 1px `line-strong`; checked fills `accent` with an `accent-ink` tick/dot.
- Label `body` to the right; the whole row (min 24px tall) is the target.

## Variants

- Checkbox, Radio group, Checkbox group (fieldset with shared help/error).

## States

- Unchecked, checked, indeterminate (dash), focus ring, disabled, invalid (group error text).

## Sizes and spacing

- Box 18px, label gap `space-2`, row min height 24px (44px under `pointer: coarse`), group gap `space-2`.

## Responsive

- Groups stack vertically below `bp-sm`; horizontal groups only for 2–3 short options.

## Accessibility

- Native inputs; radio groups in `<fieldset>` with `<legend>`.
- Keyboard and focus order: Checkbox: Space toggles. Radio group: one tab stop, arrow keys move and select.
