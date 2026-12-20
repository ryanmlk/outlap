# PermissionControl

Grant or revoke a permission (e.g. API docs access for the demo account).

## Anatomy

- Row: user identity, permission name (`code`), status pill (Granted / Not granted), action button (“Grant” secondary / “Revoke” ghost-danger text).
- Revoke asks for confirmation; both actions are audited.

## States

- Granted, not granted, pending, error.

## Accessibility

- Button names include the user and permission (“Revoke api_docs for demo”).
