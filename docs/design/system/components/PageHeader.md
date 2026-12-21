# PageHeader

Title, context line and page actions at the top of every content page.

## Anatomy

- Breadcrumbs (optional, above).
- Title (`heading-1`).
- Context line (`body`, `ink-muted`): event, session, date in the user’s local time, track time in brackets where useful.
- Actions (right): at most one primary button (e.g. “Save comparison”), others secondary or ghost.

## Variants

- Session: title is the session (“Race”), context is event · circuit · date.
- Comparison: title “ALV vs BRN”, context the session.
- Plain: title only (Account, Admin).

## States

- Loading: title and context render as skeleton bars of the same height so nothing jumps.

## Sizes and spacing

- Breadcrumb `space-2` above title; title-to-context `space-1`; header `space-6` above content.

## Responsive

- Actions wrap under the title below `bp-md`; a single primary action becomes full-width on phone.

## Accessibility

- Exactly one `<h1>` per page: the title.
- Dates use `<time datetime>`.
- Keyboard and focus order: Focus order: breadcrumbs → actions. The `<h1>` is not focusable but is the target of in-page “Back to top”.
