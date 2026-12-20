# KillSwitch

Admin toggles for site-wide switches (images off, analyst off, fetching paused), always confirmed.

## Anatomy

- Row card: name (`body-strong`), effect description, last changed by/when (`caption`), Toggle on the right.
- When on: `warning-bg` card with “Active” pill so the state is obvious at a glance.

## States

- Off, on, pending (toggle disabled with spinner while saving), error (Alert).
- Flipping opens a confirmation Dialog naming the effect (“Every photo and logo is replaced by placeholders for all users.”).

## Accessibility

- Toggle is `role="switch"`; the confirmation dialog receives focus; every change is written to the audit log.
