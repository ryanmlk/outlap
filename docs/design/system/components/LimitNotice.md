# LimitNotice

Tells users they hit a rate or quota limit and exactly when they can try again.

## Anatomy

- Warning Alert with clock icon, a countdown that updates each minute, optional link to saved example conversations.

## Variants

- Fetch limit: “Fetch limit reached. Try again in 4 min.” (warning).
- Daily analyst limit: “Daily analyst limit reached. You can ask 10 more questions after midnight (local time).” with the reset time.
- Demo account: adds “The demo account has a lower limit.”

## States

- Counting down (minute updates), expired (turns into an info Alert “You can fetch again” with the action re-enabled).

## Sizes and spacing

- Alert sizing.

## Responsive

- As Alert.

## Accessibility

- Never only a disabled button: the reason is visible text next to the control.
- Keyboard and focus order: The link to examples is the only focusable part.
