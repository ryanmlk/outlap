# Breadcrumbs

Season › Event › Session path showing where a page sits.

## Anatomy

- Ordered list of links separated by “›” (CSS, not text).
- Last item is the current page: `ink`, weight 600, not a link.

## States

- Hover: underline. Focus: standard focus ring on the link.

## Responsive

- Below `bp-sm` only the parent item shows, prefixed “‹” (“‹ Italian Grand Prix”).

## Accessibility

- `<nav aria-label="Breadcrumb">` wrapping an `<ol>`; current item has `aria-current="page"`.
