# TyreBadge

Tyre compound as a coloured sidewall ring with its letter, plus new/used and tyre age.

## Anatomy

- Disc: 20px (28px large) circle, 3px ring in the compound colour (`tyre-soft` … `tyre-wet`), centre in `surface-1`, compound letter S/M/H/I/W in `ink`, weight 800.
- White (hard) and, on the light theme, yellow (medium) rings get a 1px `tyre-edge` outline.
- Optional text: age in laps (“12 L”) and “New” / “Used”.

## Variants

- New: solid ring. Used: dashed ring **and** the word “Used” in full layouts (never the ring style alone).
- Unknown compound: `tyre-unknown` ring with “?”.

## Accessibility

- The letter carries the compound for colour-blind users; the accessible name is the full phrase, e.g. “Soft, used, 12 laps old”.

## The consumer provides

Compound, new/used, age in laps.
