# DataTable

Dense, sortable tables for results, laps, pit stops and the audit log, with numbers that line up.

## Anatomy

- Wrapper (`.ol-table-wrap`): `surface-1`, hairline, `radius-lg`, scrolls horizontally inside itself.
- Header: `overline` text, `ink-muted`, sticky (`z-sticky`), `line-strong` bottom rule; sortable headers are buttons with an arrow icon.
- Rows: `row-default` 40px (compact 32px), hairline separators, no zebra stripes.
- Number columns: right-aligned, `font-variant-numeric: tabular-nums`, header right-aligned too.
- First column (position or driver) can be sticky on phone.

## Variants

- Default (40px rows); Compact (32px rows, `body-sm`, `space-2` cell padding) for lap-by-lap and audit tables.
- Results: Pos, Driver (DriverChip), Team, Grid, PositionChange, Time/Gap, Status, Pts. Qualifying adds Q1/Q2/Q3.

## States

- Hover row: `surface-2`.
- Favourite driver row: `accent-soft` background **and** a 2px `accent` inner bar on the first cell **and** a filled star icon by the name (never colour alone).
- Selected row: `surface-3` + `aria-selected`.
- Sorted column: header in `ink` with ▲/▼ and `aria-sort`.
- Loading: Skeleton rows matching row height (8 rows).
- Empty: EmptyState inside the wrapper (“No laps recorded for this session”).
- Error: inline Alert above the table with Retry.

## Sizes and spacing

- Cell padding `space-3` (compact `space-2`); header 36px; first column min 56px; numeric columns sized to their widest value.

## Responsive

- At 375px the results table keeps Pos, Driver (code only), Time/Gap and Status; other columns move into an expandable row detail or scroll horizontally with a sticky first column.
- The page itself never scrolls horizontally.

## Accessibility

- Real `<table>` with `<caption>` (visually hidden if needed), `<th scope="col">`.
- Sort buttons inside `<th>`; `aria-sort` on the active column.
- Status abbreviations (DNF) carry a tooltip/`<abbr>` with the full term.
- Keyboard and focus order: Tab reaches sort buttons in header order, then interactive cells row by row. Rows are not focusable unless selectable; selectable rows use a checkbox or link in the first cell.
