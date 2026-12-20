# ChartStates

What a chart shows when it has no plot yet: loading, empty, not enough data, and data still being fetched.

## Anatomy

- Same card and height as the loaded chart, so the page never jumps.
- Loading: skeleton axis lines + 3 faint skeleton series; no spinner.
- Empty: icon + “No laps recorded for this session”.
- Not enough data: icon + reason with the numbers (“Needs 5 clean laps from 2 drivers; this compound has 3 laps from 1 driver”).
- Fetching: JobProgress inside the plot area with elapsed time; the rest of the page stays usable.

## Accessibility

- States are announced through a polite live region; skeletons are `aria-hidden` with an `ol-sr` “Loading lap times”.
