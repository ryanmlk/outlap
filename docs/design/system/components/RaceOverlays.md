# RaceOverlays

Safety Car, Virtual Safety Car, red flag, yellow flag and rain marks, usable on any lap-based chart.

## Anatomy

- SC: solid band `overlay-sc` full plot height, label “SC” in `flag-sc` at the band’s top-left.
- VSC: 45° hatched band (`overlay-vsc` + `flag-vsc` hatch lines), label “VSC” — hatch vs solid tells SC and VSC apart without colour.
- Red flag: band `overlay-red`, label “RED”, plus a flag icon in the tooltip.
- Yellow flag: ▲ marker on the x axis in `flag-yellow` at the lap (double yellow: two stacked markers); tooltip names the sector.
- Rain: band `overlay-rain` labelled “RAIN” or, when the chart is busy, a 6px strip under the x axis.
- Optional track temperature line: 1px `ink-subtle` on its own small chart under the main one (never a second y axis).

## Variants

- SC, VSC, Red flag, Yellow / double yellow, Rain (band or strip), Track temperature line.

## States

- A “Race events” toggle in the chart options hides all overlays.

## Sizes and spacing

- Labels `caption` 600 at `space-1` inset; yellow markers 8px; rain strip 6px.

## Responsive

- Labels shorten to the first letter (S, V, R) on bands narrower than 24px.

## Accessibility

- Every band has a text label; the tooltip at a lap lists active events (“Safety Car, laps 12–15”).
- Overlay fills are ≤ 18% opacity so series stay readable over them.
- Keyboard and focus order: Overlays are not separately focusable; the plot’s crosshair tooltip and live region list the active events at each lap.
