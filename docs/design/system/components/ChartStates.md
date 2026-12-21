# ChartStates

What a chart shows when it has no plot yet: loading, empty, not enough data, and data still being fetched.

## Anatomy

- Same card and height as the loaded chart, so the page never jumps.
- Loading: skeleton axis lines + 3 faint skeleton series; no spinner.
- Empty: icon + “No laps recorded for this session”.
- Not enough data: icon + reason with the numbers (“Needs 5 clean laps from 2 drivers; this compound has 3 laps from 1 driver”).
- Fetching: JobProgress inside the plot area with elapsed time; the rest of the page stays usable.

## Variants

- Loading, Empty, Not enough data, Fetching (JobProgress), Error (Alert with Retry inside the plot area).

## States

- Each variant is itself a state of ChartFrame; transitions swap in place with no height change. Error keeps the last good data visible with a stale note when there was any.

## Sizes and spacing

- Same height as the chart it stands in for (240 / 320 / 120 per telemetry row); message block centred, max width 360px, icon 24px, `space-2` gaps.

## Responsive

- Follows ChartFrame; the message never scrolls horizontally even when the plot would.

## Accessibility

- States are announced through a polite live region; skeletons are `aria-hidden` with an `ol-sr` “Loading lap times”.
- Keyboard and focus order: Only the action (Retry, Cancel fetch) is focusable; the plot tab stop is removed until data loads.
