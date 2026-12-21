# StatusPill

Short uppercase status label: DNF, DNS, DSQ, Lapped, Pit, Live.

## Anatomy

- 20px tall, `radius-pill`, `overline`-style text, hairline border.

## Variants

- Out (DNF, DNS, DSQ): `danger` on `danger-bg`.
- Pit: `info` on `info-bg`.
- Lapped: dashed neutral border.
- Neutral (Sprint, Upcoming).
- Live (Phase 4): leading dot.

## States

- Static. Live pill (Phase 4) pulses its dot; no pulse under reduced motion.

## Sizes and spacing

- Height 20px, padding 0 `space-2`, `caption` 600 uppercase.

## Responsive

- Same at all widths; in the phone results table only the abbreviation shows.

## Accessibility

- Text is always present; abbreviations use `<abbr title>` (“Did not finish”).
- Keyboard and focus order: Not focusable; the `<abbr>` tooltip also shows on tap.
