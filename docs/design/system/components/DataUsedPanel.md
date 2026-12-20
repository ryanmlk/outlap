# DataUsedPanel

Collapsible list of every lookup behind an answer, with its inputs and a small table of the rows returned.

## Anatomy

- Summary row: database icon, “Data used · 5 lookups”, chevron; collapsed by default.
- Per call: step number, tool name (`code`), inputs as `key=value` chips, row count; a compact DataTable (max 10 rows, “Show all 53 rows” link).
- Figures cited in the answer are highlighted in the table (`timing-overall-bg`-style tint is not used; a 2px `accent` underline marks cited cells).

## States

- Collapsed, expanded, a call that errored (“No rows: telemetry not available yet”).

## Accessibility

- Native `<details>/<summary>`; each call is a region with a heading; tables have captions naming the tool.
