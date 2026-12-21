# Content and sport conventions

## Formatting rules

| What | Format | Example | Helper |
|---|---|---|---|
| Lap time | `m:ss.sss` | 1:23.456 | `OutLap.fmt.lap(ms)` |
| Sector time | `ss.sss` | 28.914 | `OutLap.fmt.sector(ms)` |
| Gap / interval | explicit `+`, 3 decimals, or laps | +1.234 · +1 LAP | `OutLap.fmt.gap(ms, laps)` |
| Delta | explicit sign, true minus (U+2212) | +0.412 · −0.087 · ±0.000 | `OutLap.fmt.delta(ms)` |
| Compound delta | sign, seconds per lap | +0.214 s/lap | — |
| Lap counter | uppercase, spaced slash | LAP 23 / 57 | `OutLap.fmt.lapCounter(n, total)` |
| Speed | integer + unit | 312 km/h | `OutLap.fmt.speed(v)` |
| Temperature | integer + unit | 41 °C | `OutLap.fmt.temp(v)` |
| Throttle | integer % | 100% | — |
| Driver code | three capitals | LEC, VER, NOR | — |
| Car number | plain integer, tabular | 16 | — |

- Numbers in tables and charts always use **tabular figures** and are right-aligned in tables.
- Units: km/h, °C, %, laps, s, m. A space between number and unit except `%`.
- **Dates and times** show the user's local time; add track time in brackets where it helps (“Sun 6 Sep, 09:00 (15:00 track)”). Use `<time datetime>` with an ISO value.
- **Delta meaning is written, not implied**: label which way is better (“A faster ↓”, “+0.412 slower”), or state the comparison (“ALV vs CAS”).
- Missing values are an em dash “—”, never 0 or blank.
- **AI-generated content is always labelled** “AI-generated” in text next to it.

## Words

- Sentence case for buttons, titles and menu items (“Compare drivers”, not “Compare Drivers”).
- Verb-first buttons naming the result (“Save comparison”, “Delete account”).
- Session names as the sport uses them: FP1, FP2, FP3, Qualifying, Sprint Qualifying, Sprint, Race. Q1/Q2/Q3.
- Statuses: DNF, DNS, DSQ in pills with the full term in a tooltip (“Did not finish”).
- Limits say when they reset: “Fetch limit reached. Try again in 4 min.”, “Daily analyst limit reached. You can ask again after 00:00 (your time).”
- The footer disclaimer, verbatim: **“Unofficial fan project. Not associated with Formula 1 companies.”**
- Compound chart label, verbatim: **“Lap-time trend by tyre age. Includes fuel burn-off; not measured tyre wear.”**

## Sport conventions

Fans read meaning into these colours. Out Lap follows them closely and never reuses them for anything else.

| Convention | Tokens | Second cue (never colour alone) |
|---|---|---|
| Soft / Medium / Hard / Intermediate / Wet tyres = red / yellow / white / green / blue | `tyre-soft`, `tyre-medium`, `tyre-hard`, `tyre-inter`, `tyre-wet` (+ `tyre-unknown`, `tyre-edge`) | Letter S / M / H / I / W in the ring; dashed ring + “Used” for used sets |
| Purple = fastest overall | `timing-overall` (+ `-bg`) | ◆ after the time |
| Green = personal best | `timing-personal` (+ `-bg`) | ● after the time |
| Yellow = slower than personal best (sectors) | `timing-slower` | Shown only in sector columns, with the legend |
| Green flag / track clear | `flag-green` | “Green flag” text |
| Yellow / double yellow | `flag-yellow` | ▲ marker on the lap axis; double yellow = two stacked markers; tooltip names the sector |
| Red flag | `flag-red`, `overlay-red` | “RED” band label |
| Safety Car | `flag-sc`, `overlay-sc` | Solid band labelled “SC” |
| Virtual Safety Car | `flag-vsc`, `overlay-vsc` | Hatched band labelled “VSC” |
| Blue flag | `flag-blue` | Marker with “Blue flag” tooltip |
| Chequered flag | `ink` on a checker icon | “Finish” text |
| Rain | `overlay-rain` | Band or strip labelled “RAIN” |

Colours that the UI uses for its *own* meanings are kept away from these: the brand `accent` is orange (not used by any convention), deltas are green/rose and always carry a sign or arrow, and feedback colours (info/success/warning/danger) only appear in alerts, pills and validation — never inside a chart.
