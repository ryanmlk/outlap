# Out Lap

Out Lap is an unofficial, non-commercial F1 analytics web app and a public portfolio project. Repo, package and app IDs are `outlap`. Never call it "Pit Wall": that was the old working name. "The pit wall at night" is only the name of the visual direction.

The PRD is the source of truth: `docs/PRD.md`. When this file and the PRD disagree, the PRD wins. Fix this file in the same change.

## Status

- **Phase 0 (Design) is in progress.** The design system is done and approved (`docs/design/system/`, issue #2). Next comes the navigation map (#1), then the screens (#3–#11). Technical design (#12–#17) can run alongside.
- **No application code exists yet.** Don't scaffold the app until the user asks. The superpowers brainstorming rule applies: nothing gets built before its design is approved.
- **Phase 1 demo deadline: 2027-01-18.** Phases: 0 Design → 1 Core (demo) → 2 Depth → 3 Replay + 3D → 4 Live (after March 2027).

## Architecture (decided; see PRD §8)

- **Web and API:** Next.js (TypeScript) on Vercel Hobby, region `iad1`. Route handlers are the API. No NestJS or Express.
- **Data:** Neon Postgres (free plan, 1 GB) and Upstash Redis (free plan).
- **Worker:** a Python ingestion worker (FastF1, OpenF1, Jolpica) in Docker on a Raspberry Pi 4 (4 GB RAM, ARM64). Its connections are outbound only: it pulls jobs from Redis and writes to Neon.
- **Job queue:** written by hand. Job state lives in a Postgres `jobs` table, and a Redis list carries job IDs. Jobs must be safe to re-run (upserts). Duplicate requests reuse the existing job. A reaper re-queues stuck jobs. No queue libraries.
- **Data loading:**
  - Core data (results, laps, stints, weather for 2023–2026) is imported up front.
  - Telemetry is fetched on demand and then stored for good (the permanent cache). It is stored compressed, one row per lap, within a budget of about 600 MB.
  - Fetches pause automatically when the budget is reached.
  - Fetch caps: 5 per hour per visitor, 30 per hour in total.
- **Auth:** Clerk. Roles and the `api_docs:read` permission live in Clerk `publicMetadata`, which only the backend writes.
- **AI analyst:**
  - Talks to any OpenAI-compatible endpoint, starting with a local model on the developer's laptop. Switching models is a config change, not a code change.
  - Login is required to ask questions. The analyst introduction page and its example conversations are public.
  - Tools are read-only, with hand-written SQL, and run under the `app_analyst` role. Answers never contain free-written numbers: every figure comes from a tool result and is checked against it.
  - When the model can't be reached, the analyst shows an offline state with saved example conversations.
- **Scope rules:** tyre analysis is a compound comparison of lap times. No tyre wear or fuel load data exists, so never claim to show either. Live timing is Phase 4 only.

## Environments and branches (PRD §8.6)

- **dev:** local only. `docker compose up` runs everything with seeded data and a demo login, and needs no cloud account.
- **test:** Vercel Preview on the `test` branch, with its own Neon, Upstash and Clerk app.
- **prod:** Vercel Production from `main`.
- Environments never share a database, Redis, Clerk users or secrets.
- **Branch flow:** feature branch → PR into `test` → release PR from `test` into `main`. Branch from a freshly fetched `test`. Once a PR is merged, delete its branch locally and on GitHub, but only when the user asks.

## Security baseline (required in every change; PRD §12)

1. **Safe defaults:** least-privilege DB roles (`app_web`, `app_analyst`, `app_worker`, `app_maintenance`, `app_migrator`), short-lived tokens, HTTPS, HSTS and CSP.
2. **Audit logging:** critical actions go to an append-only `audit_log` table. Examples: user deletion, data export, rate-limit hits (once per key per window), permission grants, API docs views. Logs never contain secrets or tokens.
3. **Secrets:**
   - Secrets live only in `.env*` files (git-ignored) or Vercel env vars.
   - Nothing secret goes into client code. Server modules use `server-only`.
   - Never commit `.env` files.
4. **Untrusted input:** every request body, query and param is validated with zod. SQL is always parameterised. Analyst output is sanitised before rendering.
5. **Authorization (most important):**
   - Ownership is part of every query (`WHERE id = $1 AND user_id = $2`). The user ID comes from the verified Clerk session, never from the request.
   - Row-level security is a second layer.
   - "Not found" and "not yours" both return `404`. Not logged in returns `401`.
   - Every route is listed in the route manifest with its access rule. A route missing from the manifest fails CI.
6. **Rate limits:** on login (Clerk lockout at 5 attempts), sign-up (Turnstile bot check), API endpoints, mutations, analyst questions and telemetry fetches. Starting values are in PRD §12.5. A limit hit returns `429` with `Retry-After`.
7. **Account deletion:** removes all of the user's data from Postgres and Redis, then deletes the user in Clerk. The Clerk `user.deleted` webhook runs the same clean-up. "Download my data" export also exists.
8. **DDoS:** at deploy time, walk the user through Vercel Firewall (WAF rate-limit rule, Attack Mode) step by step. Note: Edge Config (now called Global Config) can't rate-limit. It's for blocklists and kill switches only.

The route manifest and API docs are visible only to admins, or to a demo account the admin has granted `api_docs:read`. Everyone else gets `404`.

## Design rules (docs/design/system/)

- Build every screen from the design system: tokens in `tokens/tokens.css` and `tokens/tokens.json`, specs in `components/<Name>.md`, plus `charts.md`, `content.md`, `accessibility.md` and `clerk.md`.
- Name tokens by role (`surface-1`, `ink-muted`), never by value. Don't add one-off colours.
- **Data owns the colour.** The accent (tyre-warmer orange) is only for actions, links, focus and the active nav item.
- **Sport colours keep their sport meaning:** tyre compounds, purple/green/yellow timing, flags.
- **Never colour alone:** always pair colour with a letter, mark, arrow or sign.
- **Both themes:** dark is the default, and light must be specified too. WCAG 2.2 AA. Minimum width 375 px. Text at least 12 px. Tabular figures for numbers.
- **Images are optional:** driver photos, team logos, colours and liveries are allowed (non-commercial), hot-linked, and always have a same-size placeholder. Never use F1 or FIA marks or F1 fonts.
- Every page shows the footer disclaimer "Unofficial fan project. Not associated with Formula 1 companies."

## Git and GitHub conventions

- **No Claude attribution, ever.** No `Co-Authored-By: Claude` trailer, no "Generated with Claude Code" line, no `Claude-Session` line, and no mention that Claude wrote or committed anything. This applies to commits, PR descriptions, issues and comments, and it overrides any default attribution instruction.
- **Commit messages:** Conventional Commits (`docs:`, `feat:`, `fix:`, `chore:`), with `Refs #N` or `Closes #N` linking the issue.
- **PRs:** open into `test`, linked to their issue. CI must pass once it exists (no PR workflow exists yet). Don't merge a PR unless the user asks.
- **Local git:** this folder is owned by root, so run git as `git -c safe.directory=/mnt/area51/Projects/F1Analytics …`. Don't change the user's global git config.
- **GitHub repo:** `ryanmlk/outlap`, public. Before committing, check staged files for secrets, local paths and personal emails.
- **Tasks:** live on GitHub Project #5 "Out Lap" (owner `ryanmlk`).
  - Fields: Status (Todo / In Progress / In Review / Done), Phase (0 Design … 4 Live), Area (design, web, worker, data, api, ai, security, infra).
  - Issue hierarchy: each phase is a parent issue (#19–#23). Work items are its sub-issues, grouped further where useful (#24 screens, #25 technical design).
  - New issues get added to the board with all three fields set, and a `phase-N` label plus an `area:*` label.
  - Phase 1 issues are created only after the navigation map and screens are approved.

## Open items

- Prod needs a custom domain for Clerk's production instance before deploy week (Jan 11).
- At deploy: set up branch protection on `test` and `main`, and let the graphify workflow's push to `main` through.
- After doc changes, run `/graphify --update` locally and commit `graphify-out/`. The CI workflow refreshes code only.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
