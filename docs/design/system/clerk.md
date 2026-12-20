# Clerk appearance mapping

Sign-in and sign-up are Clerk components. They are themed through Clerk's `appearance` prop so they match Out Lap in both themes. Clerk reads hex values most reliably, so the mapping below resolves each variable to the token's value per theme; where the installed Clerk version accepts CSS variables, `var(--token)` can replace the hex and a single object serves both themes.

> Clerk renamed several variables in 2025 (e.g. `colorText` → `colorForeground`). Both names are listed; use the ones your installed `@clerk/nextjs` version documents.

## Variables

| Clerk variable (current / older name) | Out Lap token | Dark | Light |
|---|---|---|---|
| `colorPrimary` | `accent` | #fb923c | #c2410c |
| `colorPrimaryForeground` / `colorTextOnPrimaryBackground` | `accent-ink` | #1a0d05 | #ffffff |
| `colorBackground` | `surface-1` | #14171c | #ffffff |
| `colorForeground` / `colorText` | `ink` | #eef1f5 | #12151a |
| `colorMutedForeground` / `colorTextSecondary` | `ink-muted` | #a9b1bc | #4a525d |
| `colorMuted` | `surface-2` | #1b1f25 | #f0f2f5 |
| `colorInput` / `colorInputBackground` | `surface-2` | #1b1f25 | #f0f2f5 |
| `colorInputForeground` / `colorInputText` | `ink` | #eef1f5 | #12151a |
| `colorBorder` | `line-strong` | #68717e | #7f8792 |
| `colorRing` | `focus` | #fdba74 | #c2410c |
| `colorNeutral` | `ink` | #eef1f5 | #12151a |
| `colorDanger` | `danger` | #ff8a8a | #b91c1c |
| `colorSuccess` | `success` | #5fd08b | #15803d |
| `colorWarning` | `warning` | #f5c451 | #8a5a00 |
| `colorShimmer` | `surface-3` | #252a32 | #e3e7ec |
| `colorModalBackdrop` | black at `opacity-scrim` | rgba(0,0,0,0.6) | rgba(0,0,0,0.6) |
| `fontFamily`, `fontFamilyButtons` | `--font-sans` | Inter, system-ui, sans-serif | same |
| `fontSize` | `body` size | 14px (0.875rem) | same |
| `borderRadius` | `radius-md` | 6px (Clerk derives card radius from it; override `card` to `radius-lg`) | same |
| `spacingUnit` / `spacing` | `space-1` | 4px (0.25rem) | same |

## Elements

Use `appearance.elements` only where variables can't reach:

| Element | Classes / style | Why |
|---|---|---|
| `card` | `border: 1px solid var(--line); border-radius: var(--radius-lg); box-shadow: none` | Cards are bordered, not shadowed |
| `formButtonPrimary` | `font-weight: 600; min-height: var(--control-md)`; 44px under `pointer: coarse` | Matches Button primary and target sizes |
| `formFieldInput` | `min-height: var(--control-md); border-color: var(--line-strong)` | Matches TextInput |
| `socialButtonsBlockButton` | Button secondary styles | GitHub / Google buttons look like secondary buttons |
| `footer` | `background: var(--surface-2)` | Keeps “Secured by Clerk” on a distinct step |
| `formFieldInput:focus-visible`, buttons | `outline: 2px solid var(--focus); outline-offset: 2px` | Same focus ring as the app |

## Example (Next.js)

```ts
// app/clerk-appearance.ts — values generated from tokens.json
const shared = {
  fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  fontSize: '0.875rem',
  borderRadius: '6px',
  spacingUnit: '4px',
};
export const clerkDark = { variables: { ...shared,
  colorPrimary: '#fb923c', colorPrimaryForeground: '#1a0d05', colorTextOnPrimaryBackground: '#1a0d05',
  colorBackground: '#14171c', colorForeground: '#eef1f5', colorText: '#eef1f5',
  colorMutedForeground: '#a9b1bc', colorTextSecondary: '#a9b1bc', colorMuted: '#1b1f25',
  colorInput: '#1b1f25', colorInputBackground: '#1b1f25', colorInputForeground: '#eef1f5', colorInputText: '#eef1f5',
  colorBorder: '#68717e', colorRing: '#fdba74', colorNeutral: '#eef1f5',
  colorDanger: '#ff8a8a', colorSuccess: '#5fd08b', colorWarning: '#f5c451', colorShimmer: '#252a32' } };
export const clerkLight = { variables: { ...shared,
  colorPrimary: '#c2410c', colorPrimaryForeground: '#ffffff', colorTextOnPrimaryBackground: '#ffffff',
  colorBackground: '#ffffff', colorForeground: '#12151a', colorText: '#12151a',
  colorMutedForeground: '#4a525d', colorTextSecondary: '#4a525d', colorMuted: '#f0f2f5',
  colorInput: '#f0f2f5', colorInputBackground: '#f0f2f5', colorInputForeground: '#12151a', colorInputText: '#12151a',
  colorBorder: '#7f8792', colorRing: '#c2410c', colorNeutral: '#12151a',
  colorDanger: '#b91c1c', colorSuccess: '#15803d', colorWarning: '#8a5a00', colorShimmer: '#e3e7ec' } };
// <ClerkProvider appearance={theme === 'dark' ? clerkDark : clerkLight}>
```

The “Use demo account” button on the sign-in page is an Out Lap Button (secondary) placed above Clerk's `<SignIn />`, not a Clerk element.
