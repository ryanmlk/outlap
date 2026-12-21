# EmptyState

What a region shows when there is nothing to show yet, and what to do next.

## Anatomy

- Icon (32px, `ink-subtle`), title (`heading-3`), one sentence (`ink-muted`), one action.

## Variants

- No saved comparisons (“Compare two drivers and save it to find it here.”), Upcoming session (“This session hasn’t run yet. Results appear about an hour after it ends.”), No search results, No favourites.

## States

- Static; its single action has the normal Button states. A loading region never shows the EmptyState until data has resolved as empty.

## Sizes and spacing

- Padding `space-8` vertical, `space-2` between parts, max width 360px centred.

## Responsive

- Same layout at all widths; the action goes full-width below `bp-sm`.

## Accessibility

- Title is a heading at the right level for its region.
- Keyboard and focus order: Only the action is focusable.
