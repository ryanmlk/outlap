# FormField

Label, control, help text and validation error as one unit.

## Anatomy

- Label (`body-sm` 600) above the control; optional “(optional)” in `ink-muted`.
- Help text (`caption`, `ink-muted`) under the control.
- Error (`caption`, `danger`, alert icon) replaces the help text when invalid.
- Gap `space-1` inside a field, `space-4` between fields.

## Variants

- Text, Select, Picker, Choice group, Toggle row — the field wrapper is the same for each.

## States

- Default, focus, invalid, disabled, read-only.

## Sizes and spacing

- Label-to-control `space-1`, control-to-help `space-1`, fields `space-4` apart, sections `space-8` apart.

## Responsive

- Single column below `bp-md`; two-column forms only for short related pairs (from–to time).

## Accessibility

- `<label for>`; help and error linked with `aria-describedby`; errors shown on blur or submit, not on every keystroke; on submit, focus moves to the first invalid field and an error summary lists all errors.
- Keyboard and focus order: Focus order follows the visual order of fields; the error summary is focused on submit and links to each field.
