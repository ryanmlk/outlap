# Toast

Brief confirmation of something that just happened (“Comparison saved”, “Telemetry ready”).

## Anatomy

- `surface-overlay`, `shadow-2`, `radius-lg`; status icon, one line, optional action, close button.
- Stack bottom-right on desktop, bottom-centre above the safe area on phone; max 3.

## Variants

- Success, Info, Warning (no auto-dismiss), with action.

## States

- Auto-dismiss after 6 s (paused on hover/focus); errors never auto-dismiss — use Alert for errors that need action.

## Sizes and spacing

- Width 360px max, padding `space-3`, `space-2` between stacked toasts, `z-toast`.

## Responsive

- Full width minus `space-4` margins below `bp-sm`, above the safe area.

## Accessibility

- Rendered into a `role="status"` live region; actions are reachable by keyboard and also available elsewhere on the page.
- Keyboard and focus order: Toasts do not take focus; F6 (or the skip link list) reaches the toast region; actions follow the close button order.
