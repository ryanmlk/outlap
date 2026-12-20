# DestructiveConfirm

Confirmation for irreversible actions (“Delete my account”, “Delete share link”), with identity re-check where required.

## Anatomy

- Dialog with danger icon and a title naming the action and object (“Delete your account?”).
- A list of exactly what will be removed.
- Re-confirm step: type the confirmation phrase (“delete my account”) and then re-verify identity through Clerk (password or provider) before the button enables.
- Buttons: “Cancel” (secondary, initial focus) and the danger button repeating the verb (“Delete account”).

## States

- Button disabled until the phrase matches; loading while the job runs; success leads to a signed-out page confirming deletion; error keeps the dialog open with an Alert.

## Accessibility

- Initial focus on Cancel; Esc cancels; the phrase field has a label and live validation text.
- Kill-switch toggles in Admin use the same pattern without the typed phrase.
