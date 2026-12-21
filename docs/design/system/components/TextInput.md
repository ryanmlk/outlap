# TextInput

Single-line text and search fields.

## Anatomy

- Field: `surface-2`, 1px `line-strong`, `radius-md`, `control-md` height, `space-3` padding; placeholder `ink-subtle`.
- Search: leading search icon, clear button when filled, `type="search"`.

## Variants

- Text, Search, Number (tabular, right-aligned), Textarea (ChatInput builds on it).

## States

- Default, hover, focus (2px `focus` outline + border), filled, invalid (`danger` border + error text with icon), disabled, read-only (no border change, text `ink-muted`).

## Sizes and spacing

- Height `control-md` (44px under `pointer: coarse`), padding `space-3`, leading icon 16px with `space-2` gap.

## Responsive

- Full width of its field on phone; font size never under 16px on phone so iOS does not zoom.

## Accessibility

- Always a visible label (placeholder is never the label); errors linked with `aria-describedby` and `aria-invalid`.
- Search fields that filter live announce result counts (“12 events”).
- Keyboard and focus order: Esc clears a filled search field; the clear button is reachable with Tab.
