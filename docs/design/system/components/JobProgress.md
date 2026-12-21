# JobProgress

Progress for background jobs such as “Fetching telemetry…”, which take 30 s to a few minutes while the rest of the page stays usable.

## Anatomy

- Dashed `line-strong` border (reads as “not here yet”), title with spinner, progress bar (indeterminate until the job reports steps), help text with typical duration and elapsed time, optional Cancel.
- Queued state shows position (“Queued · 2 jobs ahead”).

## Variants

- Inline (inside a chart area) and Page (top of a page for a multi-chart fetch).

## States

- Queued, running (indeterminate or %), done (replaced by the chart, plus a Toast if the user scrolled away), failed (Alert with Retry), source offline (“The data fetcher is offline. Your request is queued and will run when it’s back.”).

## Sizes and spacing

- Padding `space-4`, `radius-lg`, bar 4px tall, `space-2` gaps.

## Responsive

- Full width of the chart area at all sizes; Cancel moves under the text below `bp-sm`.

## Accessibility

- `role="status"` region; updates announced at most every 15 s; progress bar uses `role="progressbar"` with `aria-valuenow` when known.
- Reduced motion: no moving stripe; elapsed time still updates.
- Keyboard and focus order: Only Cancel/Retry are focusable; focus is never moved to the job when it finishes.
