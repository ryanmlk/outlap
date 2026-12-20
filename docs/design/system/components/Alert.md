# Alert

Inline message about the content it sits next to: info, success, warning, error.

## Anatomy

- Icon (tone colour), title (`body-strong`, `ink`), body (`ink`), optional actions; tinted `*-bg` and `*-border`.

## Variants

- Info (`info`), Success (`success`), Warning (`warning`), Error (`danger`). Each has its own icon: info, check-circle, alert-triangle, alert-circle.

## Accessibility

- Errors use `role="alert"`; others `role="status"` or static.
- Tone is carried by icon and title wording, not colour alone.
