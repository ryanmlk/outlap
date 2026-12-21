# Chart guidelines

Charts carry most of Out Lap's value. They share one style (ChartFrame) and a small set of rules so that a fan can move between the position chart, the gap chart and the telemetry traces without relearning anything.

## Shared style

- **Card:** `chart-bg` (= `surface-1`), hairline `line`, `radius-lg`. Title `heading-3`, controls on the right, legend under the title.
- **Grid and axes:** horizontal gridlines only, 1px `chart-grid`; x baseline 1px `chart-axis`; no y axis line. Tick labels 11px `chart-label`, tabular. Axis titles at the axis ends (“Lap”, “Distance (m)”, “Gap (s)”) in 11px 600 `ink-muted`.
- **Lines:** 2px, round joins; 3px when hovered; a 5px `chart-bg` halo under every highlighted line so crossings stay readable. Muted lines 1.25px `chart-muted`.
- **Markers:** ≥ 8px, 2px `chart-bg` ring. Hit targets are larger than the mark (≥ 24px).
- **Bars and stint segments:** `radius-xs` data end, 2px `chart-bg` gap between adjacent fills.
- **Crosshair:** 1px dashed `chart-crosshair`; on stacked charts one crosshair spans every row.
- **Tooltip:** `tooltip-bg`/`tooltip-ink`, `radius-sm`, `shadow-2`. Header is the x value (“LAP 23 / 53”, “2,140 m”); one row per series with its swatch (solid or dashed), code and value, sorted by value or position.
- **Legend:** for 2+ series; with ≤ 4 series also label line ends directly. Legend swatches show the line style (solid/dashed), not just the colour.
- **Notes:** `caption` `ink-subtle` under the plot: exclusions, sample sizes, required wording.
- **One y axis per chart, always.** Track temperature or rain never share an axis with lap times; they get their own small chart or a strip.
- **Performance:** up to ~2,000 points per series. No per-mark shadows, blurs, gradients or filters; draw muted series first in a single path each.

## Colour of series

Series are coloured by **what they are**, in this order of precedence:

1. **Tyre compounds** → `tyre-*` tokens (with letters/shapes).
2. **Drivers and teams** → the team colour from the data, passed through the team-colour rule.
3. **Anything else** (e.g. weather channels, generic categories) → `cat-1` … `cat-8` in fixed order, never cycled. A 9th series folds into “Other” or small multiples. Scatter plots use at most the first three slots. The slots are validated for colour-vision deficiency on both chart surfaces (worst adjacent CVD ΔE 10.1 on dark).

Colour follows the entity, never its rank: filtering a chart never repaints the drivers that remain.

## The team-colour rule

Team colours change every season and range from white to near-black. Apply this per theme, at render time (`OutLap.team.line(teamHex, surface, ink)`):

1. If the team colour has **≥ 3:1** contrast against `chart-bg`, use it unchanged.
2. Otherwise, step it toward the theme's `ink` in 5% increments until it reaches 3:1. A white team colour on the light theme becomes a mid grey; a near-black one on the dark theme becomes a mid grey. Hue is kept as far as possible.
3. Placeholders (initials on the team colour, `OutLap.team.placeholder(teamHex)`) use the **raw** team colour as the fill and whichever of white / near-black ink reaches 4.5:1; if neither does, the fill is darkened until one does.
4. Text never takes a team colour. Labels, values and legends stay in `ink` / `ink-muted`; a coloured swatch or bar beside them carries identity.

## Telling drivers apart without colour

- **Teammates share a colour.** The second driver of a team (higher car number) is always drawn **dashed (`6 4`)**, and their DriverChip team bar is dashed too, so the pairing is learnable across the app.
- **Two-driver comparisons:** Driver A is always **solid**, Driver B always **dashed**, whatever their teams. Legends read “A · ALV”, “B · CAS”.
- **Direct labels:** line ends carry the driver code.
- **Hover/focus highlighting** dims everything else to `chart-muted`.

## Up to 20 series (position chart)

Show all 20 lines, but never 20 colours at once: by default only favourites (max 4) — or the top 3 finishers if there are none — are in team colour; the other 16 are `chart-muted`. Every line gets an end label with its code (muted codes in `ink-subtle`). Hover, focus or ↑/↓ highlights one more driver. This keeps the chart readable for everyone and identity never depends on hue.

## Chart types

| Chart | Spec | Key rules |
|---|---|---|
| Position chart | `components/PositionChart` | y inverted (P1 on top), favourites highlighted, muted rest, end labels |
| Gap chart | `components/GapChart` | 0 at top, gaps grow downward; leader/interval switch; ≤ 6 drivers; pit markers hollow |
| Lap-time chart | `components/LapTimeChart` | A solid / B dashed; pit and SC laps marked; 107% window, outliers as ▲ at edge; click selects lap |
| Telemetry traces | `components/TelemetryTraces` | Speed / Throttle / Brake / Gear / Delta stacked on one distance axis, one crosshair, corner (T1…) and sector (S1…) markers; delta direction written on the axis |
| Tyre stint strip | `components/StintStrip` | One bar per driver, compound segments with letters, 2px gaps, used = “U” |
| Pace scatter | `components/PaceScatter` | Shape per compound, trend per compound, required label, ≤ 3 compounds |
| Compound bars | `components/CompoundBar` | Fastest = baseline, others “+X.XXX s/lap”, sample size, “Not enough data” rows |
| Race overlays | `components/RaceOverlays` | SC solid, VSC hatched, RED band, yellow ▲ markers, RAIN band/strip, all labelled |
| States | `components/ChartStates` | Loading skeleton, empty, not enough data (with numbers), fetching (JobProgress) |

## Colour-blind strategy (summary)

1. Every colour-coded thing has a non-colour twin: letters, shapes, line styles, hatching, signs, arrows, labels.
2. Default views mute most series so only a few colours compete.
3. Gains (places and time) are green, losses rose. Because that pair can be confused with red-green colour blindness, the ▲/▼ arrow or the +/− sign and the number always carry the meaning.
4. The categorical palette is validated for CVD separation; team colours are not guaranteed distinct, so dashing and labels carry identity.
5. Every chart has a Table view and an `aria-label` that states the takeaway.
