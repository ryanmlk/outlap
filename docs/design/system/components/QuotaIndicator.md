# QuotaIndicator

Questions left today for the analyst.

## Anatomy

- Text “7 of 10 left today” (tabular) + a 6px bar of the remaining share; reset time in a tooltip.

## Variants

- Inline (ChatInput footer), Account (page row with reset time spelled out).

## States

- Normal (`ink-muted` bar); low ≤ 2 left (`warning` bar + text “2 left”); none (LimitNotice replaces the input).

## Sizes and spacing

- Text `caption`; bar 6px × 48px, `space-2` from the text.

## Responsive

- Bar hides below `bp-sm`; the text stays.

## Accessibility

- Bar is decorative; the text carries the number.
- Keyboard and focus order: Not focusable; the reset time is in an `ol-sr` span instead of the tooltip for keyboard users.
