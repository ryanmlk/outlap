# Select

Native select for short, plain lists (season, units, sort order).

## Anatomy

- Native `<select>` styled like TextInput with a drawn chevron.

## Variants

- Default and Compact (`control-sm`, in table toolbars on desktop only).

## States

- Default, hover (`ink-subtle` border), focus (2px `focus` ring), disabled, invalid.

## Sizes and spacing

- Height `control-md`, padding `space-3` with 32px reserved for the chevron.

## Responsive

- Native select uses the platform’s picker on phones.

## Accessibility

- Always paired with a visible `<label>`; native keyboard behaviour is kept.
- Use Picker instead when options need identity, search or more than ~12 entries.
- Keyboard and focus order: Native behaviour: arrow keys change, Alt+↓ opens.
