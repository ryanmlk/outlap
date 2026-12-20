# AuditLogTable

Admin audit log: who did what, from where and when, with filters.

## Anatomy

- FilterBar: action (Select), user (search), IP (text), time range (from–to), Clear.
- Compact DataTable: Time (local, with UTC in tooltip), Action (`code`), User, IP (`code`), Result pill (OK / Denied / Error), detail expander.
- Pagination: “Newer / Older” with counts; 50 rows a page.

## States

- Denied and error rows show their pill; rows never use colour alone.

## Responsive

- Horizontal scroll with Time sticky; filters move into a Sheet below `bp-md`.

## Accessibility

- Times in `<time datetime>`; filters labelled; result count announced.
