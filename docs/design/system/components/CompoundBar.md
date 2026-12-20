# CompoundBar

Each compound’s median clean-lap delta to the fastest compound, as horizontal bars.

## Anatomy

- Rows: TyreBadge + compound name, bar, value label at bar end (“+0.214 s/lap”).
- Baseline compound (fastest) shows a zero-length bar with the label “Fastest · baseline”.
- Bars 16px, compound fill, `radius-xs` data end, 2px gap; sample size under the name (“64 laps · 9 drivers”).

## States

- Not enough data for a compound: row shows the badge, an empty dashed track and “Not enough data (3 laps, 1 driver)”.

## Accessibility

- Values are always printed; the bar is a secondary cue.
