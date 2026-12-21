# InlineChartCard

A chart placed inside an analyst answer; its data always comes from a tool result, never from the model.

## Anatomy

- ChartFrame at reduced height (200px) with a source line: “From get_lap_times · step 4”.
- “Open in Compare” link that loads the same inputs in the full page.

## Variants

- Any lap-based chart type at reduced height; telemetry shows Speed and Delta rows only.

## States

- Loading (skeleton), rendered, error (“Couldn’t draw this chart” + the source table).

## Sizes and spacing

- Height 200px; card margin `space-4` above and below; source line `caption`.

## Responsive

- Fills the message width; scrolls horizontally inside the card on phone like ChartFrame.

## Accessibility

- The chart’s `aria-label` is generated from the data, and the analyst text never depends on seeing the chart.
- Keyboard and focus order: Focus order: plot → Table toggle → “Open in Compare”.
