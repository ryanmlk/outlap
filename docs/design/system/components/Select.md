# Select

Native select for short, plain lists (season, units, sort order).

## Anatomy

- Native `<select>` styled like TextInput with a drawn chevron.

## States

- Default, hover (`ink-subtle` border), focus (2px `focus` ring), disabled, invalid.

## Accessibility

- Always paired with a visible `<label>`; native keyboard behaviour is kept.
- Use Picker instead when options need identity, search or more than ~12 entries.
