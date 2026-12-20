# OfflineBanner

Full-width banner under the nav when the AI analyst (or the data fetcher) is unreachable.

## Anatomy

- `warning-bg`, `warning-border` bottom, wifi-off icon, one sentence, optional action (“See example conversations”).

## States

- Analyst offline; Fetcher offline (“New telemetry fetches are queued”). Health checks every 30 s; the banner disappears without reload when back.

## Accessibility

- `role="status"`; not dismissible while the condition holds; does not move focus.
