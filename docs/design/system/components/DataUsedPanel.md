# DataUsedPanel

Collapsible list of every lookup behind an answer, with its inputs and a small table of the rows returned.

## Anatomy

- Summary row: database icon, “Data used · 5 lookups”, chevron; collapsed by default.
- Per call: step number, tool name (`code`), inputs as `key=value` chips, row count; a compact DataTable (max 10 rows, “Show all 53 rows” link).
- Figures cited in the answer are highlighted in the table (`timing-overall-bg`-style tint is not used; a 2px `accent` underline marks cited cells).

## Variants

- Default (in an answer) and Standalone (shared conversation page, expanded by default).

## States

- Collapsed, expanded, a call that errored (“No rows: telemetry not available yet”).

## Sizes and spacing

- Summary row `control-md`; calls `space-3` apart; input chips `caption`, `space-1` gap; tables compact.

## Responsive

- Tables scroll horizontally inside the panel; input chips wrap.

## Accessibility

- Native `<details>/<summary>`; each call is a region with a heading; tables have captions naming the tool.
- Keyboard and focus order: Summary toggles with Enter/Space; inside, each “Show all rows” link follows its table.
