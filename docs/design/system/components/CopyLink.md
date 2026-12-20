# CopyLink

A read-only share URL with a copy button that confirms in place.

## Anatomy

- Read-only input (`code` font, `ink-muted`) joined to a secondary button “Copy link”.

## States

- Default; copied: button shows check + “Copied” for 2 s and a polite live-region message; error: “Couldn’t copy — select the link and copy it” with the text selected.

## Accessibility

- The input selects all on focus; the button label changes are announced.
