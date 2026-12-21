# Toggle

An on/off switch that applies immediately (no Save button).

## Anatomy

- Track 36×20 `radius-pill`; thumb 14px; on = `accent` track + `accent-ink` thumb; label on the left or right.

## Variants

- Label left (settings rows) and label right (inline options).

## States

- Off, on, focus ring, disabled. Thumb slides over `duration-fast`; instant under reduced motion.

## Sizes and spacing

- Track 36×20, thumb 14px, label gap `space-2`; row min height 44px under `pointer: coarse`.

## Responsive

- In settings rows the toggle stays right-aligned and the label wraps.

## Accessibility

- `<button role="switch" aria-checked>` with a visible label; state also shown by thumb position, not colour only.
- Keyboard and focus order: Space toggles; Enter also toggles.
