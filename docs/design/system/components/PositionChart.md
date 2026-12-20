# PositionChart

Running order for all 20 drivers lap by lap; favourites highlighted, everyone else muted, one driver emphasised on hover.

## Anatomy

- y = position 1 at top to 20 at bottom, every position labelled at the left; x = lap.
- Muted series: `chart-muted`, 1.25px.
- Highlighted series (favourites by default, max 4, plus the hovered one): team colour via the team-colour rule, 2px (3px when hovered) with a surface halo; teammates’ second driver dashed (`6 4`).
- Direct labels: driver code at the right end of every line (muted codes in `ink-subtle`, highlighted in `ink`).
- Race overlays behind the lines (SC, VSC, red flag, rain).

## States

- Hover/focus a line or its end label: that driver highlights, others mute; the tooltip shows position, gap and tyre for that lap.
- Selecting a driver in the legend/filter pins them.
- No favourites: the top 3 finishers are highlighted.

## Responsive

- Minimum plot width 560px; scrolls inside its container at 375px with the end labels kept visible.

## Accessibility

- Muting uses lightness and width, highlighting adds the end label — identity never rests on hue.
- Keyboard: ↑/↓ cycles the highlighted driver, ←/→ moves the lap.
- Table view lists positions per lap.
