# AuditLogTable

Admin audit log: who did what, from where and when, with filters.

## Anatomy

- FilterBar: action (Select), user (search), IP (text), time range (from–to), Clear.
- Compact DataTable: Time (local, with UTC in tooltip), Action (`code`), User, IP (`code`), Result pill (OK / Denied / Error), detail expander.
- Pagination: “Newer / Older” with counts; 50 rows a page.

## Variants

- Full page (Admin › Audit log) and embedded (last 10 entries on a user’s admin page, no filters, “View all” link).

## States

- Denied and error rows show their pill; rows never use colour alone.

## Sizes and spacing

- Compact rows (`row-compact`, 32px); FilterBar above with `space-3` gap; pagination row `space-3` above the table bottom.

## Responsive

- Horizontal scroll with Time sticky; filters move into a Sheet below `bp-md`.

## Accessibility

- Times in `<time datetime>`; filters labelled; result count announced.
- Keyboard and focus order: Focus order: filters → Clear → table (sort buttons, then each row’s detail expander) → pagination. Expanders are buttons with `aria-expanded`.
