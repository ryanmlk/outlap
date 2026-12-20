# Popover

A non-modal floating panel anchored to a trigger, for small settings and details.

## Anatomy

- Panel: `surface-overlay`, hairline, `radius-lg`, `shadow-2`, padding `space-3`, min width 220px.

## States

- Opens on click (never hover-only); closes on Esc, outside click or selecting an action.

## Responsive

- Below `bp-md` a popover with more than three controls becomes a Sheet.

## Accessibility

- Trigger has `aria-expanded` and `aria-controls`; focus moves into the panel; Esc returns focus to the trigger.
