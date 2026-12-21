# KillSwitch

Admin toggles for site-wide switches (images off, analyst off, fetching paused), always confirmed.

## Anatomy

- Row card: name (`body-strong`), effect description, last changed by/when (`caption`), Toggle on the right.
- When on: `warning-bg` card with “Active” pill so the state is obvious at a glance.

## Variants

- Images off, Analyst off, Fetches off, Sign-ups off — same row, different effect text.

## States

- Off, on, pending (toggle disabled with spinner while saving), error (Alert).
- Flipping opens a confirmation Dialog naming the effect (“Every photo and logo is replaced by placeholders for all users.”).

## Sizes and spacing

- Row padding `space-4`, `radius-lg`, rows `space-2` apart.

## Responsive

- Toggle stays right-aligned; description wraps under the name below `bp-sm`.

## Accessibility

- Toggle is `role="switch"`; the confirmation dialog receives focus; every change is written to the audit log.
- Keyboard and focus order: Focus order: each row’s Toggle in page order; Space opens the confirmation; Cancel returns focus to the Toggle.
