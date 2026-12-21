# TimeDelta

Lap times, sector times, gaps, intervals and deltas, formatted to the content rules with tabular figures.

## Anatomy

- Lap time `m:ss.sss` (1:23.456); sector `ss.sss`; gap/interval `+1.234` or `+1 LAP`; delta with explicit sign (`+0.412`, `−0.087`, true minus U+2212).

## Variants

- Timing colours: overall best `timing-overall` (purple) + ◆; personal best `timing-personal` (green) + ●; slower than PB `timing-slower` (yellow, sectors only). Optional cell tint `timing-*-bg`.
- Delta: faster `delta-gain` (green, same as `position-gain`) / slower `delta-loss` (rose), always with the sign and, where space allows, the word (“faster”, “slower”) or “A vs B” label.

## States

- Static. Pending values (session running, Phase 4) show “—” in `ink-subtle`.

## Sizes and spacing

- Inherits its context’s size: `data-sm` in tables, `data-lg` in StatTile; always tabular.

## Responsive

- Words (“faster”) drop below `bp-sm`; the sign always stays.

## Accessibility

- The ◆ / ● marks and a legend (“◆ fastest overall · ● personal best”) make timing colours readable without colour.
- Screen readers get the full phrase via `aria-label`: “1 minute 23.456, fastest overall”.
- Formatting helpers: `OutLap.fmt.lap`, `.sector`, `.delta`, `.gap`.
- Keyboard and focus order: Not focusable.
