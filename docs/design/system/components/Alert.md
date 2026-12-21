# Alert

Inline message about the content it sits next to: info, success, warning, error.

## Anatomy

- Icon (tone colour), title (`body-strong`, `ink`), body (`ink`), optional actions; tinted `*-bg` and `*-border`.

## Variants

- Info (`info`), Success (`success`), Warning (`warning`), Error (`danger`). Each has its own icon: info, check-circle, alert-triangle, alert-circle.

## States

- Static (default), dismissible (close button; stays dismissed for the page view), with action (Retry / link), loading inside the action button while it retries.
- Both themes use the same tokens; only token values change.

## Sizes and spacing

- Padding `space-3`, icon 16px with `space-2` gap, `radius-md`; title-to-body gap `space-1`; actions sit right on desktop, below the text on phone.

## Responsive

- Full width of its container; below `bp-sm` actions wrap under the body and become full-width buttons.

## Accessibility

- Errors use `role="alert"`; others `role="status"` or static.
- Tone is carried by icon and title wording, not colour alone.
- Keyboard and focus order: Not focusable itself; its actions follow the content it describes in tab order. An error Alert that appears after submit does not steal focus (the form moves focus to the first invalid field).
