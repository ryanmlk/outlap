# EventNav

The season’s events as a grouped, scannable list with round number, name and date.

## Anatomy

- Season picker (Select or SegmentedControl 2023–2026) above.
- Groups by month with an `overline` heading.
- Event row: round (`R14`, tabular), event name, local date; current event highlighted with `accent-soft`.
- Upcoming events in `ink-muted` with a “Upcoming” pill; sprint weekends carry a “Sprint” pill.

## Variants

- Rail (desktop), List (season page on phone), Sheet (event pages on phone).

## States

- Hover `surface-2`; current `aria-current="page"`; upcoming (not yet run) still focusable, opens the event page with an empty state.

## Sizes and spacing

- Rail 280px; row `control-md` min, padding `space-2`/`space-3`; group heading `space-4` above.

## Responsive

- Desktop: a left rail (280px) beside the content. Phone: a full-width list on the season page; on event pages it opens in a Sheet from a “Season” button.

## Accessibility

- Each group is a `<section>` with a heading; rows are links.
- Search filter above long lists (type to filter by name or country).
- Keyboard and focus order: Focus order: season picker → search → event links in date order. The current event is scrolled into view on load.
