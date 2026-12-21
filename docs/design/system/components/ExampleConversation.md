# ExampleConversation

Cards for saved example conversations, shown when the analyst is offline (and as starters on an empty thread).

## Anatomy

- Card button: question in quotes (`body-strong`), session line (`ink-muted`), “Captured from a real run · date” note, “AI-generated” label.

## Variants

- Card (grid on the analyst page when offline) and Row (compact list under a session).

## States

- Hover/focus; opens the full read-only conversation with its DataUsedPanel.

## Sizes and spacing

- Card padding `space-4`, `radius-lg`, `space-2` between lines; grid gap `space-4`.

## Responsive

- 1 column on phone, 2 from `bp-md`, 3 from `bp-xl`.

## Accessibility

- Whole card is one button/link with the question as its name.
- Keyboard and focus order: One tab stop per card; Enter opens it.
