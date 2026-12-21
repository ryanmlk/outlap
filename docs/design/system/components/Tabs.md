# Tabs

Switch between sibling views that each own the page body, such as the sessions of a weekend.

**Use it for:** Sessions of an event (FP1, FP2, FP3, Qualifying, Sprint, Race); top-level sections of the account page.

**Don't use it for:** Switching a chart’s view — use SegmentedControl.

## Anatomy

- Row of tab buttons on a hairline; the selected tab has `ink` text, weight 600 and a 2px `accent` underline.

## Variants

- Page tabs (sessions, as links) and View tabs (chart views, `role="tab"`).

## States

- Default `ink-muted`; hover `ink`; selected; disabled (`ink-disabled`, e.g. a session with no data yet, with a tooltip saying why); focus ring.

## Sizes and spacing

- Tab height `control-lg` (44px), padding `space-3`, gap 0; underline 2px.

## Responsive

- The row scrolls horizontally inside itself on phone; the selected tab is scrolled into view.

## Accessibility

- `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-selected`, `aria-controls`.
- Arrow keys move between tabs, Home/End jump to first/last; activation is automatic (focus selects).
- When tabs change the URL (sessions), use links with `aria-current="page"` instead of the tab roles.
