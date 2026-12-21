# AppShell

The frame of every page: sticky top navigation, a centred main column and a footer that always carries the unofficial-project disclaimer.

## Anatomy

- Top nav (`.ol-nav`, 56px, `surface-1`, hairline bottom): logo + wordmark, primary links (Sessions, Compare, Compounds, Analyst), spacer, theme toggle, account button.
- Main (`.ol-main`): max width `content-max` (1440px); padding `space-4` on phone, `space-6` from `bp-lg`.
- Footer (`.ol-footer`): disclaimer **“Unofficial fan project. Not associated with Formula 1 companies.”** plus links to Image credits, Privacy and the GitHub repo.

## Variants

- Signed out: account button reads “Sign in”.
- Signed in: avatar button opens the account menu.
- Admin: an extra “Admin” link appears after Analyst for admins only.

## States

- Active link: `ink` text + 2px `accent` underline (`aria-current="page"`).
- Hover: `ink-muted` → `ink`.
- Offline analyst: the OfflineBanner sits directly under the nav, never inside it.

## Sizes and spacing

- Nav height `nav-height` (56px), horizontal padding `space-4` (`space-6` from `bp-lg`), link gap `space-1` with `space-3` link padding; footer padding `space-6` vertical, `caption` text.

## Responsive

- Below `bp-md` the links collapse into a menu button that opens a Sheet from the left; logo, theme toggle and account stay visible.
- The footer wraps to stacked lines; the disclaimer is always the first line.

## Accessibility

- First focusable element is a “Skip to content” link targeting `<main id="content">`.
- Nav is a `<nav aria-label="Primary">` with a `<ul>` of links; the current page uses `aria-current="page"`.
- The footer disclaimer is plain text (not an image) so it is read and translated.
- Theme toggle is a button with `aria-pressed` and an accessible name “Dark theme”.
- Keyboard and focus order: Focus order: skip link → logo (home) → primary links → theme toggle → account button → main → footer links. The phone menu Sheet traps focus and returns it to the menu button.

## The consumer provides

The routes, the signed-in user and whether the user is an admin.
