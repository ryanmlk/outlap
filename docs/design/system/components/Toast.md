# Toast

Brief confirmation of something that just happened (“Comparison saved”, “Telemetry ready”).

## Anatomy

- `surface-overlay`, `shadow-2`, `radius-lg`; status icon, one line, optional action, close button.
- Stack bottom-right on desktop, bottom-centre above the safe area on phone; max 3.

## States

- Auto-dismiss after 6 s (paused on hover/focus); errors never auto-dismiss — use Alert for errors that need action.

## Accessibility

- Rendered into a `role="status"` live region; actions are reachable by keyboard and also available elsewhere on the page.
