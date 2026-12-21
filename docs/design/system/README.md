# Out Lap design system

Out Lap is an unofficial, non-commercial web app for Formula 1 fans: explore any 2023–2026 session, compare two drivers trace by trace, compare tyre compounds, save and share comparisons, and ask an AI race analyst that answers only from real data. This system is the foundation for every screen. Screens and the navigation map are built from it next.

**Unofficial fan project. Not associated with Formula 1 companies.** Nothing here uses F1 or FIA marks or the official F1 fonts.

## The direction in one line

*Approved by the project owner on 21 December 2026 (issue #2).*

**The pit wall at night.** A calm graphite instrument panel where the data is the colour. The chrome stays neutral so team colours, tyre compounds, timing colours and flags — which fans already read fluently — keep their meaning. One warm accent, *tyre-warmer orange*, marks what you can act on. (An out lap is the lap a driver spends bringing tyres up to temperature: the accent is that warmth.)

## Principles

1. **Data owns the colour.** UI chrome is neutral. The `accent` token is for actions, links, focus and the active nav item only. It never encodes data, so it can never be mistaken for a team or a compound.
2. **Fans' conventions are sacred.** Red/yellow/white/green/blue tyres, purple/green/yellow timing and flag colours mean what they mean in the sport, and nothing else in Out Lap uses those meanings. See *Content and sport conventions*.
3. **Never colour alone.** Every coloured meaning has a second cue: a letter in the tyre ring, ◆/● next to timing colours, ▲/▼ with position changes, a sign on every delta, dashed lines for the second teammate and for Driver B, hatching for VSC, words on every band.
4. **Dense but calm.** Tabular figures everywhere numbers appear, right-aligned number columns, 32–40px rows, hairline rules instead of boxes, recessive gridlines. Density comes from alignment, not small text: 12px is the floor.
5. **Honest AI.** Analyst output is always labelled “AI-generated”, shows the data it used, and marks any figure that did not match that data.
6. **Images are optional.** Every photo and logo has a same-size placeholder (initials on the team colour). Switching images off never moves layout.
7. **Both themes are first-class.** Dark is the default (the pit-wall timing-screen feel); light is fully specified and checked, not inverted. Every colour token has a value for each theme.

## Files in this folder

| Path | What |
|---|---|
| `tokens/tokens.json` | All tokens, W3C Design Tokens format; colours carry both themes under `$extensions["outlap.themes"]` |
| `tokens/tokens.css` | The same tokens as CSS custom properties for `[data-theme="dark"]` (default) and `[data-theme="light"]`, with an OS-preference fallback and reduced-motion overrides |
| `components/*.md` | Component specs: anatomy, variants, states, sizes, responsive behaviour, accessibility |
| `components.css`, `outlap-helpers.js` | Reference styles (`ol-` classes) and helpers (icons, formatting, team-colour rule) used by the live previews |
| `charts.md` | Chart guidelines |
| `content.md` | Formatting rules and sport conventions |
| `accessibility.md` | Contrast for every pair in both themes, focus, keyboard, reduced motion |
| `clerk.md` | Clerk appearance mapping |
| `assets/` | Logo and icon SVGs |

The live, browsable version of this system (with previews in both themes) is the Out Lap design system artifact.

## Using this system

- **Tokens** live in `tokens/tokens.json` (W3C Design Tokens; both themes per colour) and `tokens/tokens.css` (CSS custom properties, `[data-theme="dark"|"light"]`, OS preference fallback). Name a token by its role (`surface-1`, `ink-muted`, `tyre-soft`), never by its value.
- **Components** are specified in `components/<Name>.md` (live previews are in the artifact). Styles live in `components.css` (class prefix `ol-`). `outlap-helpers.js` (`window.OutLap`) holds reference helpers: icons, the formatting rules (`OutLap.fmt`), the team-colour rule (`OutLap.team`) and a small SVG chart builder used by the previews. The production front end (Next.js) re-implements these as React components; the CSS and helper logic port directly.
- **Further sections:** *Content and sport conventions*, *Chart guidelines*, *Accessibility* (every contrast pair, both themes), *Clerk appearance mapping*.

## Colour

Neutrals are cool graphite. Each theme has four surface steps; text has three emphasis steps, each passing 4.5:1 on every surface it is used on (see *Accessibility*).

| Role | Tokens | Use |
|---|---|---|
| Ground | `bg`, `surface-1` … `surface-3`, `surface-overlay` | Page → cards/tables/charts → hover/inputs → selected → floating panels |
| Text | `ink`, `ink-muted`, `ink-subtle`, `ink-disabled` | Primary → secondary/headers → axis labels/placeholders → disabled only |
| Lines | `line` (decorative), `line-strong` (control edges, 3:1) | Hairline rules vs input and checkbox borders |
| Accent | `accent`, `accent-hover`, `accent-ink`, `accent-soft`, `accent-soft-ink`, `focus` | Primary buttons, links, active nav, favourite rows, focus ring |
| Feedback | `info`, `success`, `warning`, `danger` (+ `-bg`, `-border`), `danger-fill` | Alerts, toasts, status pills, validation |
| Sport | `tyre-*`, `timing-*`, `flag-*`, `overlay-*` | Only for their sport meaning |
| Deltas | `position-gain` (green), `delta-gain` (= `position-gain`), `delta-loss` (rose), `delta-neutral` | Places gained (green ▲) / lost (rose ▼); faster (green −) / slower (rose +) time deltas |
| Charts | `chart-*`, `cat-1` … `cat-8` | Chart chrome; categorical slots for series that are not teams or compounds |

**Places gained are green ▲**, matching how fans read position changes. Faster time deltas use the same green, slower ones rose. It is close to the `timing-personal` green, so the two are told apart by their marks: gains always carry a sign or arrow (−0.087, ▲2), personal bests carry ●. Green and rose can be confused by red-green colour-blind users, so the arrow, sign and number are always shown.

**Team colours** come from the data each season and are not tokens. The team-colour rule (in *Chart guidelines*) adjusts any team colour to 3:1 against the chart surface in each theme and picks a legible ink for placeholders.

## Typography

**Inter** (Google Fonts, variable 400–700) for everything, with `font-variant-numeric: tabular-nums` on all data so digits line up. **JetBrains Mono** for code: API docs, tool calls, IPs. Both are open-licence faces with no connection to F1's own type.

| Group | Styles |
|---|---|
| Display & headings | `display` 32/36 700 · `heading-1` 24/30 650 · `heading-2` 20/26 650 · `heading-3` 16/22 600 |
| Text | `body-lg` 16/24 (analyst answers) · `body` 14/20 (default) · `body-strong` · `body-sm` 13/18 · `caption` 12/16 · `overline` 11/16 uppercase +0.08em |
| Data | `data` 14/20 500 · `data-sm` 12/16 · `data-lg` 28/32 650 (stat tiles) · `driver-code` 13 700 +0.04em |
| Code | `code` 13/20 mono |

Rules: 12px is the minimum for any text (11px only for uppercase `overline` labels and chart ticks, which are bold or tabular). Sentence case for UI text; uppercase only for `overline` labels, driver codes and status pills. Prose is capped at `measure` (68ch).

## Space, size and shape

- **4px grid** (`space-1` = 4px … `space-16` = 64px; `space-hair` = 2px for gaps between chart fills).
- **Controls** 36px (`control-md`) on desktop, 44px (`control-lg`) on touch (`pointer: coarse`) and under `bp-md`; compact 28px only inside desktop table toolbars. All targets are at least 24×24px (WCAG 2.2 AA).
- **Rows** 40px default, 32px compact.
- **Radii are small and precise** — timing screens are square: `radius-xs` 2px for data ends, `radius-sm` 4px for badges, `radius-md` 6px for controls, `radius-lg` 10px for cards and dialogs, `radius-pill` only for status pills, toggles and avatars.
- **Elevation**: borders do the work; shadows only on floating layers (`shadow-2` popovers/tooltips, `shadow-3` dialogs/sheets). In dark mode, surfaces get lighter as they rise. **Never** a shadow or blur on chart marks.

## Layout and breakpoints

Mobile-first, minimum 375px wide, no horizontal page scroll. Breakpoints: `bp-sm` 480, `bp-md` 768, `bp-lg` 1024, `bp-xl` 1280, `bp-2xl` 1536. Content stops at `content-max` (1440px). Wide tables and charts scroll **inside their own container** with the first column or the legend kept in view. Below `bp-md`: nav collapses to a menu Sheet, dialogs holding forms become bottom Sheets, filter bars become a “Filters” button.

Z-order: `z-sticky` 100 (table headers) < `z-nav` 200 < `z-dropdown` 300 < `z-overlay` 400 / `z-modal` 410 < `z-toast` 500 < `z-tooltip` 600.

## Iconography

24px grid, 1.75px stroke, round caps and joins, drawn with `currentColor` so they take the text colour. Sizes: 16px inside controls (`icon-sm`), 20px standalone (`icon-md`). The set is in `assets/Icons` and in `OutLap.icon(name)`. Icons never carry meaning alone: they sit next to a word, or an icon-only button has an `aria-label` and a tooltip. No emoji in the UI.

## Logo

The mark is an open lap loop with the car at its start — a lap that hasn't closed yet. Single ink (`currentColor`): `accent` in the nav, `ink` elsewhere. Wordmark “Out Lap” is set in Inter 700, -0.01em. Files: `assets/Logos`. The logo never sits beside F1 or FIA marks and never borrows the sport's logo shapes.

## Imagery and placeholders

Driver headshots, team logos, team colours and liveries may be used; they are hot-linked and can be switched off site-wide.

- Every image slot has a fixed size before load, so nothing jumps.
- **Placeholder**: initials on the raw team colour, ink chosen by contrast (`OutLap.team.placeholder`). Drivers use first-name + surname initials; teams use the first two letters.
- Image credits are linked from the footer on every page.

## Motion

Short and functional: `duration-fast` 120ms (hover, toggles), `duration-base` 200ms (popovers, tabs), `duration-slow` 320ms (sheets, dialogs), `ease-standard` / `ease-exit`. Under `prefers-reduced-motion: reduce`: durations go to 0, skeleton shimmer and spinners stop (static states remain), the streaming caret stops blinking and analyst text arrives in sentence chunks, and charts never animate in.

## Voice

Plain, precise, knowledgeable. Write like a race engineer briefing a fan: short sentences, exact numbers, no hype, no exclamation marks. Say what happened and why it matters (“ALV lost 3 places in the second stint”), and when data is missing, say exactly what is missing (“Needs 5 clean laps from 2 drivers”).

## Brief coverage (§4.1–§4.7)

Every component in the design-system brief maps to a spec. Each spec has anatomy, variants, states, sizes and spacing, responsive behaviour and accessibility (roles, keyboard, focus order); the generator refuses to build a spec that misses one.

| Brief | Item | Spec |
|---|---|---|
| 4.1 | App shell, footer disclaimer, image-credits link | AppShell |
| 4.1 | Page header | PageHeader |
| 4.1 | Breadcrumbs | Breadcrumbs |
| 4.1 | Tabs, segmented controls | Tabs, SegmentedControl |
| 4.1 | Season and event navigation | EventNav |
| 4.1 | Dialogs, sheets, popovers, tooltips | Dialog, Sheet, Popover, Tooltip |
| 4.2 | Data table | DataTable |
| 4.2 | Driver identity, team identity | DriverChip, TeamBadge |
| 4.2 | Tyre compound badge | TyreBadge |
| 4.2 | Position change | PositionChange |
| 4.2 | Time and delta display | TimeDelta |
| 4.2 | Stat tile, status pills | StatTile, StatusPill |
| 4.3 | Shared chart style | ChartFrame (+ *Chart guidelines*) |
| 4.3 | Position, gap, lap-time charts | PositionChart, GapChart, LapTimeChart |
| 4.3 | Telemetry traces | TelemetryTraces |
| 4.3 | Tyre stint strip | StintStrip |
| 4.3 | Scatter with trend line | PaceScatter |
| 4.3 | Bar chart | CompoundBar |
| 4.3 | Race event overlays | RaceOverlays |
| 4.3 | Chart states | ChartStates |
| 4.4 | Season / event / session / driver / lap pickers | Picker |
| 4.4 | Segmented controls, toggles, checkboxes, radios, select, text input, search | SegmentedControl, Toggle, Choice, Select, TextInput |
| 4.4 | Filter bar | FilterBar |
| 4.4 | Analyst chat input (500 limit, send state) | ChatInput |
| 4.4 | Copy-to-clipboard | CopyLink |
| 4.5 | Loading skeletons | Skeleton, ChartStates |
| 4.5 | Background job progress | JobProgress |
| 4.5 | Limit reached | LimitNotice |
| 4.5 | Offline banner | OfflineBanner |
| 4.5 | Toasts, inline alerts, empty states | Toast, Alert, EmptyState |
| 4.5 | Destructive confirmation | DestructiveConfirm |
| 4.6 | Chat thread, streaming | ChatThread |
| 4.6 | Tool-call step list | ToolSteps |
| 4.6 | “Data used” panel | DataUsedPanel |
| 4.6 | Inline chart card | InlineChartCard |
| 4.6 | “Numbers checked” mark, flag figures | NumbersCheck |
| 4.6 | Example conversation cards | ExampleConversation |
| 4.6 | Quota indicator | QuotaIndicator |
| 4.7 | Forms | FormField (+ TextInput, Select, Choice) |
| 4.7 | Saved comparison card | SavedComparisonCard |
| 4.7 | Favourite-driver selector | FavouriteDrivers |
| 4.7 | Clerk sign-in / sign-up | *Clerk appearance mapping* |
| 4.7 | Audit log, kill switches, permission control, API docs | AuditLogTable, KillSwitch, PermissionControl, ApiDocs |

Button is a shared primitive used across all groups.

## Later phases (room left, not designed)

- **Track map with mini-sectors (Phase 2):** reuse `timing-*` for mini-sector colours (purple/green/yellow) with a per-sector legend; the map sits in a ChartFrame.
- **Replay controls (Phase 3):** play/pause/speed/scrub use Button (icon), SegmentedControl (0.5×/1×/2×/4×) and a scrubber built on the `ol-progress` track with a 24px handle; `play` and `pause` icons exist.
- **3D circuit view (Phase 3):** full-bleed canvas inside a card; controls float on `surface-overlay` with `shadow-2`; respects reduced motion (no auto camera moves).
- **Live session indicators (Phase 4):** the `Live` status pill (leading dot) and `flag-*` tokens for the current track status.
