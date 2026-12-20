# TextInput

Single-line text and search fields.

## Anatomy

- Field: `surface-2`, 1px `line-strong`, `radius-md`, `control-md` height, `space-3` padding; placeholder `ink-subtle`.
- Search: leading search icon, clear button when filled, `type="search"`.

## States

- Default, hover, focus (2px `focus` outline + border), filled, invalid (`danger` border + error text with icon), disabled, read-only (no border change, text `ink-muted`).

## Accessibility

- Always a visible label (placeholder is never the label); errors linked with `aria-describedby` and `aria-invalid`.
- Search fields that filter live announce result counts (“12 events”).
