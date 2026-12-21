# OfflineBanner

Full-width banner under the nav when the AI analyst (or the data fetcher) is unreachable.

## Anatomy

- `warning-bg`, `warning-border` bottom, wifi-off icon, one sentence, optional action (“See example conversations”).

## Variants

- Analyst offline, Fetcher offline.

## States

- Analyst offline; Fetcher offline (“New telemetry fetches are queued”). Health checks every 30 s; the banner disappears without reload when back.

## Sizes and spacing

- Min height 40px, padding `space-2`/`space-4`, icon 16px, sticky under the nav (`z-sticky`).

## Responsive

- Text wraps; the action drops onto its own line below `bp-sm`.

## Accessibility

- `role="status"`; not dismissible while the condition holds; does not move focus.
- Keyboard and focus order: The action link is the only focusable part and comes right after the nav in tab order.
