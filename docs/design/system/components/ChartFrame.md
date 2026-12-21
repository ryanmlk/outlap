# ChartFrame

The shared chart style every Out Lap chart is built on: card, title, controls, legend, axes, gridlines, tooltip, crosshair and notes.

## Anatomy

- Card: `chart-bg` (= `surface-1`), hairline, `radius-lg`; padding `space-3`/`space-4`.
- Header row: title (`heading-3`), optional SegmentedControl/filters on the right, then the legend (`caption`, `ink-muted`).
- Plot: gridlines `chart-grid` 1px horizontal only; x baseline `chart-axis`; tick labels `chart-label` 11px tabular; axis titles 11px weight 600 `ink-muted` at the axis ends (“Lap”, “Distance (m)”).
- Series: 2px lines, round joins; a 5px `chart-bg` halo under each highlighted line so crossings stay legible; markers ≥ 8px with a 2px surface ring.
- Crosshair: 1px dashed `chart-crosshair`, vertical, follows the pointer or arrow keys.
- Tooltip: `tooltip-bg`/`tooltip-ink`, `data-sm` tabular values, a header with the x value (“LAP 23 / 53”), one row per series with its legend swatch, code and value.
- Note line (`caption`, `ink-subtle`): data source, exclusions, “Includes fuel burn-off; not measured tyre wear.”

## Variants

- Lap-based (x = lap, integer ticks every 5/10).
- Distance-based (x = metres, telemetry).
- Categorical (bars).

## States

- See ChartStates: loading, empty, not enough data, fetching.

## Sizes and spacing

- Heights: 240px default, 320px for the position chart, 120px per telemetry trace; minimum plot width 320px.

## Responsive

- The plot keeps a minimum width of 560px for lap charts; below that the plot scrolls horizontally inside `.ol-chart-scroll` while the header and legend stay put.
- Tick density halves under `bp-md`.

## Accessibility

- The SVG has `role="img"` and an `aria-label` stating the takeaway (“Gap to leader: ALV led all 53 laps; BRN finished 2.4 s behind”).
- Every chart has a “Table” toggle that shows the same data as a DataTable.
- Keyboard: the plot is focusable; ←/→ move the crosshair one lap (or 50 m), the tooltip content is mirrored into a polite live region.
- Legend is present for ≥ 2 series; ≤ 4 series are also direct-labelled at line ends.
- No heavy shadows, blurs or gradients on marks (2,000 points per series must render smoothly).
- Keyboard and focus order: Focus order: header controls → legend/filter chips → plot (one tab stop) → Table toggle.
