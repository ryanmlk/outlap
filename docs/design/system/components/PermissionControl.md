# PermissionControl

Grant or revoke a permission (e.g. API docs access for the demo account).

## Anatomy

- Row: user identity, permission name (`code`), status pill (Granted / Not granted), action button (“Grant” secondary / “Revoke” ghost-danger text).
- Revoke asks for confirmation; both actions are audited.

## Variants

- Row (user page) and Table (Admin › Permissions, one row per user and permission).

## States

- Granted, not granted, pending, error.

## Sizes and spacing

- Row `control-lg`, padding `space-3`, pill and button `space-2` apart.

## Responsive

- Status and action move under the identity below `bp-sm`.

## Accessibility

- Button names include the user and permission (“Revoke api_docs for demo”).
- Keyboard and focus order: Grant/Revoke button per row in table order; confirmation dialog returns focus to the button.
