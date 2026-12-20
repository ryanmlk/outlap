# InlineChartCard

A chart placed inside an analyst answer; its data always comes from a tool result, never from the model.

## Anatomy

- ChartFrame at reduced height (200px) with a source line: “From get_lap_times · step 4”.
- “Open in Compare” link that loads the same inputs in the full page.

## States

- Loading (skeleton), rendered, error (“Couldn’t draw this chart” + the source table).

## Accessibility

- The chart’s `aria-label` is generated from the data, and the analyst text never depends on seeing the chart.
