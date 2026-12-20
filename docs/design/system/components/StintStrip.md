# StintStrip

One horizontal bar per driver showing tyre compound by lap range (Gantt-like).

## Anatomy

- Rows in finishing order: DriverChip (compact) at left, then a 14px bar track spanning lap 1 → last lap.
- Segments filled with the compound colour, separated by 2px `chart-bg` gaps, `radius-xs` ends; white/yellow fills carry the 1px `tyre-edge` outline.
- Compound letter inside every segment ≥ 18px wide (`#12151a` on all compound fills, which all clear 4.5:1 for 10px bold); used tyres show a small “U” after the letter.
- Pit stop: the gap itself; hover shows lap, stationary time, compound change.
- Overlays from RaceOverlays drawn behind all rows.

## Responsive

- Bar track min width 480px; at phone width the strip scrolls with the driver column sticky.

## Accessibility

- Letters in segments mean compounds never rely on hue; a legend of the compounds used sits above.
- Table view: driver, stint, compound, new/used, laps from–to.
