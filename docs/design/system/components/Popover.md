# Popover

A non-modal floating panel anchored to a trigger, for small settings and details.

## Anatomy

- Panel: `surface-overlay`, hairline, `radius-lg`, `shadow-2`, padding `space-3`, min width 220px.

## Variants

- Menu (list of actions), Content (small form or info).

## States

- Opens on click (never hover-only); closes on Esc, outside click or selecting an action.

## Sizes and spacing

- Min width 220px, padding `space-3`, offset 4px from the trigger, `z-dropdown`.

## Responsive

- Below `bp-md` a popover with more than three controls becomes a Sheet.

## Accessibility

- Trigger has `aria-expanded` and `aria-controls`; focus moves into the panel; Esc returns focus to the trigger.
- Keyboard and focus order: Menu variant: ↑/↓ move between items, Enter activates. Content variant: Tab moves through its controls, then returns to the page after the trigger.
