# Breadcrumbs

Season › Event › Session path showing where a page sits.

## Anatomy

- Ordered list of links separated by “›” (CSS, not text).
- Last item is the current page: `ink`, weight 600, not a link.

## Variants

- Full trail (Season › Event › Session) and collapsed (parent only, on phone).

## States

- Hover: underline. Focus: standard focus ring on the link.

## Sizes and spacing

- `body-sm`; separator `space-2` each side; sits `space-2` above the page title.

## Responsive

- Below `bp-sm` only the parent item shows, prefixed “‹” (“‹ Italian Grand Prix”).

## Accessibility

- `<nav aria-label="Breadcrumb">` wrapping an `<ol>`; current item has `aria-current="page"`.
- Keyboard and focus order: Each crumb is a link in reading order; the current page is not focusable.
