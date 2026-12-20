# FormField

Label, control, help text and validation error as one unit.

## Anatomy

- Label (`body-sm` 600) above the control; optional “(optional)” in `ink-muted`.
- Help text (`caption`, `ink-muted`) under the control.
- Error (`caption`, `danger`, alert icon) replaces the help text when invalid.
- Gap `space-1` inside a field, `space-4` between fields.

## States

- Default, focus, invalid, disabled, read-only.

## Accessibility

- `<label for>`; help and error linked with `aria-describedby`; errors shown on blur or submit, not on every keystroke; on submit, focus moves to the first invalid field and an error summary lists all errors.
