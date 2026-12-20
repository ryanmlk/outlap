# Out Lap — Design System Brief

**For:** the design agent building Out Lap's design system.
**From:** the Out Lap product requirements ([`docs/PRD.md`](../PRD.md)).
**Date:** 2026-12-19

This brief explains what Out Lap is, who it's for and what the design system must cover. It deliberately says **nothing about look and feel**: colours, type, mood, shape and style are for you and the developer to decide together. Where this brief mentions colours, it means colours that carry *meaning in the data* (e.g. a tyre compound), not the brand.

---

## 1. What Out Lap is

Out Lap is a web app for Formula 1 fans. It pulls timing, lap and telemetry data from public sources, stores it, and lets fans:

- **Explore any session** from 2023 to 2026: results, positions lap by lap, gaps, tyre stints, pit stops, with safety cars, flags and weather marked on the charts.
- **Compare two drivers** lap by lap and trace by trace: speed, throttle, brake, gear and the time delta between them across a lap.
- **Compare tyre compounds:** which compound was fastest in a session or weekend, and by how much.
- **Save and share** comparisons by link.
- **Ask an AI race analyst** questions in plain English ("Why did Leclerc lose places in the second stint at Monza?"). The answer streams in and shows the exact data it used, with charts. It never makes up numbers.

It is an **unofficial, non-commercial fan project** and a portfolio piece for a full-stack developer. It must never look like, or claim to be, an official F1 or FIA product.

## 2. Who it's for

- **Primary:** an F1 fan who knows the sport well and wants more depth than a results page. They're comfortable with dense data (timing screens, lap charts) and expect the sport's conventions (§6).
- **Secondary:** a recruiter or interviewer opening the demo link, usually logged in as the demo account. They may not follow F1, so the app must make sense at a glance and feel polished.

## 3. What the design system must do

The design system is the foundation for every screen that follows. The navigation map and screen designs are built from it afterwards, so it must cover every building block those screens will need. **You are not designing screens yet.**

It must:
1. Work in **light and dark** themes, both first-class.
2. Meet **WCAG 2.2 AA**: text contrast, visible keyboard focus, target sizes, and a `prefers-reduced-motion` alternative for every animation.
3. Work from **phone width (375 px)** up to large desktop, with no horizontal page scrolling. Wide tables and charts may scroll inside their own container.
4. Handle **dense, numeric data** comfortably: long tables, many series on one chart, small numbers that must line up.
5. Stay **legible for colour-blind users**. Colour must never be the only way to tell two things apart.
6. Turn into code cleanly: the front end is **Next.js (React)**. Deliver tokens in a tool-agnostic form (see §8) so the developer can pick the styling approach.

## 4. Components needed

Grouped by purpose. Each component needs its states (default, hover, focus, active, disabled, loading, error and empty where relevant) in both themes.

### 4.1 Layout and navigation
- App shell: top navigation, main content area, footer.
- **Footer disclaimer** (required): "Unofficial fan project. Not associated with Formula 1 companies." plus a link to image credits.
- Page header with title, subtitle (e.g. event, session, date) and actions.
- Breadcrumbs (Season › Event › Session).
- Tabs and segmented controls (e.g. switching between sessions of a weekend, or chart views).
- Season and event navigation (a long list of events per season, grouped).
- Dialogs, sheets/drawers (for phone), popovers, tooltips.

### 4.2 Data display
- **Data table:** sortable columns, sticky header, right-aligned numbers, tabular figures, row highlight for favourite drivers, compact density, responsive behaviour on phone.
- **Driver identity:** driver chip/avatar showing a photo *or* a placeholder (initials on the team colour) when images are off or missing. Also the three-letter code (e.g. LEC) and car number.
- **Team identity:** team badge showing the logo *or* a placeholder when images are off.
- **Tyre compound badge:** Soft, Medium, Hard, Intermediate, Wet, plus new vs used tyre and tyre age in laps.
- **Position change** indicator (gained / lost / unchanged places).
- **Time and delta display:** lap times (`1:23.456`), gaps (`+1.234`), intervals, deltas (faster/slower, with clear sign and meaning not by colour alone).
- **Stat tile** (one headline number with label and context).
- **Status pills:** e.g. DNF, DNS, DSQ, Lapped, Pit.

### 4.3 Charts (the core of the product)
Charts carry most of the value, so they need the most care. Define a shared chart style (axes, gridlines, labels, legends, tooltips, crosshair, annotations) plus these chart types:
- **Position chart** (positions by lap for all 20 drivers): one driver highlighted on hover, favourite drivers highlighted by default, the rest muted.
- **Gap chart** (gap to leader by lap; driver selection).
- **Lap-time chart** for two drivers, with pit laps and safety-car laps marked.
- **Telemetry traces:** speed, throttle, brake, gear and delta-time stacked vertically, sharing one distance axis and **one crosshair** across all of them. Corner/sector markers along the axis.
- **Tyre stint strip:** one horizontal bar per driver, coloured segments per compound by lap range (Gantt-like).
- **Scatter with trend line:** lap time vs tyre age per compound.
- **Bar chart:** e.g. compound deltas vs the fastest compound.
- **Race event overlays** usable on any lap-based chart: shaded bands for Safety Car / Virtual Safety Car / red flag, markers for yellow flags, a strip or band for rain.
- Chart states: loading, empty, not enough data, data still being fetched.

Chart colour rules the system must solve:
- **Team colours come from the data** and change every season. The system needs rules for using any team colour on both light and dark backgrounds while staying legible (e.g. how to handle a white or near-black team colour).
- **Teammates share a team colour.** When two teammates are compared, or both appear in one chart, they must still be clearly told apart (e.g. by line style or marker), not by colour alone.
- Up to **20 series** on one chart (the position chart) must stay readable.

### 4.4 Inputs
- Pickers for season, event, session, driver (searchable, with driver identity) and lap.
- Segmented controls, toggles, checkboxes, radio groups, select, text input, search.
- Filter bar (e.g. by driver or team).
- Chat input for the analyst, with a character limit (500) and a send state.
- Copy-to-clipboard control for share links.

### 4.5 Feedback and system states
- Loading skeletons for tables and charts.
- **Background job progress** for "fetching telemetry…". This can take 30 seconds to a few minutes; the rest of the page stays usable meanwhile.
- **Limit reached** messages: "Fetch limit reached, try again in N min", "Daily analyst limit reached".
- **Offline banner** for when the AI analyst is unavailable.
- Toasts/notifications, inline alerts (info, success, warning, error), and empty states.
- **Destructive confirmation** pattern (e.g. "Delete my account", which also asks the user to re-confirm their identity).

### 4.6 AI analyst
- Chat thread with user and analyst messages; **streaming text**.
- **Tool-call step list:** live steps while it works ("Looking up stints…", "Comparing laps…").
- **"Data used" panel:** collapsible, listing each lookup with its inputs and a small table of the rows returned.
- **Inline chart card** inside an answer.
- **"Numbers checked" mark** (every figure matched the data) and a way to **flag individual figures** that didn't match.
- Example conversation cards (shown when the analyst is offline).
- Quota indicator (questions left today).

### 4.7 Accounts, sharing and admin
- Forms: fields, labels, help text, validation errors.
- Saved comparison card (name, session, drivers, share status).
- Favourite-driver selector.
- **Sign-in and sign-up are Clerk components.** The system must map its tokens onto Clerk's theming (its "appearance" variables), so the Clerk screens match the rest of the app.
- Admin: audit-log table with filters (action, user, IP, time), kill-switch toggles with confirmation, a permission grant/revoke control, and a readable API docs layout.

### 4.8 Later phases (leave room, don't design in detail)
- Track map with coloured mini-sectors (Phase 2).
- Replay controls: play, pause, speed, scrub timeline (Phase 3).
- 3D circuit view with 3D car models, and the controls around it (Phase 3).
- Live session indicators (Phase 4).

## 5. Content and formatting rules
- Lap times `m:ss.sss` (e.g. `1:23.456`); sector times `ss.sss`; gaps and deltas with an explicit sign (`+0.412`, `−0.087`).
- "LAP 23 / 57" style lap counters.
- Units: km/h, °C, %, laps.
- Driver codes in capitals (LEC, VER, NOR).
- Numbers in tables and charts use **tabular (fixed-width) figures** so they line up.
- Dates and times show the user's local time, with track time where useful.
- AI-generated content is always labelled as AI-generated.

## 6. Sport conventions fans will recognise

These are facts about how F1 timing is usually shown. They aren't brand choices, and you can decide how closely to follow them. But fans read meaning into them, so using these colours for something else will confuse people.

- **Tyre compounds:** Soft is usually red, Medium yellow, Hard white, Intermediate green, Wet blue.
- **Timing colours:** purple = fastest of anyone (overall best), green = driver's personal best, yellow = slower than personal best.
- **Flags and track status:** green (track clear), yellow / double yellow (danger, no overtaking), red (session stopped), Safety Car and Virtual Safety Car (neutralised), chequered (finish), blue (let a faster car past).

## 7. Constraints
- **No F1 or FIA logos or marks, and no official F1 fonts.** Team logos, driver photos, team colours and liveries are allowed. Images are always optional: every place that shows one must work with the placeholder instead.
- **Images are loaded from external sources** and can be switched off site-wide. Layouts must not break or jump when they're missing.
- **Performance:** charts can hold about 2,000 points per series. Avoid styles that are expensive to render at that size (heavy shadows or blur per data point).
- **Phone use is real:** fans check results on their phones. Dense data must still work at 375 px.

## 8. What to hand back

Put everything in `docs/design/system/` in the repo:

1. **Design tokens** for both themes, in a tool-agnostic format (W3C Design Tokens JSON, plus the same tokens as CSS custom properties): colour (including semantic, data and chart colours), typography, spacing, sizing, radius, borders, elevation, motion, breakpoints, z-index.
2. **Component specs** for everything in §4.1–§4.7: anatomy, variants, states, sizes, spacing, responsive behaviour and accessibility notes (roles, keyboard behaviour, focus order).
3. **Chart guidelines:** the shared chart style, each chart type in §4.3, overlays, the team-colour and teammate rules, and the colour-blind strategy.
4. **Clerk appearance mapping:** which tokens feed which Clerk appearance variables.
5. **Accessibility notes:** contrast checks for every text/background pair in both themes, focus style, reduced-motion behaviour.
6. **A short README** explaining how the system is organised and the key decisions made, with their reasons.

Screens are out of scope. The navigation map and screen designs come next, built from this system.

## 9. Where to find more

The full product requirements are in [`docs/PRD.md`](../PRD.md). The most useful sections:
- §3 users and journeys
- §7 feature requirements
- §4.1 images and branding
- §11 non-functional requirements
- §12.7 the admin security page
