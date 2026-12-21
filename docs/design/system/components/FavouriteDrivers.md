# FavouriteDrivers

Pick favourite drivers; they are highlighted in charts and tables by default and shown on the home page.

## Anatomy

- Grid of toggle cards: DriverChip (with team) + star toggle; selected = `accent-soft` with filled `accent` star and “Favourite” text for screen readers.
- Limit of 4 (keeps the position chart readable); counter “3 of 4”.

## Variants

- Grid (account settings) and Inline (onboarding prompt, first 6 drivers + “Show all”).

## States

- Unselected, selected, disabled when the limit is reached (with a hint).

## Sizes and spacing

- Cards min 160px wide, `control-lg` tall, grid gap `space-2`.

## Responsive

- 2 columns on phone, 3 from `bp-md`, 5 from `bp-xl`.

## Accessibility

- Each card is an `aria-pressed` button named “Favourite ALV”.
- Keyboard and focus order: Each card is one tab stop in grid order; Space/Enter toggles. When the limit is reached, unselected cards stay focusable with `aria-disabled` and announce the hint.
