# SavedComparisonCard

A saved comparison in the account list: name, session, drivers and share status.

## Anatomy

- Title (`heading-3`), session line, two DriverChips with “vs”, laps; share status pill (“Shared” with link icon / “Private”); actions: Open (primary link), Copy link, Delete (ghost, opens DestructiveConfirm).

## Variants

- Owner card (all actions) and Shared view (read-only, no Delete).

## States

- Hover lifts border to `line-strong`; deleted link shows “Link disabled” pill and greyed share action.

## Sizes and spacing

- Padding `space-4`, `radius-lg`, rows `space-2` apart; grid gap `space-4`.

## Responsive

- Grid 1 / 2 / 3 columns at phone / `bp-md` / `bp-xl`.

## Accessibility

- Title is the link; secondary actions are separate buttons with names including the comparison name.
- Keyboard and focus order: Focus order: title link → Copy link → Delete.
