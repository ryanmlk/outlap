# DriverChip

Driver identity: photo or initials placeholder, three-letter code, car number and team colour.

## Anatomy

- Avatar (`avatar-sm` 24 / `avatar-md` 32 / `avatar-lg` 48, `radius-pill`): the headshot, or the **placeholder** — initials (first letters of first and last name) on the team colour, ink chosen by contrast.
- Team bar: 3px rounded bar in the team colour (adjusted by the team-colour rule for the surface).
- Code (`driver-code`, LEC), car number (`ink-subtle`, tabular), optional full name (`ink-muted`, truncates).

## Variants

- Compact (code only, tables on phone), Default (code + number), Full (code + name + team), Large (picker header).
- Teammate marker: the second driver of a team (by car number) shows a dashed team bar — the same mark used for their dashed chart line.

## States

- Images off / missing / failed: placeholder renders in the same box, so layout never shifts (`width`/`height` fixed before load).
- Favourite: filled star after the code.
- Selected (in pickers): `surface-3` behind the chip.

## Sizes and spacing

- Avatar 24 / 32 / 48px; gap `space-2`; team bar 3px × avatar height; code `driver-code`, number `caption`.

## Responsive

- Tables on phone use Compact (code only); names truncate with an ellipsis, never the code.

## Accessibility

- Photo `alt` is the driver’s full name; the placeholder has `aria-hidden` and the visible code + an `ol-sr` full name carry the identity.
- Initials ink is whichever of near-black/white reaches 4.5:1 on the team colour; if neither does, the fill is darkened (`OutLap.team.placeholder`).
- Keyboard and focus order: Not focusable on its own; inside links or buttons the chip’s visible code plus hidden full name form the accessible name.

## The consumer provides

Driver code, full name, number, team colour (hex from the data), headshot URL or null, and whether images are enabled.
