# TelemetryTraces

Speed, throttle, brake, gear and delta-time for two laps, stacked on one distance axis with one shared crosshair.

## Anatomy

- Five rows sharing the x axis (distance in metres, ticks only on the bottom row): Speed (km/h, 160px), Throttle (%, 80px), Brake (on/off as a step, 48px), Gear (1–8 step, 64px), Delta (s, 96px, zero line emphasised).
- Row label at top-left of each row (`overline`) with the unit.
- Corner markers: numbered ticks (T1, T2…) along the top of the speed row; sector boundaries as full-height hairlines labelled S1/S2/S3.
- Driver A solid, B dashed in every row; the delta row uses one line: above zero = A slower (label “A slower ↑”), below = A faster.
- One crosshair across all rows; the tooltip lists every channel for both drivers at that distance.

## Variants

- Two drivers (default); single driver (delta row hidden).

## States

- Fetching: the lap-time chart works while the traces show JobProgress (“Fetching telemetry… usually 30 s to 3 min”); the rest of the page stays usable.
- Not available: ChartStates “Telemetry isn’t available for this lap”.

## Sizes and spacing

- Row heights 160 / 80 / 48 / 64 / 96px with `space-1` between; row labels `space-2` inset.

## Responsive

- Plot minimum width 560px; scrolls as one block so the crosshair stays aligned.

## Accessibility

- Delta direction is written on the axis (“A faster ↓ / A slower ↑”), not left to colour.
- Keyboard ←/→ moves the shared crosshair 50 m; Shift moves 500 m.
- Summary text above: “ALV was 0.142 s faster, gaining most in T1–T2”.
- Keyboard and focus order: The whole stack is one tab stop; ←/→ moves 50 m, Shift+←/→ 500 m, Home/End jump to start/finish.
