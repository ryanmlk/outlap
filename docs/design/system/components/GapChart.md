# GapChart

Gap to the leader by lap for the drivers the user selects.

## Anatomy

- y = gap in seconds, 0 (leader) at the top, growing downward so “further back” reads as lower; ticks `+0`, `+10`, `+20`.
- x = lap. Lapped cars leave the chart with a “+1 LAP” end label.
- Driver selector: FilterBar chips (max 6 drivers; default favourites + leader).

## Variants

- Gap to leader / Interval to car ahead (SegmentedControl).

## States

- Pit laps: a hollow marker on the line. SC periods compress gaps — the band explains the drop.

## Sizes and spacing

- Height 280px; driver chips above the plot with `space-2` gap.

## Responsive

- Minimum plot width 560px, scrolls inside the card at 375px; chips wrap or move into a Sheet below `bp-md`.

## Accessibility

- Direct end labels for ≤ 4 drivers; teammates dashed; tooltip lists gaps sorted by position.
- Keyboard and focus order: Focus order: Gap/Interval control → driver chips → plot. In the plot ←/→ moves the lap and ↑/↓ cycles the highlighted driver.
