# QuotaIndicator

Questions left today for the analyst.

## Anatomy

- Text “7 of 10 left today” (tabular) + a 6px bar of the remaining share; reset time in a tooltip.

## States

- Normal (`ink-muted` bar); low ≤ 2 left (`warning` bar + text “2 left”); none (LimitNotice replaces the input).

## Accessibility

- Bar is decorative; the text carries the number.
