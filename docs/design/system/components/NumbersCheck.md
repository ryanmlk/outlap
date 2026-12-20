# NumbersCheck

Shows whether every figure in an answer matched the tool results, and flags the ones that did not.

## Anatomy

- Passed: “Numbers checked” pill (`success`, check-circle) in the answer header; tooltip: “Every figure matched the data used, allowing for rounding.”
- Failed: “2 figures unverified” pill (`warning`, alert-triangle) and each unmatched figure in the text gets a wavy `warning` underline plus a superscript “?”; hovering/focusing it explains “Not found in the data used”.
- Per-figure “Report” action in the tooltip (sends feedback).

## Accessibility

- Flagged figures are focusable `<mark>`-like spans with `aria-describedby` to the explanation; the pill states the count in text.
