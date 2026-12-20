# Toggle

An on/off switch that applies immediately (no Save button).

## Anatomy

- Track 36×20 `radius-pill`; thumb 14px; on = `accent` track + `accent-ink` thumb; label on the left or right.

## States

- Off, on, focus ring, disabled. Thumb slides over `duration-fast`; instant under reduced motion.

## Accessibility

- `<button role="switch" aria-checked>` with a visible label; state also shown by thumb position, not colour only.
