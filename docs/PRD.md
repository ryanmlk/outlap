# Out Lap — Product Requirements Document

- **Status:** Draft for review
- **Date:** 2026-12-14 (updated 2026-12-19: Clerk, environments, images, 3D, graphify, GitHub Project)
- **Target:** Phase 1 demo-ready by **2027-01-18**
- **Name:** Out Lap (chosen 2026-12-15)

---

## 1. Summary

Out Lap is a web app for Formula 1 fans. It ingests timing, lap and telemetry data from public sources, stores it in our own database, and lets fans explore sessions, compare drivers and tyre compounds, save and share comparisons, and ask an AI race analyst questions in plain English. The analyst answers only from data in our own database via tool calls, shows the data it used, and streams its answer.

**Why:** a non-commercial portfolio project aimed at full-stack roles in the GTA. It has to prove the core stack (TypeScript + Python + PostgreSQL), data modelling, background jobs, data-heavy front-end work and practical LLM use, and give a genuine story to tell in interviews. The 2027 season starts in March, so the app will show fresh data during interview season.

---

## 2. Goals, non-goals, anti-goals

### Goals
- A fan can open any 2023–2026 session and understand what happened: results, positions, gaps, stints, pit stops, safety cars and weather.
- A fan can compare two drivers in a session lap by lap and trace by trace.
- A fan can see which tyre compound was fastest in a session or weekend, and by how much.
- A logged-in user can ask the analyst "why" questions and get a grounded, streamed answer with the data and charts behind it.
- The live demo URL works even when the Raspberry Pi or the developer's laptop is off, for everything already cached.
- The codebase shows hand-written data modelling and comparison logic, a safely re-runnable background ingestion job, and caching for heavy queries.

### Non-goals (Phase 1)
- Real-time live timing (Phase 4).
- Replay mode (Phase 3).
- Mobile apps. The web app must still be usable at phone width.
- Seasons before 2023.
- Measured tyre wear or fuel loads. That data is not public.

### Anti-goals (failure even if it "works")
- The analyst states a number that did not come from a tool result.
- The app looks like, or claims to be, an official F1 or FIA product. Driver photos, team logos, team colours and liveries are allowed (§4.1); the F1 and FIA marks and the official F1 fonts are not.
- The public demo breaks or shows errors when the Pi or the laptop is offline.
- Free-tier limits (Neon, Upstash, Vercel) get exceeded and the demo is paused.
- Comparison or analysis logic is hidden inside a library instead of written by us.
- A user can read, change or delete another user's data, or any secret reaches the browser.
- A security incident can't be investigated because the action wasn't logged.

---

## 3. Users and key journeys

**Primary user:** an F1 fan who knows the sport and wants more depth than a results page.
**Secondary user:** an interviewer or recruiter clicking the demo link, usually logging in with the seeded demo account.

### Journeys
1. **Browse a race.** Home → season → event (e.g. Monza 2026) → Race → results, lap chart, gap chart, stints, pit stops, with safety car, VSC, flags and weather marked on the charts.
2. **Compare two drivers.** From a session, pick Driver A and Driver B → lap-time chart for both → pick laps (default: each driver's fastest) → speed, throttle, brake, gear and delta traces against distance. If the telemetry isn't cached yet, the page shows "Fetching telemetry…" and fills in when it arrives.
3. **Compare compounds.** From a session or the weekend view → pace per compound, delta to the fastest compound, and lap time vs tyre age.
4. **Save and share.** A logged-in user saves a comparison → gets a share link → anyone with the link sees it read-only, without logging in.
5. **Ask the analyst.** A logged-in user asks "Why did Leclerc lose places in the second stint at Monza?" → the answer streams in, with a "Data used" panel listing each tool call and its data, plus inline charts.
6. **Analyst offline.** The model is unreachable → the page shows a clear "Analyst offline" state and saved example conversations from real past runs.

---

## 4. Data sources

| Source | Used for | Notes |
|---|---|---|
| **Jolpica API** (Ergast replacement) | Calendar, results, standings, drivers, constructors | Has rate limits, so backfill runs slowly. |
| **OpenF1** (historical, free) | Laps, intervals, positions, stints, pit stops, race control messages, weather, car location | Historical coverage from 2023. Has request rate limits. Live data is a paid tier (Phase 4). |
| **FastF1** (Python) | Laps with compound, tyre life, stint and fresh/used tyre; per-lap car telemetry | Loading telemetry for a session is slow and memory-heavy (1–2 GB). |

**Phase 0 task:** read and record each source's terms of use and current rate limits before building ingestion. Keep the project non-commercial. Add a footer: "Unofficial fan project. Not associated with Formula 1 companies."

**Source of truth per data type:**
- Jolpica: calendar, results, standings.
- FastF1, loaded with laps only and no telemetry so the backfill stays light: laps, compound, tyre life, stints.
- OpenF1: positions and intervals per lap, pit stops, race control messages, weather, car location.
- FastF1, on demand: per-lap telemetry.

Drivers are matched across sources by season + driver number, with a hand-written mapping table for exceptions.

**Coverage:** the 2023, 2024, 2025 and 2026 seasons. All session types: FP1–3, Sprint Shootout/Qualifying, Sprint, Qualifying, Race.

### 4.1 Images and branding
The developer's decision: driver photos, team logos, team colours and car liveries may be used, because Out Lap is a non-commercial portfolio project.

**Risk:** these images are still copyrighted or trademarked, and "non-commercial" lowers the risk without removing it. So the app is built to be easy to clean up if a rights holder ever asks:
- **Hotlinking:** images are linked from their public source URLs (e.g. OpenF1's driver `headshot_url`) and stored as URLs in the database. They are not re-hosted or put through Vercel's image optimiser, which also saves Vercel quota.
- **Kill switch:** an "images off" switch in Global Config (§12.8) replaces every photo and logo with a neutral placeholder (initials on the team colour) without a redeploy.
- **Credits:** an attribution page credits image sources.
- **Disclaimer:** the footer says "Unofficial fan project. Not associated with Formula 1 companies."
- **CSP:** the Content-Security-Policy `img-src` lists only the allowed image hosts.

---

## 5. Phases and scope

| Phase | Scope | Target |
|---|---|---|
| **0. Design** | Screen designs, navigation map, data model, API contract, analyst tool list, source terms check, security design, environments design, GitHub Project set-up | 2026-12-14 → ~12-20 |
| **1. Core (demo)** | Ingestion + queue, race/session pages with race events on charts, driver comparison, compound comparison, accounts + favourites + shareable saved comparisons, AI analyst with charts + offline mode, tests, CI, deploy, seeded demo login, demo video | **2027-01-18** |
| **2. Depth** | Track map + mini-sector dominance, undercut/overcut check, auto race summary, teammate head-to-head | Pull forward if Phase 1 lands early |
| **3. Replay + 3D** | Replay a past race "as if live" through the same screens; 3D circuit view with 3D car models (§10) | After Phase 2 |
| **4. Live** | Real live timing during 2027 sessions | After March 2027; starts with a research spike on sources |

### Suggested Phase 0–1 schedule
| Week | Focus |
|---|---|
| Dec 14–20 | Phase 0 design; repo, Docker Compose and CI skeleton |
| Dec 21–27 | Data model, ingestion worker, backfill, job queue |
| Dec 28–Jan 3 | Race/session pages, driver comparison, compound comparison |
| Jan 4–10 | Accounts, favourites, sharing, AI analyst |
| Jan 11–18 | E2E tests, production deploy, Vercel firewall and Global Config setup (§12.8), monitoring and alerts, demo seed, polish, demo video |

Security (§12) is built into each week's features, not saved for the end: auth and rate limits ship with accounts, audit logging with the first critical action, and so on.

---

## 6. Phase 0 — Design (first item)

Deliverables, all committed to `docs/design/`:

0. **Design system (first, before anything else):**
   - Built by the developer with a separate design agent. The developer decides the look and feel with that agent, so this PRD doesn't specify it.
   - The agent gets its context from [`docs/design/design-system-brief.md`](design/design-system-brief.md): what the app is, the components and charts needed, sport conventions, constraints and the hand-back format. A starter prompt is in [`docs/design/design-agent-prompt.md`](design/design-agent-prompt.md).
   - Output goes in `docs/design/system/`: tokens for light and dark, component specs, chart guidelines, a Clerk appearance mapping and accessibility notes.
   - The navigation map and screens are built from it.
1. **Navigation map:** every page and how a user reaches it. Starts once the design system is done.
2. **Screen designs** (mockups at desktop and phone width) for:
   - Home (latest event, favourite drivers' recent results)
   - Season and event pages
   - Session page (results, lap chart, gap chart, stints, pit stops, race event overlays)
   - Driver comparison (including the "fetching telemetry" state)
   - Compound comparison
   - Analyst chat (streaming, "Data used" panel, inline chart, offline state with examples, daily limit reached)
   - Login/sign-up (Clerk components styled to match), account (favourites, saved comparisons, download my data, delete account), shared comparison view
   - Admin: security page (audit log, alerts, kill switches), API docs, permissions (granting the demo account API docs access)
   - Information: image credits, privacy, account deleted
   - Error pages: not found (404), shared comparison unavailable (404), too many requests (429), something went wrong (500), app couldn't load (500), temporarily unavailable (503), access blocked (403)
3. **Visual language:** covered by the design system (item 0), including team colours and logos, driver photos (§4.1), and the placeholder look used when images are switched off.
4. **Data model:** an ERD of the tables in §9, with keys, indexes and size estimates.
5. **API contract:** the list of route handlers with request and response shapes.
6. **Analyst tool list:** each tool's name, parameters, returned shape and the SQL it runs.
7. **Source terms and limits:** a short note per source.
8. **Security design:**
   - A threat model: assets, entry points, abuse cases.
   - The route manifest with each route's access rule.
   - Database roles and grants.
   - Row-level security policies.
   - The audit event list.
   - Rate-limit values (all from §12).
9. **Environments design:** the exact resources, secrets and branch flow for dev, test and prod (§8.6), and the checks that every free tier allows them.
10. **Project management:**
    - The GitHub repository and GitHub Project (§16).
    - Phase 0 design tasks are added first. Phase 1 tasks are added once the screen designs and navigation map are done.

Exit criterion: the developer approves the screens and the data model before Phase 1 build starts. Phase 1 tasks are then organised in the GitHub Project.

---

## 7. Feature requirements — Phase 1

### 7.1 Session pages
- **Results table:** position, driver, team, grid, gap/time, status, points. For qualifying: Q1/Q2/Q3 times.
- **Lap chart:** position by lap for all drivers. Hover highlights one driver. Favourite drivers are highlighted by default.
- **Gap chart:** gap to the leader by lap; select which drivers to show.
- **Tyre stints:** a strip per driver showing compound by lap range, with new/used marked.
- **Pit stops:** table of lap, stationary time where available, pit lane time, compound change.
- **Race events overlay** on the lap and gap charts: SC and VSC periods as shaded bands; red flags; yellow flags as markers; rain periods from weather data; optional track temperature line.

### 7.2 Driver comparison
- Inputs: session, Driver A, Driver B, a lap for each (default: each driver's fastest valid lap).
- Lap-time chart for both drivers across the session, with pit laps and SC laps marked.
- Telemetry traces against distance: speed, throttle, brake, gear, and a delta-time line (A vs B). Charts share an x-axis and a crosshair.
- Corner or sector markers on the traces where available.
- If telemetry for the chosen laps isn't stored: queue a fetch job (§8.3), show progress, and render when ready. The rest of the page (lap times) works immediately.
- Comparison logic (delta-time calculation, lap alignment by distance) is hand-written and unit-tested.

### 7.3 Compound comparison (replaces "tyre wear")
Measured tyre wear and fuel loads are not available, so this compares compounds on lap time only.
- **Scope:** one session or a whole weekend (practice long runs plus race stints).
- **Clean laps only.** Excluded: in-laps, out-laps, laps under SC, VSC or red flag, laps with yellow flags, deleted laps, the first lap of a race, and laps more than 107% of the driver's median in that stint (traffic or mistakes). These rules are hand-written and unit-tested.
- **Output:**
  - The fastest compound is the baseline. The others are shown as "+X.XXs per lap" behind it, using the median clean lap time.
  - Each compound's sample size (laps and drivers).
  - A lap time vs tyre age scatter per compound, with a trend line. Its label reads: "Lap-time trend by tyre age. Includes fuel burn-off; not measured tyre wear."
- **Minimum data:** at least 5 clean laps from at least 2 drivers per compound. Otherwise show "Not enough data".
- Filters: by driver or team.

### 7.4 Accounts, favourites and sharing
- **Accounts are managed by Clerk:**
  - Sign up and log in with email and password, GitHub or Google. The free plan allows up to 3 social sign-in providers.
  - Password reset through Clerk's built-in email flow (to be confirmed in Phase 0).
  - Clerk's sign-in and sign-up components are styled to match Out Lap.
- **Our `users` table is synced from Clerk** by signed webhooks (`user.created`, `user.updated`, `user.deleted`). Each webhook is processed once (idempotent), and every other table references our own user ID.
- Seeded **demo account** (credentials kept in the seed/example config, not on the page itself; the login page may offer a "Use demo account" button).
- **Favourite drivers:** highlighted in charts by default; shown on the home page.
- **Saved comparisons:** store the inputs only (session, drivers, laps, view options), not a copy of the data.
- **Share link:** `/c/<slug>` with a random slug. Read-only, viewable without login. The owner can delete it, which makes the link stop working.
- **Account settings:**
  - Profile and password, through Clerk.
  - "Download my data" (JSON export).
  - "Delete my account": confirm identity again, then everything the user owns is removed from our database, Redis and Clerk.
  - Details in §12.6.
- Login and sign-up are protected by Clerk (account lockout, bot check on sign-up). Every mutation is rate-limited (§12.5), and every critical action is audited (§12.7).

### 7.5 AI race analyst
- **Login required to ask questions.** Signed-out visitors can open the analyst page. It shows the saved example conversations and a sign-in button, so they can see how the analyst works before logging in, for example with the demo account. It never calls the model for them.
- **Model connection:** any OpenAI-compatible API, set by config (`LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY`). Phase 1 uses a small local model on the developer's laptop (Ollama or LM Studio), reached from Vercel through a Cloudflare Tunnel protected by a secret token. Swapping to a hosted model later is a config change.
- **Tools:** read-only and parameterised, with hand-written SQL. The model never writes SQL. Starting list (finalised in Phase 0):
  - `find_session(season, event, session_type)`
  - `get_results(session_id)`
  - `get_lap_times(session_id, driver, lap_from?, lap_to?)`
  - `get_positions(session_id, driver, lap_from?, lap_to?)`
  - `get_gaps(session_id, driver_a, driver_b)`
  - `get_stints(session_id, driver?)`
  - `get_pit_stops(session_id, driver?)`
  - `get_race_control(session_id, lap_from?, lap_to?)`
  - `get_weather(session_id)`
  - `get_compound_pace(session_id | event_id)`
  - `compare_laps(session_id, driver_a, lap_a, driver_b, lap_b)`: a summary of the telemetry. If not cached, it returns "not available yet" and queues the fetch.
  - `show_chart(type, tool_result_ref, series)`: the model picks a chart type and points to a tool result. The chart data comes from that result, never from the model.
- **Grounding rules:**
  - The system prompt forbids stating figures that are not in tool results.
  - A post-check compares every number in the answer to the tool results, allowing for rounding. If all match, the answer shows a "numbers checked" mark. If not, the unmatched figures are flagged in the UI.
  - The "Data used" panel lists every tool call with its inputs and the rows returned.
- **Streaming:** the answer text streams. Tool calls appear live as steps ("Looking up stints…").
- **Limits:** at most 8 tool calls per question. Each answer must finish within Vercel's 5-minute limit. Daily question quota per user (e.g. 20, and 10 for the demo account), enforced in Redis. Identical tool calls are cached.
- **Offline mode:** a health check against the model, cached for 30 seconds. When the model is unreachable:
  - Show the "Analyst offline" banner.
  - Show 3–5 saved example conversations, captured from real runs and stored in the database.
- **Evaluation:** a set of ~15 test questions, each with the tools it is expected to call and facts it must contain. Run manually against the configured model to judge whether the local model is good enough.

---

## 8. Architecture

```
                ┌─────────────── Vercel (Hobby, region iad1) ───────────────┐
 Browser ──────▶│ Next.js: pages + route handlers (API) + analyst agent     │
                └──────┬────────────────────┬─────────────────────┬─────────┘
                       │ SQL                │ cache / queue /     │ OpenAI-compatible API
                       ▼                    ▼ rate limits         ▼ (Cloudflare Tunnel + token)
                ┌────────────┐       ┌──────────────┐     ┌──────────────────────┐
                │ Neon       │       │ Upstash      │     │ Laptop: local model  │
                │ PostgreSQL │       │ Redis        │     │ (optional, can be    │
                └─────▲──────┘       └──────▲───────┘     │  offline)            │
                      │ upserts             │ pulls jobs  └──────────────────────┘
                ┌─────┴─────────────────────┴───────┐
                │ Raspberry Pi 4 (4 GB): Python     │──▶ Jolpica / OpenF1 / FastF1
                │ ingestion worker + scheduler      │
                └───────────────────────────────────┘
```

### 8.1 Components
- **Next.js app (TypeScript) on Vercel:** pages, API route handlers, auth, analyst agent loop. The Vercel AI SDK is the builder's default for streaming and tool calls.
- **Neon PostgreSQL (free tier):** the single source of truth for all F1 data, users, saved comparisons, jobs and example conversations.
- **Upstash Redis (free tier):** job queue transport, query cache, rate limits and quotas, model health status.
- **Python worker on the Pi:** scheduled ingestion after each session, a backfill command, and on-demand telemetry jobs. It runs in Docker and only makes outbound connections, so no ports are opened at home.
- **Laptop model:** optional. Reached through a Cloudflare Tunnel with a token.
- **Clerk:** hosts sign-up, sign-in, sessions, password reset and the bot check on sign-up. It sends signed webhooks to the Next.js app to keep our `users` table in sync. The browser talks to Clerk directly for sign-in. Our API only verifies Clerk session tokens server-side.

### 8.2 Ingestion
- **Backfill:** a CLI command ingests one season, one event or one session. It writes core data only: schedule, results, laps (with compound, tyre life, stint, fresh tyre), stints, pit stops, positions per lap, intervals per lap, race control messages and weather.
- **Scheduled:** the worker reads the calendar from the database and ingests each session about 2 hours after it ends, retrying with backoff if the data isn't published yet.
- **Safe re-runs:** every write is an upsert on natural keys (e.g. `session_id + driver_id + lap_number`). Re-running any job produces the same database state. Each session records its ingestion status and source versions.
- **Pi limits:** one FastF1 session in memory at a time. FastF1's file cache sits on the USB drive. A swap file is configured. Backfill is throttled to stay within source rate limits.

### 8.3 On-demand telemetry (the permanent cache)
1. The web app needs telemetry for (session, driver, lap) that isn't in the database.
2. The API inserts a row into `jobs` (status `queued`). A unique key on the job target makes duplicate requests reuse the existing job. The job ID is then pushed onto the Redis queue.
3. The worker waits on the queue with a long blocking timeout (to save Upstash commands), sets the job to `running`, loads the session through FastF1, and stores telemetry for the requested laps. It also stores the rest of that session's laps, since the session is already loaded. The job then goes to `done`, or to `failed` with an error message.
4. The front end polls the job status every 2–3 seconds and renders when it's done.
5. A reaper re-queues jobs stuck in `running` past a timeout. Failed jobs retry up to 3 times.
6. **Queue format:** a plain Redis list holding job IDs, with a hand-written producer (TypeScript) and consumer (Python). There's no queue library, so both languages share one tiny format, and the command count stays predictable on Upstash.
7. **Redis is only the delivery mechanism; Postgres holds the job state.** Nothing is lost if Redis drops a message, because the reaper finds unfinished jobs in Postgres.

**Telemetry storage:** one row per (session, driver, lap). The channels (distance, speed, throttle, brake, gear, RPM, DRS, x, y) are stored as compressed arrays, at roughly 20–30 KB per lap. Neon's free plan has 1 GB of storage. A telemetry budget of ~600 MB gives about 20,000–25,000 laps and leaves room for core data and indexes. No eviction in Phase 1. A stored-size check warns at 80% of the Neon limit.

**Who can trigger fetches:** anyone, logged in or not, within hourly caps enforced in Redis:
- **Global cap:** 30 new fetch jobs per hour.
- **Per-visitor cap:** 5 new fetch jobs per hour, keyed by user ID when logged in and by IP address otherwise.
- **Requests that don't count:** cached data and duplicate requests that join an existing job don't count toward either cap.
- **When a cap is hit:** the page says "Fetch limit reached, try again in N min" and the rest of the page still works.
- **Storage guard:** new fetches pause automatically when telemetry storage reaches its budget.

### 8.4 Caching layers
1. **Postgres:** the permanent store, including cached telemetry.
2. **Precomputed tables:** written by the worker at ingest, for heavy results such as compound pace per session and weekend, gaps per lap, and clean-lap flags.
3. **Vercel CDN / Next.js caching** for public, read-only pages and API responses. Past sessions never change, so long cache lifetimes are safe, and the cache is invalidated when a session is re-ingested. This keeps function calls and Redis commands low.
4. **Upstash Redis:** for logged-in and analyst queries (tool results), with keys that include the session's data version.

### 8.5 Free-tier budgets to watch
| Service | Limit (verify in Phase 0) | Mitigation |
|---|---|---|
| Vercel Hobby | 1M function calls, 100 GB bandwidth, 4 active CPU-hrs per month; 5-minute max duration; non-commercial use | CDN caching; bounded analyst steps |
| Neon free | 1 GB storage; auto-suspend when idle (cold start ~1 s). Confirm whether the 1 GB is per project or per account, since test and prod each need a database | Compressed telemetry; size monitor; small seeded data in test |
| Upstash free | ~500K commands per month, ~256 MB. Confirm how many free databases are allowed (test and prod each need one) | Long blocking pops; CDN caching before Redis; small cache values |
| Clerk free (Hobby) | 50,000 monthly retained users per app; unlimited apps; 3 social providers; session lifetime fixed at 7 days; no MFA; application logs kept 1 day; development instances limited to 100 users | Plenty for a portfolio app; see §12 for how the security plan works within these limits |

### 8.6 Environments
Three environments, fully separated: no environment shares a database, a Redis instance, Clerk users or secrets with another.

| | **Dev** (local only) | **Test** (hosted) | **Prod** (hosted) |
|---|---|---|---|
| **Runs where** | Your machine. Docker Compose runs every part: Next.js, Postgres, Redis, the Python worker, and a mock LLM server or a local model | Vercel Preview environment, on the `test` branch's stable URL | Vercel Production, from `main` |
| **Database** | Postgres container | Separate Neon project `outlap-test` (or a Neon branch if the free plan limits projects) | Neon project `outlap-prod` |
| **Redis** | Redis container | Upstash database `outlap-test` | Upstash database `outlap-prod` |
| **Auth** | Clerk app "Out Lap", development instance | Separate Clerk app "Out Lap Test", development instance (Clerk's own advice for staging) | Clerk app "Out Lap", production instance. Needs a custom domain (§15) |
| **Worker** | Compose container | Second container on the Pi, test settings, on-demand jobs only | Container on the Pi, scheduled + on-demand |
| **AI model** | Mock LLM server or laptop model | Mock or laptop model | Laptop model (hosted later) |
| **Data** | Small seeded subset (2–3 race weekends) | Same seeded subset, plus on-demand fetches | Full 2023–2026 |
| **Secrets** | `.env.local` (git-ignored) | Vercel Preview env vars, scoped to the `test` branch | Vercel Production env vars |

- **Branch flow:**
  1. Feature branches open pull requests into `test`. CI runs on every pull request.
  2. Merging into `test` deploys the test environment.
  3. A release pull request from `test` into `main` deploys prod.
  4. Both `test` and `main` are protected: pull requests only, CI must pass.
- **Preview deployments:** Vercel's per-PR previews use the test environment's resources, never prod's.
- **Dev parity:** running `docker compose up` must bring up a working app with seeded data and a demo login, with no cloud account needed. The Redis client must work with both local Redis and Upstash; the builder decides how.
- **CI:** GitHub Actions on every pull request runs:
  - Lint and type check.
  - Unit tests (Vitest, pytest).
  - API tests against Postgres and Redis service containers.
  - Playwright tests against a built app with a mock LLM server and Clerk testing tokens.
- **Worker images:** built for ARM64 in GitHub Actions, pushed to GHCR and pulled by the Pi. The test and prod workers use separate image tags and separate `.env` files.
- **To verify in Phase 0:** that Vercel Hobby allows branch-scoped Preview env vars, that Neon and Upstash free allow one database per environment, and that a stable test URL works with Clerk.

---

## 9. Data model (outline, hand-written)

Final shapes, keys and indexes are a Phase 0 deliverable.

- `seasons`, `events` (round, circuit, dates), `sessions` (type, start/end, ingestion status, data version)
- `circuits`, `drivers`, `teams`, `driver_team_seasons` (driver numbers and teams change between seasons)
- `results` (per session × driver)
- `laps` (per session × driver × lap: time, sectors, compound, tyre life, stint, fresh tyre, pit in/out, track status, deleted, `is_clean` computed)
- `stints`, `pit_stops`
- `lap_positions`, `lap_gaps` (per lap: position, gap to leader, interval)
- `race_control_messages`, `weather_samples`
- `lap_telemetry` (compressed channel arrays per session × driver × lap)
- `compound_pace` (precomputed per session and per event)
- `users` (our UUID, unique `clerk_user_id`, synced from Clerk webhooks), `favourite_drivers`, `saved_comparisons` (inputs + share slug)
- `processed_webhooks` (webhook message IDs, so each Clerk webhook is applied only once)
- `jobs` (type, target key, status, attempts, error, timestamps)
- `analyst_conversations` (each user's last 20, so they can revisit them) and `example_conversations` (offline mode)
- `audit_log` (append-only, §12.7), `worker_heartbeats`. Sessions live in Clerk, not in our database.
- Roles and permissions (`admin`, `api_docs:read`) live in Clerk `publicMetadata`, which only the backend can write. Every change is mirrored in `audit_log`.
- Database roles and row-level security policies (§12.1, §12.4) are part of the schema and its migrations.

---

## 10. Phase 2–4 requirements (outline)

- **Track map and mini-sectors (Phase 2):** the track outline comes from one lap's x/y positions. The lap is split into ~25 equal-distance mini-sectors. Each mini-sector is coloured by the fastest driver (two drivers or all), with an optional animated car position along the lap.
- **Undercut/overcut check (Phase 2):** for each pit stop where a rival was within ~3 seconds before the stop, compare the gap and order before the first stop with the gap and order once both have pitted. The result is "gained/lost X.Xs, gained/lost N places". Hand-written and unit-tested.
- **Auto race summary (Phase 2):** generated by the analyst after ingest when the model is available. Built with the same tools and grounding rules. Stored and labelled as AI-generated.
- **Teammate head-to-head (Phase 2):** per season, comparing qualifying gap (median), qualifying head-to-head, race head-to-head, points and DNFs.
- **Replay (Phase 3):** plays a past race lap by lap through the session screens, with play, pause, speed and scrub controls. Data reaches the screens in the same "event stream" shape that live mode will use, so Phase 4 is a new source, not new screens.
- **3D circuit and cars (Phase 3, alongside replay):**
  - A 3D view of the circuit with 3D car models moving on it during replay (and later live), using an open-source library.
  - The track shape comes from FastF1 position data, which includes elevation (X/Y/Z), so no paid map data is needed.
  - Cars use team colours and liveries.
  - Phase 3 starts with a short spike to pick between:
    - (a) Three.js via React Three Fiber (MIT licence): a stylised 3D track built from our own position data. Simplest; no map tiles.
    - (b) MapLibre GL + deck.gl, or CesiumJS: the circuit placed on real-world 3D terrain. Prettier, but needs a map tile source with its own free-tier limits, plus lining our coordinates up with real latitude/longitude.
  - Car models must have an open licence (e.g. CC0/CC-BY low-poly models), with credits on the attribution page.
  - Performance target: smooth on a mid-range laptop with 20 cars.
- **Live (Phase 4):** a research spike on OpenF1's paid live access versus FastF1's live timing client: terms, cost, reliability. It then feeds the replay event-stream shape.

---

## 11. Non-functional requirements

- **Performance:** cached session pages render in under 1.5 s on desktop. Comparison charts stay smooth with 2 × ~800 telemetry points per channel.
- **Security:** see §12. It is a Phase 1 requirement, not a later hardening pass.
- **Accessibility:** keyboard navigation, chart colours that work for colour-blind users (not only team colours), and text alternatives for key chart takeaways.
- **Layout:** works at phone width (375 px) without horizontal page scrolling. Charts may scroll inside their own container.
- **Resilience:**
  - Pi offline: cached content still works, and new fetches stay queued with a clear message.
  - Laptop offline: analyst offline mode.
  - A source API down: ingestion retries and does not partially overwrite good data.

---

## 12. Security

**Principles:**
- Safer settings by default; access denied unless explicitly granted.
- Everything the client sends is untrusted.
- Every request that touches a user's record proves the user may touch that record.

Security work ships with each feature in Phase 1. It is not a later phase.

### 12.1 Secure defaults
- **HTTPS everywhere:**
  - Vercel serves HTTPS only, with HSTS (`max-age=63072000; includeSubDomains`).
  - Neon connections use `sslmode=verify-full`.
  - Upstash uses TLS (`rediss://`).
  - The laptop model is reached only through the Cloudflare Tunnel (HTTPS plus a token).
  - Clerk is HTTPS-only.
  - Nothing travels over plain HTTP.
- **Security headers** on every response:
  - Content-Security-Policy, with no inline scripts except nonce-tagged ones. The only third-party origins allowed are listed ones: Clerk, Cloudflare Turnstile and the image hosts in §4.1.
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `frame-ancestors 'none'`
  - A minimal Permissions-Policy.
- **Short-lived tokens and revocable sessions (Clerk):**
  - The session token our API checks is a JWT that lives only **60 seconds**. Clerk's SDK refreshes it in the background.
  - A revoked or deleted session stops working within a minute, at most.
  - Every API request verifies the token server-side: signature, expiry, issuer and authorised origin.
  - Session lifetime is fixed at 7 days on Clerk's free plan.
  - All of a user's sessions are revoked on password change and on account deletion.
- **Cookies:**
  - Clerk's long-lived client cookie is `HttpOnly` on Clerk's domain.
  - The 60-second session cookie (`__session`) is readable by JavaScript by Clerk's design. Its short life limits what a stolen token is worth, and the strict CSP is the main defence against scripts stealing it.
  - Our own cookies, if any, are `HttpOnly`, `Secure`, `SameSite=Lax` and `__Host-` prefixed.
- **Admin account:** signs in only through GitHub with GitHub two-factor authentication turned on. Clerk's MFA is a paid feature, so this is how the one admin account gets 2FA for free.
- **Short-lived and scoped credentials elsewhere:**
  - The model tunnel token, Neon and Upstash credentials, Clerk secret keys, the Clerk webhook signing secret and the Global Config read token are rotated at least every 90 days, and immediately if exposure is suspected.
  - Each environment (dev, test, prod — §8.6) has its own credentials and its own Clerk instance. Nothing from prod is ever used in dev or test.
- **Least-privilege database roles.** The Neon owner role is never used by running code.

  | Role | Used by | Can do |
  |---|---|---|
  | `app_web` | Next.js route handlers | Read F1 data; read/write user-owned tables (through row-level security, §12.4); insert into `jobs`; **insert only** into `audit_log` |
  | `app_analyst` | Analyst tool calls | **Read only**, on F1 data views. No user tables, no writes |
  | `app_worker` | Python worker on the Pi | Read/write F1 data tables and `jobs`; insert into `audit_log`; no user tables |
  | `app_maintenance` | Scheduled maintenance (audit log retention, demo reset) | Narrow grants for those tasks only |
  | `app_migrator` | Schema migrations in CI/deploy | DDL. Never used by the running app |

- **Deny by default for routes:**
  - Clerk middleware requires a logged-in session for every route, except those listed in a public-route allowlist: Home, F1 data pages (including driver and compound comparison), the analyst introduction and its example conversations, read-only shared comparisons, login and sign-up, image credits, privacy, the account-deleted page, error pages, health, and the Clerk webhook endpoint (which checks the webhook signature instead).
  - Admin routes also require the `admin` role.
  - The route manifest and API docs are **never** public (§12.4).
- **Demo account:**
  - Out Lap's own account page hides password and email changes and account deletion for the demo user. The server also refuses those actions for that user.
  - Clerk's own API can't block a password change for one user. So a `user.updated` webhook for the demo user triggers an immediate reset of its password and data through Clerk's Backend API, and writes a `demo.tamper_reset` audit row.
  - Its data is also reset nightly.
- **Pi hardening:**
  - SSH keys only, no password login.
  - Automatic security updates.
  - Firewall denies all inbound connections.
  - The worker container runs as a non-root user, with a read-only filesystem except its cache directory.

### 12.2 Secrets
- **Where secrets live:** only in server-side environment variables:
  - `.env.local` for local dev (git-ignored).
  - Vercel environment variables in production and preview. These are Vercel's equivalent of a `.env` file.
  - `.env` on the Pi, file mode `600`.
- **`.env.example`:** committed with every variable name and placeholder values only.
- **Never in the front end:**
  - No secret ever uses a `NEXT_PUBLIC_` prefix.
  - Every module that reads a secret imports `server-only`, so the build fails if client code imports it.
  - A CI step scans the built client bundle for secret-like values and fails the build if one is found.
- **Secret scanning:** `gitleaks` runs in CI on every pull request, and GitHub push protection is turned on.

### 12.3 Input validation and injection
- **Request validation:**
  - Every route handler and server action validates its input (params, query, body, headers it uses) against a schema (zod): types, ranges, lengths, enums.
  - Unknown fields are rejected.
  - Failures return `400` with a generic message, and the details go to the logs.
- **Size limits:**
  - Request bodies: 64 KB.
  - Analyst questions: 500 characters.
  - Saved comparison names: 100 characters.
- **SQL:** parameterised queries only, through the database driver's parameter API. No string-built SQL anywhere. A lint rule flags string-concatenated queries.
- **Output:**
  - React escaping only; no `dangerouslySetInnerHTML`.
  - Analyst answers render as Markdown through a sanitiser with raw HTML disabled.
  - Links in answers may point only to Out Lap pages.
- **Identifiers:**
  - Records use UUIDs, never sequential IDs, in URLs.
  - Share slugs are 128-bit random values.
- **CSRF:**
  - Clerk's session token check includes the authorised-origin check.
  - Every state-changing route also checks that the `Origin` header matches the site, alongside the `SameSite` cookie.
- **Webhooks:**
  - Every Clerk webhook's signature is verified (Svix / Standard Webhooks) before anything is read from it, and timestamps that are too old are rejected.
  - Webhooks arrive at least once and in any order, so each message ID is applied only once (`processed_webhooks`), and handlers don't depend on order.
- **Worker input:** every response from Jolpica, OpenF1 and FastF1 is validated (pydantic) before it is written. Malformed data is rejected and logged, never partially written.
- **Prompt injection (analyst):**
  - Tools run under the read-only `app_analyst` role, so injected instructions cannot change data.
  - Tool arguments the model produces are validated with the same schemas as the API.
  - Model output is never executed as code or SQL.
  - Text from data sources (e.g. race control messages) is passed to the model as data inside tool results, never as instructions.

### 12.4 Authorization (most important)
- **Ownership is checked in the query itself.** Every read, update or delete of a user-owned record includes the owner in the query (`... WHERE id = $1 AND user_id = $2`). The user ID always comes from the verified Clerk session (mapped to our `users.id`), never from the request. There is no "fetch, then check".
- **The data-access layer enforces it.** Functions for user-owned tables require a `userId` argument, enforced by their types. Route handlers can't query those tables directly.
- **Row-level security as a second layer.**
  - Postgres row-level security policies on every user-owned table allow rows only where `user_id = current_setting('app.user_id')`.
  - The API sets `app.user_id` per transaction.
  - So a bug that drops the `WHERE` clause still returns nothing.
- **Not found and not yours look the same.** Both return `404`, so record existence never leaks. Not logged in returns `401`.
- **Roles and permissions:**
  - Roles are `user` and `admin` (the developer only).
  - One grantable permission: `api_docs:read`.
  - Both are stored in Clerk `publicMetadata`, which only our backend can write.
  - Admin routes re-check the role against Clerk's Backend API on every request, not only the token claims, so a revoked role stops working at once.
- **Public by design:** F1 data (including driver and compound comparison), the example analyst conversations, and saved comparisons opened by share slug (read-only). Editing or deleting a shared comparison still requires its owner.
- **Route manifest:** every route is listed in one manifest with its access rule (public / user / owner / admin / `api_docs:read`). Tests iterate the manifest (§13), and a route missing from it fails CI.
- **Route manifest and API docs are private:**
  - The manifest and the API docs (`/admin/api-docs` and its OpenAPI JSON) are available only to admins, and to a demo account the admin has granted `api_docs:read`.
  - Granting and revoking happen on an admin page and are audited (`admin.permission_granted`, `admin.permission_revoked`).
  - Everyone else gets `404`, the same as for a page that doesn't exist.
  - The manifest is loaded only in server code (`server-only`), so it never ships in the browser bundle.
  - Each docs view is audited (`api_docs.viewed`).

### 12.5 Rate limiting
Two layers: Vercel's firewall at the CDN edge (§12.8) for broad abuse, and app-level limits in Upstash Redis for specific actions. Every limit returns `429` with a `Retry-After` header.

| Action | Limit (starting values) | Keyed by |
|---|---|---|
| All `/api/*` traffic | 100 requests / 60 s | IP, at the Vercel firewall |
| Login | Clerk account lockout: 5 failed attempts → locked for 1 hour (Clerk default is 10; set to its minimum, 5) | account, at Clerk |
| Account creation | Clerk bot check (Cloudflare Turnstile) on every sign-up, plus an alert on sign-up spikes (§12.7) | at Clerk |
| Mutations (favourites, save/share/delete comparison) | 30 / min | user |
| Public API reads not served from the CDN cache | 120 / min | IP |
| Analyst questions | 5 / min burst, plus daily quota (20, demo 10) | user |
| New telemetry fetches | 5 / hour per visitor, 30 / hour global | user or IP |
| Data export | 3 / day | user |
| Account deletion attempts | 3 / hour | user |

- **Audit logging of hits:** each limit hit is written to `audit_log`, but only once per key per window rather than once per request. This keeps a flood from turning into a database flood and saves Upstash commands.
- **Command budget:** CDN-cached public pages never reach a function, so they don't count against any app limit or cost Upstash commands.
- **Limit of using Clerk:** sign-in and sign-up requests go from the browser straight to Clerk, so our own rate limiter and the Vercel firewall never see them. Login and sign-up protection is therefore Clerk's lockout and bot check, set in the Clerk dashboard. This is documented in the Phase 0 security design.

### 12.6 Account deletion and data export
- **Delete account** (`DELETE /api/account`):
  - **Re-authentication:** the user must confirm their identity again within the last 5 minutes, using Clerk's step-up check (reverification). Phase 0 confirms it is on the free plan. If it isn't, the server requires a sign-in that is less than 5 minutes old.
  - **One transaction** deletes the user and everything they own in our database: favourites, saved comparisons (their share links stop working) and analyst conversations.
  - **After the transaction:**
    - The user's Redis keys are deleted (quotas, rate-limit counters, per-user cache entries).
    - The user is deleted in Clerk through the Backend API, which also ends all their sessions.
  - **Deletion that starts in Clerk** (from the Clerk dashboard, or a `user.deleted` webhook for any reason) runs the same clean-up. The clean-up is idempotent, so running it twice is safe.
  - **Clerk's own self-delete button** is turned off, so there is one path users take.
  - **Not deleted:** F1 data and cached telemetry, which aren't personal data. `jobs` rows don't store who requested them.
  - **Audit log rows are kept for security history but de-identified:**
    - The user ID is replaced with a salted one-way hash.
    - Email and IP fields are cleared.
    - The `account.delete` event itself is recorded the same way.
  - **Backups:** Neon's point-in-time restore window keeps old data for a short time. The privacy page states this window; confirm its length in Phase 0.
- **Download my data** (`GET /api/account/export`): a JSON file of everything stored about the user: their Clerk profile (email, name, linked sign-in providers) fetched from the Backend API, favourites, saved comparisons, analyst conversations and their own audit events. Rate-limited and audited.
- **Tests:**
  - After deletion, a test queries every table and Redis key pattern that references users and expects zero rows for that user.
  - Export contains every one of those tables.

### 12.7 Logging, audit and monitoring
- **App logs:**
  - Structured JSON logs (`pino` in Next.js, `structlog` in the worker).
  - Every request logs request ID, route, method, status, latency, user ID or `anonymous`, and IP.
  - **Redaction list:** passwords, tokens, cookies, authorisation headers, API keys and request bodies are never logged.
  - The request ID is passed on to queued jobs and analyst tool calls, so one action can be traced end to end.
  - Vercel keeps web logs; the worker logs to Docker with rotation on the Pi.
- **`audit_log` table (append-only):**
  - Columns: `id`, `occurred_at`, `actor_user_id` (nullable), `actor_ip`, `user_agent`, `action`, `target_type`, `target_id`, `outcome` (`success` / `denied` / `failure`), `request_id`, `metadata` (JSON, never secrets).
  - App roles can only `INSERT`. No role used by the app can `UPDATE` or `DELETE` it, except the de-identification on account deletion, which runs as a narrow, separate grant.
  - Retention is 180 days, purged by `app_maintenance`.
- **Audited actions:**
  - **Auth:** recorded from Clerk webhooks. The event names below are confirmed against Clerk's Event Catalog in Phase 0:
    - `auth.signup` (`user.created`)
    - `auth.login.success` (`session.created`)
    - `auth.logout` (`session.ended` / `session.removed`)
    - `auth.sessions_revoked` (`session.revoked`)
    - `auth.profile_changed` (`user.updated`)
  - **Gap — failed logins:** Clerk doesn't send failed sign-in attempts as webhooks, and its free plan keeps application logs for only 1 day. So failed logins and lockouts are **not** in our `audit_log`; Clerk enforces the lockout itself. The runbook says: in a suspected incident, check Clerk's dashboard logs within 24 hours.
  - **Account:** `account.delete`, `account.export` (data export), `demo.tamper_reset`.
  - **Limits:** `ratelimit.hit` (which limit), `fetch.cap_hit`, `analyst.quota_hit`.
  - **Access:** `authz.denied` (a user tried to touch a record they don't own), and `validation.rejected` (sampled).
  - **Sharing:** `comparison.share_created`, `comparison.share_deleted`.
  - **Admin:** `admin.*` actions (including `admin.permission_granted` / `admin.permission_revoked`), `api_docs.viewed`, `config.kill_switch_changed`, `demo.reset`.
  - **Webhooks:** `webhook.signature_invalid` (a forged or broken webhook was rejected).
- **Health endpoint** `/api/health`:
  - Reports database, Redis, worker heartbeat age (the worker writes `worker_heartbeats` every minute) and model reachability.
  - Public output is only "ok/degraded"; details require admin.
- **Uptime monitoring:** a free external uptime monitor (e.g. UptimeRobot or Better Stack) checks `/api/health` every 5 minutes. It doesn't depend on the Pi being up.
- **Error tracking:** Sentry free tier for the web app and the worker, with personal data scrubbing on. This is the builder's default; it can be swapped for an equivalent.
- **Alerts:** to email or a Discord webhook. The worker checks these every 5 minutes; the uptime monitor covers the case where the Pi itself is down.
  - More than 10 `authz.denied` events from one user or IP in 10 minutes (probing).
  - Unusual spike in rate-limit hits or sign-ups (from `user.created` webhooks).
  - Any `webhook.signature_invalid` or `demo.tamper_reset`.
  - Clerk emails locked-out users itself. The admin is also emailed when the admin account is locked.
  - More than 3 account deletions in an hour.
  - Worker heartbeat older than 10 minutes.
  - Neon storage or Upstash monthly commands above 80%.
- **Admin security page** (`/admin/security`, admin only):
  - Recent audit events, with filters by action, user, IP and time.
  - Current alert states.
  - The kill switches (§12.8).

### 12.8 DDoS and edge protection (Vercel)
Facts checked against Vercel's docs on 2026-12-14; re-check at deployment.
- **DDoS mitigation:** automatic on all plans, Hobby included. Nothing to configure.
- **Firewall rate limiting:**
  - Vercel's firewall (WAF) has a "Rate Limit" rule action.
  - Hobby allows **1 rate-limit rule per project** (fixed window, 10 s to 10 min, keyed by IP), within 3 custom firewall rules in total, with 1M allowed requests included.
  - Out Lap uses that rule for `/api/*` (100 requests / 60 s per IP to start).
- **Edge Config (now called Global Config):**
  - It is a key-value store read in under a millisecond at the edge, **not** a rate limiter: it can't count requests.
  - Out Lap uses it, read in middleware, for settings that must change instantly without a redeploy:
    - An IP and user-agent blocklist.
    - Kill switches: sign-ups off, analyst off, telemetry fetches off, images off (§4.1), whole-site read-only mode.
  - Hobby: 1 store, 1 MB.
- **The other 2 custom firewall rules:**
  - Block common probe paths (`/.env`, `/wp-admin`, `/.git`).
  - Challenge suspicious traffic on login and sign-up.
- **Bot protection managed ruleset:** turned on, in log mode first, then challenge mode once we know it doesn't block real users.
- **Attack Mode:** an emergency switch, free on all plans. It challenges every visitor for 1, 6 or 24 hours. Documented in the runbook.
- **Deployment step (Phase 1, week of Jan 11):** the developer sets these up in the Vercel dashboard with step-by-step instructions from me:
  1. The firewall rate-limit rule.
  2. The Global Config store and its read token.
  3. The 2 custom rules.
  4. Bot protection.
  5. The Attack Mode runbook.
  6. Clerk production settings: lockout at 5 attempts, bot check on, self-delete off, GitHub-only sign-in for the admin account, webhook endpoint and signing secret.

### 12.9 Supply chain
- **Lockfiles:** committed for npm and Python.
- **Pinned base images:** Docker base images pinned by digest.
- **Dependency checks:** Dependabot alerts and update PRs; `npm audit` and `pip-audit` in CI, failing on high or critical issues.
- **Image scanning:** the worker image is scanned (Trivy) before it is pushed to GHCR.

---

## 13. Quality bar

- Unit tests:
  - Comparison logic: delta time, lap alignment, clean-lap rules, compound pace.
  - Ingestion upserts and re-run safety.
  - Analyst number check.
- API tests for every route handler.
- Security tests:
  - **Authorization matrix:** for every route in the route manifest, anonymous → `401` where login is required. For every owned record, user B reading, updating or deleting user A's record → `404`, and an `authz.denied` audit row is written. Admin routes → `403`/`404` for non-admins.
  - **Validation:** each route's schema rejects wrong types, oversize input, unknown fields and injection-style strings (SQL meta-characters, script tags) with `400`.
  - **Rate limits:** each limit in §12.5 returns `429` with `Retry-After` and writes a `ratelimit.hit` audit row.
  - **Account deletion:** after deletion, zero rows remain for the user in every user-referencing table and Redis key pattern. Audit rows are de-identified.
  - **Data export:** contains every user-owned table.
  - **Audit log:** each audited action writes exactly one row. `app_web` cannot `UPDATE` or `DELETE` `audit_log`.
  - **Database roles:** `app_analyst` cannot write anything or read user tables.
  - **API docs access:** the manifest and API docs return `404` for anonymous users, normal users and a demo account without `api_docs:read`, and `200` for admins and a granted demo account. Revoking the permission blocks access again.
  - **Webhooks:** unsigned, wrongly signed, replayed or out-of-date Clerk webhooks are rejected and audited. A duplicate message is applied only once.
  - **Demo account:** password, email and delete actions are refused server-side for the demo user.
  - **Headers:** security headers are present.
  - **Secrets:** the client bundle contains no secret values.
- Playwright end-to-end tests:
  1. Log in with the demo account, open a race, and see the results and lap chart.
  2. Create a driver comparison, save it, open the share link logged out, and see the same comparison.
  3. Ask the analyst a question with the mock LLM and see the streamed answer, the "Data used" panel and a chart. Also check the offline state.
- GitHub Actions on every pull request.
- A live demo URL with a seeded demo login.
- A short demo video (2–3 minutes).

---

## 14. Approaches considered

### Hosting and data placement
| Option | Trade-off | Decision |
|---|---|---|
| Everything on the Pi (Next.js, Postgres, Redis, worker) behind one Cloudflare Tunnel | Simplest and nothing exposed, but the whole demo depends on home internet, the Pi and an HDD | Rejected |
| **Vercel + Neon + Upstash, Pi runs only the worker** | Demo stays up when the Pi or laptop is off; free-tier storage and command limits need care | **Chosen** |
| Vercel app with Postgres and Redis on the Pi exposed to the internet | Database open to the internet (no fixed Vercel IPs on Hobby), slower pages | Rejected |

### Job queue and caching
| Option | Trade-off | Decision |
|---|---|---|
| Postgres-only queue (job table + notify) | Fewest services; less familiar name on a CV | Rejected |
| **Redis queue + Redis cache, job state in Postgres** | Familiar stack and fast; needs a shared job format between Node and Python and lean command use | **Chosen** |
| Worker as an HTTP service called directly | Simplest, but no retries and jobs can be lost | Rejected |

### API layer
- NestJS or Express as a separate API was considered. **Chosen: Next.js route handlers**, which give one deploy on Vercel and simpler hosting.

### Accounts and auth
- Writing our own auth (Auth.js with email/password and database sessions) was considered first.
- **Chosen by the developer: Clerk.** It provides hosted sign-in, password reset, 60-second session tokens, account lockout and a bot check on sign-up for free.
- Trade-offs:
  - Sign-in traffic bypasses our own rate limiter and audit log, and failed logins are visible only in Clerk's 1-day logs.
  - MFA is paid; the admin gets 2FA through GitHub sign-in instead.
  - Production needs a custom domain.

### Environments
- **Chosen by the developer:** dev (local, everything in Docker Compose), test (hosted, separate resources) and prod.
- A shared database with key prefixes was rejected: it would let a test bug touch prod data.

### Tyre analysis
- Measured tyre wear and fuel-corrected degradation: not possible, because the data isn't public. **Chosen:** compound comparison on clean lap times, with a lap time vs tyre age trend that is explicitly labelled.

### Live data
- **Chosen:** past data first; replay mode (Phase 3) reuses the screens; real live (Phase 4) comes after the 2027 season starts.

---

## 15. Decisions and open questions

### Decided by the developer
- Phase split as in §5, with Phases 2 and 3 pulled forward when possible.
- Features 1, 2, 4, 5, 6, 7 and 8 in; feature 3 becomes compound comparison.
- Hosting on Vercel + Neon + Upstash; the Pi (4 GB, USB HDD, SSD later) runs the worker.
- Core data imported up front for 2023–2026; telemetry and heavy data fetched on demand and stored permanently.
- Redis-based queue and cache (option B).
- Next.js for both UI and API.
- AI: a local laptop model first, through a swappable OpenAI-compatible connection; offline mode with saved examples; a hosted model to be researched later.
- Asking the analyst a question requires login. Its introduction page and example conversations are public.
- Anyone can trigger new telemetry fetches, within hourly caps (§8.3).
- Name: **Out Lap** (the warm-up lap after a pit stop). Chosen after checking GitHub and the app stores: Pit Wall, Lights Out, Undercut, Box Box, Purple Sector and Race Engineer all clash with existing F1 apps or popular repos. Hammer Time was dropped because it is tied to one driver.
- Security requirements (§12):
  - Safer defaults.
  - Logging, monitoring and an `audit_log` table for critical actions.
  - No secrets in the front end.
  - All client input validated.
  - Authorization checked on every record.
  - Rate limits on login, sign-up, API endpoints and analyst questions.
  - Account deletion that removes all of a user's data.
  - Vercel edge protection set up at deployment, with step-by-step instructions.
- Name: **Out Lap** (repo, package and app ID: `outlap`).
- **Accounts and logins are managed by Clerk** (§7.4, §12).
- **Three environments:** prod, test, and dev, which runs everything locally with Docker Compose (§8.6).
- **Images:** driver photos, team logos, team colours and liveries may be used (§4.1).
- **3D circuit and car models**, built with an open-source library in Phase 3, alongside replay (§10).
- **Neon free plan:** 1 GB of storage.
- **Route manifest and API docs:** admins only, plus a demo account the admin grants access to (§12.4).
- **GitHub:** the whole project is managed on GitHub, with tasks in a GitHub Project. Design tasks go in first; Phase 1 tasks are organised once the designs and navigation map are done (§16).
- **graphify** keeps the project's knowledge graph, which is updated after every commit to `main` (§16).
- **Design system comes first in Phase 0.** The developer builds it with a separate design agent, which gets context from the design system brief. Look and feel are decided there, not in this PRD (§6, item 0).

### Calls made in this document (please check)
- Coverage is 2023–2026, all session types.
- Sign-in methods: email/password, GitHub and Google through Clerk, plus a seeded demo account. The admin account signs in through GitHub with 2FA.
- Daily analyst quota (20 per user, 10 for the demo account) and at most 8 tool calls per question.
- The analyst number check and "numbers checked" mark.
- Clean-lap rules and minimum sample sizes for compound comparison (§7.3).
- Telemetry stored per lap as compressed arrays, with a ~600 MB budget and no eviction in Phase 1.
- Postgres holds job state and Redis only delivers jobs; a reaper handles stuck jobs.
- Vercel AI SDK for streaming and tool calls.

- Security specifics:
  - All starting rate-limit values in §12.5, and Clerk lockout set to its minimum of 5 attempts.
  - 180-day audit retention.
  - Audit rows kept but de-identified on account deletion.
  - Row-level security as a second layer.
  - Sentry for errors.
  - Added a "Download my data" export, since `data_export` was listed as an audited action.
  - Demo account tamper reset through the `user.updated` webhook.
  - Clerk's self-delete button turned off; deletion goes through our endpoint, and `user.deleted` webhooks run the same clean-up.
- Images are hotlinked (not re-hosted), with an "images off" kill switch.
- The test environment uses a separate Clerk application, per Clerk's own advice for staging.
- Branch flow: feature → `test` → `main`.
- graphify graph committed to the repo and updated by a GitHub Action on pushes to `main`.

### Open questions for the developer
- **Custom domain for prod:** Clerk's production instance needs your own domain (e.g. `outlap.<something>`, about $10–15 a year). Prod can't use Clerk on a `*.vercel.app` URL. Needed before the Jan 11 deploy week.
- **GitHub repository:** public or private? Public suits a portfolio and gives unlimited free Actions minutes; private hides it until you're ready.

### Left to the builder
- Chart library: must handle ~2,000 points per series smoothly and support shared crosshairs.
- Redis client setup that works with both local Redis and Upstash.
- The exact compressed format for telemetry arrays.
- Neon branches for preview deployments (nice to have).

---

## 16. Ways of working

### 16.1 GitHub
- **Everything on GitHub:** code, docs, CI and tasks live in one GitHub repository, `outlap`.
- **Tasks:** tracked as GitHub issues on a **GitHub Project** board. Every issue has a Phase field (0–4), a Status (Todo / In progress / In review / Done) and an Area (design, web, worker, data, AI, security, infra).
- **Start with design tasks only:** the Project starts with the Phase 0 design tasks. Phase 1 tasks are created and organised once the screen designs and navigation map are approved.
- **Pull requests:**
  - Every change goes through a pull request linked to its issue.
  - CI must pass before merging.
  - Branch flow follows §8.6: feature → `test` → `main`.

### 16.2 Project context with graphify
- **What it is:** graphify keeps a knowledge graph of the project (code, PRD, design docs) in `graphify-out/`, committed to the repo. Any future session, human or AI, can read the important context from it instead of re-reading everything. `GRAPH_REPORT.md` is the plain-language summary.
- **Claude Code integration:** `graphify claude install` adds a graphify section to the project's `CLAUDE.md`, so Claude sessions consult the graph first.
- **Updates after every commit to `main`:**
  - A GitHub Action on push to `main` runs `graphify update` and commits the refreshed `graphify-out/` back with `[skip ci]`.
  - This update re-reads code only and needs no AI model or API key.
- **Doc changes:** changes to docs (PRD, design docs) need graphify's AI extraction, which can't run in CI without an API key. The Action flags them as pending. They are refreshed locally with `/graphify --update` as part of merging the doc change.
