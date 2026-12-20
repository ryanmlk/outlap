# FavouriteDrivers

Pick favourite drivers; they are highlighted in charts and tables by default and shown on the home page.

## Anatomy

- Grid of toggle cards: DriverChip (with team) + star toggle; selected = `accent-soft` with filled `accent` star and “Favourite” text for screen readers.
- Limit of 4 (keeps the position chart readable); counter “3 of 4”.

## States

- Unselected, selected, disabled when the limit is reached (with a hint).

## Accessibility

- Each card is an `aria-pressed` button named “Favourite ALV”.
