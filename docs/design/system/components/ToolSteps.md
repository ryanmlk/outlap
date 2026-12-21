# ToolSteps

Live list of what the analyst is doing while it works (“Looking up stints…”).

## Anatomy

- One line per tool call: status icon (spinner / check / alert), plain-language step, tool name in `code` (`get_stints`), duration when done.
- Max 8 steps (the tool-call cap); a ninth reads “Step limit reached”.

## Variants

- Live (expanded while working), Collapsed summary (after finishing).

## States

- Pending (`ink-muted`), active (`ink`, weight 600, spinner), done (`success` check), error (`danger`), cached (“from cache” note).
- After the answer finishes the list collapses into “6 steps · 2.3 s”, expandable.

## Sizes and spacing

- Line height 24px, icon 16px, `space-2` gaps, `space-3` below the list.

## Responsive

- Tool names wrap under the step text below `bp-sm`.

## Accessibility

- `<ol>`; new steps are announced politely; icons have text equivalents.
- Keyboard and focus order: The collapsed summary is a button with `aria-expanded`; steps themselves are not focusable.
