# PaceScatter

Clean-lap time against tyre age, one colour and marker shape per compound, with a trend line each.

## Anatomy

- x = tyre age (laps), y = lap time.
- Points 8px, compound colour with a 2px surface ring; marker shape per compound (Soft ●, Medium ■, Hard ◆, Inter ▲, Wet ▼) so compounds differ without colour.
- Trend line per compound: 2px, same colour, drawn over the points with a halo.
- Required label (verbatim): “Lap-time trend by tyre age. Includes fuel burn-off; not measured tyre wear.”

## Variants

- All compounds (up to 3), single compound with per-driver colouring off (points neutral, trend in compound colour).

## States

- Fewer than 5 clean laps from 2 drivers for a compound: that compound shows “Not enough data” in the legend and no trend.

## Sizes and spacing

- Height 320px; points 8px; trend line 2px.

## Responsive

- Minimum plot width 480px, scrolls inside the card; beyond 3 compounds small multiples stack vertically on phone.

## Accessibility

- Max three compounds on one plot (the categorical all-pairs limit); more → small multiples.
- Table view lists slope (s per lap) and sample size per compound.
- Keyboard and focus order: In the plot ←/→ steps through points in tyre-age order; the tooltip mirrors to the live region.
