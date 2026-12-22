# Navigation map

- **Status:** Draft for review
- **Issue:** [#1](https://github.com/ryanmlk/outlap/issues/1)
- **Based on:** [PRD](../PRD.md) §3, §6, §7 and §12, and the [design system](system/README.md)

Every page in Phase 1, how a user reaches it, how they get back, and who can open it. The screen designs (#3–#11) and the route manifest (#13) build on this.

API routes, the Clerk webhook and `/api/health` are not pages, so they are left to the route manifest.

## Access levels

These are the same names the route manifest uses.

| Level | Who can open the page | Anyone else gets |
|---|---|---|
| **public** | Everyone | – |
| **user** | Any signed-in user, including the demo account | Sent to `/sign-in`, then back to the page they asked for |
| **owner** | Only the user who owns the record | Signed out: sent to `/sign-in`. Signed in: the 404 page |
| **admin** | The admin | The 404 page, signed in or not |
| **`api_docs:read`** | The admin, or a demo account the admin has granted it to | The 404 page, signed in or not |

Admin pages never redirect to sign-in, because a redirect would reveal that the page exists. An admin who is signed out signs in first, then opens the page.

## Overview

### Exploring data

```mermaid
flowchart LR
  Home["Home<br/>/"] --> Season["Season<br/>/seasons/2026"]
  Home --> Session
  Season --> Event["Event<br/>/seasons/2026/italian-grand-prix"]
  Event --> Session["Session<br/>…/italian-grand-prix/race"]
  Event -->|whole weekend| Compounds["Compound comparison<br/>/compounds"]
  Session -->|one session| Compounds
  Session -->|two drivers| Compare["Driver comparison<br/>/compare"]
  Compare -->|save and share| Shared["Shared comparison<br/>/c/slug"]
  Shared -->|open in Compare| Compare
```

### Signing in, account and admin

```mermaid
flowchart LR
  Any["Any page"] -->|Sign in| SignIn["Sign in<br/>/sign-in"]
  SignIn <--> SignUp["Sign up<br/>/sign-up"]
  SignIn -->|back to where they were| Any
  Any -->|top nav| Analyst["Analyst<br/>/analyst"]
  Analyst -->|signed out| SignIn
  Analyst -->|signed in| Conversation["Past conversation<br/>/analyst/id"]
  Analyst --> Example["Example conversation<br/>/analyst/examples/slug"]
  Any -->|account menu| Account["Profile<br/>/account"]
  Account --- Favourites["Favourites<br/>/account/favourites"]
  Account --- Saved["Saved comparisons<br/>/account/comparisons"]
  Account --- Data["Your data<br/>/account/data"]
  Data -->|delete account| Deleted["Account deleted<br/>/account-deleted"]
  Any -->|admin only| Security["Security<br/>/admin/security"]
  Security --- Permissions["Permissions<br/>/admin/permissions"]
  Security --- Docs["API docs<br/>/admin/api-docs"]
```

## Pages

The top navigation, account button and footer are on every page, so the tables list only the other ways in. "Back" is the on-page route up. The browser's back button always works too, because every view has its own URL.

### Explore

| Page | Path | Access | Ways in | Back |
|---|---|---|---|---|
| Home | `/` | public | Logo, from any page | – |
| Season | `/seasons/[year]` | public | "Sessions" in the top nav; Home; the season picker | Logo to Home |
| Event | `/seasons/[year]/[event]` | public | Season list; Home (latest event); the event rail on other event pages | Breadcrumb to Season |
| Session | `/seasons/[year]/[event]/[session]` | public | Event page; session tabs; Home (latest event, favourite drivers' results) | Breadcrumb to Event or Season |
| Driver comparison | `/compare` | public | "Compare" in the top nav; a session page; a saved comparison; a shared comparison | Link to the chosen session |
| Compound comparison | `/compounds` | public | "Compounds" in the top nav; an event page (whole weekend); a session page (one session) | Link to the chosen event or session |
| Shared comparison | `/c/[slug]` | public | A share link sent by someone; "Copy link" on a saved comparison | Link to the session; "Open in Compare" |

- `/seasons` redirects to the newest season that has data.
- Results, lap chart, gap chart, stints and pit stops are sections of the one session page, not separate pages. #5 decides their layout.
- Session names in the URL: `fp1`, `fp2`, `fp3`, `sprint-shootout` (2023), `sprint-qualifying` (2024 on), `sprint`, `qualifying`, `race`.

### Analyst

| Page | Path | Access | Ways in | Back |
|---|---|---|---|---|
| Analyst | `/analyst` | public; asking a question needs **user** | "Analyst" in the top nav; Home; back from sign-in | Logo to Home |
| Past conversation | `/analyst/[id]` | owner | The list of the user's last 20 conversations on the analyst page | Link to the analyst page |
| Example conversation | `/analyst/examples/[slug]` | public | Example cards on the analyst page: always when signed out; when signed in, if it is offline or the thread is empty | Link to the analyst page; when signed out, also "Sign in" |

- **Signed out:** `/analyst` is an introduction. It shows the example conversations and a "Sign in to ask a question" button in place of the question box. It never calls the model.
- **Signed in:** the same path shows the question box, the user's past conversations and the daily quota.
- The button leads to `/sign-in`, where a recruiter can choose "Use demo account". They then return to `/analyst`, or to the example they were reading.
- Example conversations are read-only, labelled as AI-generated and show their "Data used" panel. They hold no user data.

### Sign-in and account

| Page | Path | Access | Ways in | Back |
|---|---|---|---|---|
| Sign in | `/sign-in` | public | "Sign in" in the top nav; any page or action that needs login; Sign up | Returns to the page they came from |
| Sign up | `/sign-up` | public | Sign in | Link to Sign in; then as Sign in |
| Profile | `/account` | user | Account menu | Tabs; logo to Home |
| Favourites | `/account/favourites` | user | Account menu; account tabs; "Edit favourites" on Home | Tabs; logo to Home |
| Saved comparisons | `/account/comparisons` | user | Account menu; account tabs; the confirmation after saving | Tabs; logo to Home |
| Your data | `/account/data` | user | Account tabs | Tabs; logo to Home |
| Account deleted | `/account-deleted` | public | Shown once the account is deleted | Link to Home |

- Password reset, email verification and the GitHub and Google return steps are Clerk steps inside `/sign-in` and `/sign-up`, not pages of ours.
- Your data holds "Download my data" and "Delete my account". Identity is confirmed again in a dialog, not on a separate page.
- The three account tabs that list a user's own records show only that user's records.

### Admin

| Page | Path | Access | Ways in | Back |
|---|---|---|---|---|
| Security | `/admin/security` | admin | "Admin" in the top nav; admin tabs | Tabs; logo to Home |
| Permissions | `/admin/permissions` | admin | Admin tabs | Tabs; logo to Home |
| API docs | `/admin/api-docs` | `api_docs:read` | Admin tabs; the account menu, for a granted demo account | Admin: tabs. Demo account: logo to Home |

- `/admin` redirects the admin to `/admin/security`, and is a 404 for everyone else.
- The security page holds the audit log, alerts and kill switches.
- A granted demo account sees only the API docs, with no admin tabs and no "Admin" link.

### Information

| Page | Path | Access | Ways in | Back |
|---|---|---|---|---|
| Image credits | `/credits` | public | Footer | Logo to Home |
| Privacy | `/privacy` | public | Footer; Sign up; Your data | Logo to Home |

### Error pages

Error pages are public and have no path of their own. They appear at the address the user asked for, so refreshing tries it again.

There is one page per error code. Only the message and the ways out change with the situation.

| Page | Situation | Message | Ways out |
|---|---|---|---|
| **404 Not found** | An unknown address, a season, event or session that doesn't exist, or a page or record the user may not see | "Page not found" | Home; newest season |
| | A `/c/…` link that was deleted or never existed | "This comparison doesn't exist or is no longer shared" | Home; Compare |
| **429 Too many requests** | The visitor passed the page-read limit (PRD §12.5) | How long to wait | "Try again" |
| **500 Something went wrong** | An unexpected error in one page | "Something went wrong" | "Try again"; Home |
| | An error in the app frame itself, so the page shows without the top nav | "Out Lap couldn't load" | "Reload"; Home |
| **503 Temporarily unavailable** | The database can't be reached. Pages already cached still open | "Out Lap is temporarily unavailable" | "Try again"; Home |
| **403 Access blocked** | The visitor's IP or browser is on the blocklist (PRD §12.8) | Plain message with no reason given | None |

- The 404 message never hints that something exists. A page the user may not see gets the same message as an unknown address, and a deleted share link gets the same message as one that never existed.
- The 500 and 503 pages show a request ID to quote in a bug report. No error page shows technical details.
- A signed-out visitor on a page that needs login goes to `/sign-in`, not to an error page.
- Every error page keeps the unofficial-project disclaimer.

These problems are shown inside the page instead, so the rest of it keeps working:

| Problem | Where it shows |
|---|---|
| Invalid or incomplete choices in a `/compare` or `/compounds` address | The pickers, with a message |
| One chart or table fails to load | In place of that chart or table, with "Try again" |
| Analyst offline, question limit, fetch limit | See States that change navigation |
| Sign-in or sign-up fails, or an account is locked | Inside Clerk's form |

## Shared navigation

| Element | Contents |
|---|---|
| Top nav | Logo (Home), Sessions, Compare, Compounds, Analyst, Admin (admin only), theme toggle, account button |
| Account button, signed out | "Sign in" |
| Account menu, signed in | Profile, Favourites, Saved comparisons, API docs (only a demo account with `api_docs:read`), Sign out |
| Footer | Unofficial-project disclaimer, Image credits, Privacy, GitHub repo |
| Phone (below `bp-md`) | Top nav links move into a menu sheet. Logo, theme toggle and account button stay visible |

The active item in the top nav:

| Item | Active on |
|---|---|
| Sessions | `/seasons/…` |
| Compare | `/compare`, `/c/…` |
| Compounds | `/compounds` |
| Analyst | `/analyst…` |
| Admin | `/admin/…` |

## Flows

### Choosing what to compare

The choices live in the URL, so a comparison can be refreshed, bookmarked and returned to after signing in. Parameter names are examples; #13 sets the final ones.

- From a session page, `/compare` opens with that session filled in: `/compare?session=2026/italian-grand-prix/race&a=LEC&b=NOR`. With no laps given, it uses each driver's fastest valid lap.
- From the top nav, `/compare` and `/compounds` open with nothing chosen and show the pickers.
- `/compounds` takes either one session or a whole event.

### Saving and sharing

1. On `/compare`, the user chooses "Save comparison". If they are signed out, they go to `/sign-in` and come back to the same comparison, where they choose Save again.
2. The comparison appears in Saved comparisons. Opening it goes to `/compare` with the saved choices filled in.
3. Sharing creates a `/c/[slug]` link, which anyone can open without signing in. The page is read-only.
4. "Open in Compare" on a shared page starts a separate, editable copy of the choices. It never changes the owner's version.
5. When the owner deletes it, the link shows the 404 page with the message "This comparison doesn't exist or is no longer shared". A link that never existed shows the same message.

Only driver comparisons can be saved, as PRD §7.4 describes.

### Signing in

- After sign-in, the user returns to the page they were on or asked for. With nowhere to return to, they go to Home.
- The return address must be a path inside Out Lap. Anything else is ignored.
- A signed-in user who opens `/sign-in` or `/sign-up` goes to Home.
- "Use demo account" is a button on the sign-in page and follows the same rules.
- Signing out leads to Home.

### Demo account

It uses the same pages as any user, except that Profile hides the password and email changes and Your data hides "Delete my account".

## States that change navigation

| State | What the user sees |
|---|---|
| Analyst offline, or switched off by the admin | `/analyst` still opens, with a banner and the example conversations. When signed out, the sign-in button stays |
| Daily question limit reached | `/analyst` and past conversations still open; the question box is disabled |
| Telemetry not stored, fetch limit reached, or fetches switched off | `/compare` still opens with lap times; only the telemetry area shows the message |
| Sign-ups switched off | `/sign-up` still opens and says sign-ups are closed, with a link to Sign in |
| Site in read-only mode | Every page still opens; saving, sharing and editing are disabled |
| Upcoming event or session with no data | The page still opens with an empty state; its session tabs are disabled |

## Room for later phases

These are not built in Phase 1. They are listed so today's paths don't get in their way.

| Feature | Where it goes |
|---|---|
| Track map (Phase 2) | A section of `/compare` |
| Undercut check and race summary (Phase 2) | Sections of the session page |
| Teammate head-to-head (Phase 2) | `/seasons/[year]/teammates`, so no event may use the name `teammates` |
| Replay and 3D circuit (Phase 3) | `/seasons/[year]/[event]/[session]/replay` |
| Live (Phase 4) | The session page of the session being run |

## PRD coverage

| PRD | Pages |
|---|---|
| §3 journey 1, browse a race | Home, Season, Event, Session |
| §3 journey 2, compare two drivers | Session, Driver comparison |
| §3 journey 3, compare compounds | Event or Session, Compound comparison |
| §3 journey 4, save and share | Driver comparison, Saved comparisons, Shared comparison |
| §3 journeys 5 and 6, analyst online and offline | Analyst, Past conversation, Example conversation |
| §6 screens: Home; season and event; session; both comparisons | Explore pages |
| §6 screens: analyst chat | Analyst pages |
| §6 screens: login, account, shared view | Sign-in and account pages, Shared comparison |
| §6 screens: security, API docs, permissions | Admin pages |
| §6 screens: information and error pages | Image credits, Privacy, Account deleted, Error pages |

## Decided

- **Analyst has a public introduction** (2026-12-22). Signed-out visitors see the example conversations and a sign-in button, so recruiters can see how the analyst works before using the demo account. Asking a question still needs login.
- **Driver and compound comparison are public** (2026-12-22). Only saving a comparison needs login.
- **Home, Image credits, Privacy and Account deleted are public**, and added to the list in PRD §12.1 (2026-12-22).
- **Out Lap has its own error pages, one per error code** (2026-12-22). The message changes with the situation, as listed under Error pages.
