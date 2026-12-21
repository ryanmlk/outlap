# NumbersCheck

Shows whether every figure in an answer matched the tool results, and flags the ones that did not.

## Anatomy

- Passed: “Numbers checked” pill (`success`, check-circle) in the answer header; tooltip: “Every figure matched the data used, allowing for rounding.”
- Failed: “2 figures unverified” pill (`warning`, alert-triangle) and each unmatched figure in the text gets a wavy `warning` underline plus a superscript “?”; hovering/focusing it explains “Not found in the data used”.
- Per-figure “Report” action in the tooltip (sends feedback).

## Variants

- Passed, Unverified (with count), Not checked (answer stopped early: neutral pill “Not checked”).

## States

- Checking (pill shows spinner “Checking numbers…” while the answer finishes), passed, unverified, reported (a flagged figure’s Report action becomes “Reported”).

## Sizes and spacing

- Pill 20px; flagged figure underline 1px wavy with `space-hair` offset; superscript “?” `caption`.

## Responsive

- Same at all widths; tooltips become tap-to-open on touch.

## Accessibility

- Flagged figures are focusable `<mark>`-like spans with `aria-describedby` to the explanation; the pill states the count in text.
- Keyboard and focus order: Flagged figures are in tab order in the text order; Enter opens the explanation with the Report action.
