# ChatInput

The analyst question box with a 500-character limit and a send state.

## Anatomy

- Auto-growing textarea (1–6 lines), `body-lg`, placeholder “Ask about a session, e.g. why did a driver lose places in the second stint?”.
- Footer: QuotaIndicator (questions left today), character counter (`123 / 500`), Send button (primary, icon + “Ask”).

## States

- Empty: Send disabled.
- Typing: counter `ink-subtle`; from 450 it turns `warning`; over 500 it turns `danger`, reads “12 over the limit” and Send is disabled.
- Sending/streaming: textarea read-only, Send becomes “Stop”.
- Limit reached / offline: replaced by LimitNotice or OfflineBanner content; the box is disabled with the reason.

## Accessibility

- Enter sends, Shift+Enter adds a line; the counter is linked with `aria-describedby` and announced at 450 and 500.
- `maxlength` is not used (users can paste and trim); the error explains instead.
