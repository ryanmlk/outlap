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

## Accessibility

- Text is always present; abbreviations use `<abbr title>` (“Did not finish”).
