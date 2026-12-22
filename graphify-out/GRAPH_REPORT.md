# Graph Report - F1Analytics  (2026-12-22)

## Corpus Check
- 116 files · ~40,444 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 779 nodes · 1115 edges · 43 communities
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 135 edges (avg confidence: 0.87)
- Token cost: 234,454 input · 0 output

## Community Hubs (Navigation)
- PRD Core Concepts
- Accessibility and Navigation
- Limits, Offline and Shell
- Admin Controls and Sharing
- AI Analyst Chat UI
- Icon Set
- Tyres, Stints and Deltas
- Buttons, Forms and Clerk
- Pickers and Page Headers
- Jobs, Telemetry and Feedback
- Dialogs, Sheets and Popovers
- Design Brief Concepts
- Audit Log and API Docs
- Token Build Scripts
- Graphify CI Workflow
- Project Rules (CLAUDE.md)
- Design Brief Sections
- Design Principles
- Event Nav and Empty States
- Design System Foundations
- Sport Conventions
- PRD Overview Sections
- Position Chart and Favourites
- Pace Scatter Spec
- Tooltip and Position Change
- Chart Colour Strategy
- Chart Frame Spec
- Data Table Spec
- Design Helper Functions
- PRD Security Sections
- Chart Guideline Sections
- Lap Time Chart Spec
- Race Event Overlays
- PRD Approaches Considered
- PRD Architecture Sections
- Logo Set
- Driver Chip Spec
- Team Badge Spec
- PRD Phase 1 Features
- Never Colour Alone
- PRD Decisions
- PRD Goals
- PRD Ways of Working

## God Nodes (most connected - your core abstractions)
1. `Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` - 35 edges
2. `Accessibility` - 30 edges
3. `DataTable` - 20 edges
4. `ChartFrame` - 18 edges
5. `Picker` - 18 edges
6. `Sheet` - 18 edges
7. `Out Lap — Product Requirements Document` - 17 edges
8. `Button` - 17 edges
9. `DriverChip` - 17 edges
10. `Out Lap design system` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Footer unofficial-project disclaimer` --semantically_similar_to--> `Design rules for screens`  [INFERRED] [semantically similar]
  docs/design/system/components/AppShell.md → CLAUDE.md
- `AI analyst` --semantically_similar_to--> `Honest AI`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/design/system/README.md
- `Telemetry permanent cache` --conceptually_related_to--> `JobProgress`  [INFERRED]
  CLAUDE.md → docs/design/system/components/JobProgress.md
- `Rate limits returning 429 with Retry-After` --conceptually_related_to--> `LimitNotice`  [INFERRED]
  CLAUDE.md → docs/design/system/components/LimitNotice.md
- `Append-only audit_log` --conceptually_related_to--> `AuditLogTable`  [INFERRED]
  CLAUDE.md → docs/design/system/components/AuditLogTable.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Analyst answer composition** — docs_design_system_components_chatthread_chatthread, docs_design_system_components_toolsteps_toolsteps, docs_design_system_components_inlinechartcard_inlinechartcard, docs_design_system_components_datausedpanel_datausedpanel, docs_design_system_components_numberscheck_numberscheck, docs_design_system_components_chatinput_chatinput [EXTRACTED 1.00]
- **Mutually exclusive view switchers** — docs_design_system_components_tabs_tabs, docs_design_system_components_segmentedcontrol_segmentedcontrol, docs_design_system_components_select_select [EXTRACTED 1.00]
- **Out Lap Chart Family** — docs_design_system_components_chartframe_chartframe, docs_design_system_components_positionchart_positionchart, docs_design_system_components_gapchart_gapchart, docs_design_system_components_laptimechart_laptimechart, docs_design_system_components_telemetrytraces_telemetrytraces, docs_design_system_components_stintstrip_stintstrip, docs_design_system_components_pacescatter_pacescatter, docs_design_system_components_compoundbar_compoundbar [EXTRACTED 1.00]
- **On-demand telemetry fetch flow** — docs_prd_next_js_app_on_vercel, docs_prd_redis_job_queue_with_postgres_state, docs_prd_python_ingestion_worker, docs_prd_fastf1, docs_prd_on_demand_telemetry_cache [EXTRACTED 1.00]
- **Admin audited controls** — docs_design_system_components_killswitch_killswitch, docs_design_system_components_permissioncontrol_permissioncontrol, docs_design_system_components_auditlogtable_auditlogtable [INFERRED 0.75]
- **Lap-based chart annotations and race events** — docs_design_system_components_raceoverlays_raceoverlays, docs_design_system_components_stintstrip_stintstrip, docs_design_system_components_telemetrytraces_telemetrytraces [INFERRED 0.75]
- **Analyst and fetcher degradation handling** — docs_design_system_components_offlinebanner_offlinebanner, docs_design_system_components_limitnotice_limitnotice, docs_design_system_components_exampleconversation_exampleconversation, docs_design_system_components_jobprogress_jobprogress [INFERRED 0.85]
- **Shared chart system** — docs_design_system_components_chartframe_chartframe, docs_design_system_components_chartstates_chartstates, docs_design_system_components_compoundbar_compoundbar, docs_design_system_components_datatable_datatable [INFERRED 0.85]
- **Images can be switched off safely** — docs_prd_images_and_branding_policy, docs_prd_global_config_kill_switches, docs_design_design_system_brief_image_placeholder_fallback, docs_design_design_system_brief_driver_and_team_identity [INFERRED 0.85]
- **Lap-based race charts** — docs_design_system_components_gapchart_gapchart, docs_design_system_components_laptimechart_laptimechart, docs_design_system_components_positionchart_positionchart, docs_design_system_components_pacescatter_pacescatter, docs_design_system_components_inlinechartcard_inlinechartcard [INFERRED 0.85]
- **Never colour alone implementations** — docs_design_system_readme_never_colour_alone, docs_design_system_components_datatable_favourite_driver_row, docs_design_system_components_driverchip_teammate_dashed_marker, docs_design_system_components_alert_tone_variants, docs_design_system_components_auditlogtable_result_pill [INFERRED 0.85]
- **Non-Colour Cue System** — docs_design_system_readme_never_colour_alone, docs_design_system_charts_colour_blind_strategy, docs_design_system_charts_dashed_second_driver_convention, docs_design_system_components_datatable_favourite_driver_row, docs_design_system_accessibility_tyre_edge_outline, docs_design_system_content_flag_and_race_overlay_conventions [INFERRED 0.85]
- **Tyre compound identity without colour reliance** — docs_design_system_components_tyrebadge_tyrebadge, docs_design_system_components_stintstrip_stintstrip, docs_design_system_components_stattile_stattile [INFERRED 0.85]
- **Layered protection of user records** — docs_prd_record_ownership_authorization, docs_prd_row_level_security, docs_prd_least_privilege_database_roles, docs_prd_route_manifest [INFERRED 0.95]

## Communities (43 total, 0 thin omitted)

### Community 0 - "PRD Core Concepts"
Cohesion: 0.08
Nodes (46): Admin Components, Analyst Chat Components, 3D Circuit View, Account Deletion and Data Export, AI Race Analyst, Analyst Offline Mode, Analyst Tools, Audit Log (+38 more)

### Community 1 - "Accessibility and Navigation"
Cohesion: 0.05
Nodes (39): Accessibility, Accessibility Testing Checklist, build-tokens.mjs Contrast Check, Colour independence, Contrast, Contrast Pair Audit, Focus, Graphic pairs (3:1) (+31 more)

### Community 2 - "Limits, Offline and Shell"
Cohesion: 0.05
Nodes (39): Accessibility, Anatomy, AppShell, Primary top navigation, Responsive, Skip to content link, States, The consumer provides (+31 more)

### Community 3 - "Admin Controls and Sharing"
Cohesion: 0.06
Nodes (36): Same-height chart placeholders, Accessibility, Anatomy, Copy confirmation in place, CopyLink, States, Accessibility, Anatomy (+28 more)

### Community 4 - "AI Analyst Chat UI"
Cohesion: 0.06
Nodes (35): AI analyst, Accessibility, Anatomy, ChatThread, Responsive, Sentence-chunk live announcements, States, Streaming caret (+27 more)

### Community 5 - "Icon Set"
Cohesion: 0.06
Nodes (36): Alert Circle Icon (exclamation mark in a circle), Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill), Alert Triangle Icon (exclamation mark in a warning triangle), Arrow Down Icon (downward arrow with shaft), Arrow Up Icon (upward arrow with shaft), Line Chart Icon (axes with a rising zigzag line), Check Icon (tick mark), Check Circle Icon (tick in a circle) (+28 more)

### Community 6 - "Tyres, Stints and Deltas"
Cohesion: 0.06
Nodes (33): Accessibility, Anatomy, Median clean-lap delta vs fastest compound, CompoundBar, States, Accessibility, Anatomy, dl/dt/dd semantics for label and value (+25 more)

### Community 7 - "Buttons, Forms and Clerk"
Cohesion: 0.07
Nodes (30): Focus Ring, Clerk appearance mapping, Clerk appearance Prop, Clerk Element Overrides, Clerk Variable to Token Mapping, Elements, Example (Next.js), Use Demo Account Button (+22 more)

### Community 8 - "Pickers and Page Headers"
Cohesion: 0.06
Nodes (31): Accessibility, Anatomy, Breadcrumbs, Responsive, Season > Event > Session path, States, Accessibility, Anatomy (+23 more)

### Community 9 - "Jobs, Telemetry and Feedback"
Cohesion: 0.08
Nodes (28): Telemetry permanent cache, Accessibility, Alert, Anatomy, Variants, Accessibility, Anatomy, ChartStates (+20 more)

### Community 10 - "Dialogs, Sheets and Popovers"
Cohesion: 0.08
Nodes (26): Accessibility, Anatomy, DestructiveConfirm, List of what will be removed, States, Accessibility, Anatomy, Dialog (+18 more)

### Community 11 - "Design Brief Concepts"
Cohesion: 0.14
Nodes (15): Starter prompt for the design agent, Background Job Progress, Chart System, Clerk Appearance Mapping, Data Table, Design Tokens, Driver and Team Identity, Out Lap Design System (+7 more)

### Community 12 - "Audit Log and API Docs"
Cohesion: 0.08
Nodes (24): Endpoint access rule pill (Public/Login/Admin), Accessibility, Anatomy, ApiDocs, Responsive, Sticky endpoint index, Accessibility, Anatomy (+16 more)

### Community 13 - "Token Build Scripts"
Cohesion: 0.14
Nodes (17): dt, fails, gfx, row(), textPairs, tj, typemap, val() (+9 more)

### Community 14 - "Graphify CI Workflow"
Cohesion: 0.09
Nodes (21): concurrency, cancel-in-progress, group, jobs, update-graph, name, on, push (+13 more)

### Community 15 - "Project Rules (CLAUDE.md)"
Cohesion: 0.12
Nodes (20): Append-only audit_log, Clerk auth with publicMetadata roles, Environments and branch flow (dev/test/prod), Git and GitHub conventions, graphify, graphify knowledge graph rules, Hand-written job queue, Least-privilege DB roles (+12 more)

### Community 16 - "Design Brief Sections"
Cohesion: 0.11
Nodes (18): 1. What Out Lap is, 2. Who it's for, 3. What the design system must do, 4.1 Layout and navigation, 4.2 Data display, 4.3 Charts (the core of the product), 4.4 Inputs, 4.5 Feedback and system states (+10 more)

### Community 17 - "Design Principles"
Cohesion: 0.16
Nodes (15): Design rules for screens, Footer unofficial-project disclaimer, Variants, Initials placeholder on team colour, Both themes first-class, Layout and breakpoints (mobile-first, 375px min), Brief coverage map (4.1-4.7), Data owns the colour (+7 more)

### Community 18 - "Event Nav and Empty States"
Cohesion: 0.13
Nodes (14): Accessibility, Anatomy, EmptyState, Single next-step action, Variants, Accessibility, Anatomy, Current event highlight (aria-current) (+6 more)

### Community 19 - "Design System Foundations"
Cohesion: 0.13
Nodes (15): Colour, Files in this folder, Iconography, Imagery and placeholders, Later phases (room left, not designed), Layout and breakpoints, Logo, Motion (+7 more)

### Community 20 - "Sport Conventions"
Cohesion: 0.14
Nodes (13): Tyre Edge Outline, Content and sport conventions, Em Dash for Missing Values, Formatting rules, Formatting Rules (OutLap.fmt), Sport conventions, Tabular Figures, Timing Colours (Purple/Green/Yellow) (+5 more)

### Community 21 - "PRD Overview Sections"
Cohesion: 0.15
Nodes (13): 10. Phase 2–4 requirements (outline), 11. Non-functional requirements, 13. Quality bar, 1. Summary, 3. Users and key journeys, 4.1 Images and branding, 4. Data sources, 5. Phases and scope (+5 more)

### Community 22 - "Position Chart and Favourites"
Cohesion: 0.18
Nodes (11): Accessibility, Anatomy, FavouriteDrivers, Star toggle card (aria-pressed), States, Accessibility, Anatomy, Highlight favourites, mute others (+3 more)

### Community 23 - "Pace Scatter Spec"
Cohesion: 0.18
Nodes (7): Accessibility, Anatomy, PaceScatter, Small multiples beyond 3 compounds, States, Per-compound trend line, Fuel Burn-Off Compound Label

### Community 24 - "Tooltip and Position Change"
Cohesion: 0.18
Nodes (11): Accessibility, Anatomy, Pit-lane start (PL), PositionChange, Variants, Accessibility, Anatomy, States (+3 more)

### Community 25 - "Chart Colour Strategy"
Cohesion: 0.33
Nodes (7): Categorical Palette (cat-1 to cat-8), Chart Rendering Performance Limits, Chart Table View, Dashed Second Driver Convention, Muted Series with Highlighted Favourites, Series Colour Precedence, Team-Colour Rule

### Community 26 - "Chart Frame Spec"
Cohesion: 0.20
Nodes (10): Shared Chart Style, Accessibility, Anatomy, Chart crosshair and keyboard navigation, Highlighted line halo, ChartFrame, Responsive, Sizes and spacing (+2 more)

### Community 27 - "Data Table Spec"
Cohesion: 0.20
Nodes (10): Chart Table toggle, Accessibility, Anatomy, DataTable, Responsive, Results table columns, States, Right-aligned tabular number columns (+2 more)

### Community 28 - "Design Helper Functions"
Cohesion: 0.33
Nodes (7): best(), contrast(), hexRgb(), lum(), mix(), pad(), rgbHex()

### Community 29 - "PRD Security Sections"
Cohesion: 0.20
Nodes (10): 12.1 Secure defaults, 12.2 Secrets, 12.3 Input validation and injection, 12.4 Authorization (most important), 12.5 Rate limiting, 12.6 Account deletion and data export, 12.7 Logging, audit and monitoring, 12.8 DDoS and edge protection (Vercel) (+2 more)

### Community 30 - "Chart Guideline Sections"
Cohesion: 0.25
Nodes (8): Chart guidelines, Chart types, Colour-blind strategy (summary), Colour of series, Shared style, Telling drivers apart without colour, The team-colour rule, Up to 20 series (position chart)

### Community 31 - "Lap Time Chart Spec"
Cohesion: 0.25
Nodes (7): Accessibility, Anatomy, Driver B dashed convention, Lap selection drives telemetry, LapTimeChart, 107% window y-axis clipping, States

### Community 32 - "Race Event Overlays"
Cohesion: 0.25
Nodes (6): Accessibility, Anatomy, RaceOverlays, States, Track temperature line (separate small chart, never second y axis), Flag and Race Overlay Conventions

### Community 33 - "PRD Approaches Considered"
Cohesion: 0.25
Nodes (8): 14. Approaches considered, Accounts and auth, API layer, Environments, Hosting and data placement, Job queue and caching, Live data, Tyre analysis

### Community 34 - "PRD Architecture Sections"
Cohesion: 0.29
Nodes (7): 8.1 Components, 8.2 Ingestion, 8.3 On-demand telemetry (the permanent cache), 8.4 Caching layers, 8.5 Free-tier budgets to watch, 8.6 Environments, 8. Architecture

### Community 35 - "Logo Set"
Cohesion: 0.33
Nodes (6): Out Lap Lockup, Dark Theme (orange lap-arc mark with light wordmark), Out Lap Lockup, Light Theme (burnt-orange lap-arc mark with dark wordmark), Out Lap Mark, Monochrome (near-black open lap arc with start dot), Out Lap Mark, Accent (burnt-orange open lap arc with start dot), Out Lap Mark, On Dark (light-orange open lap arc with start dot), Out Lap Logo Set (open lap arc with start dot)

### Community 36 - "Driver Chip Spec"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, DriverChip, States, The consumer provides, Variants

### Community 37 - "Team Badge Spec"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, States, Team logo placeholder (two letters on team colour), TeamBadge, The consumer provides

### Community 38 - "PRD Phase 1 Features"
Cohesion: 0.33
Nodes (6): 7.1 Session pages, 7.2 Driver comparison, 7.3 Compound comparison (replaces "tyre wear"), 7.4 Accounts, favourites and sharing, 7.5 AI race analyst, 7. Feature requirements — Phase 1

### Community 39 - "Never Colour Alone"
Cohesion: 0.40
Nodes (5): Alert tone variants (info/success/warning/error), Audit result pill (OK/Denied/Error), Favourite driver row highlight, Teammate dashed marker, Never colour alone

### Community 40 - "PRD Decisions"
Cohesion: 0.40
Nodes (5): 15. Decisions and open questions, Calls made in this document (please check), Decided by the developer, Left to the builder, Open questions for the developer

### Community 41 - "PRD Goals"
Cohesion: 0.50
Nodes (4): 2. Goals, non-goals, anti-goals, Anti-goals (failure even if it "works"), Goals, Non-goals (Phase 1)

### Community 42 - "PRD Ways of Working"
Cohesion: 0.67
Nodes (3): 16.1 GitHub, 16.2 Project context with graphify, 16. Ways of working

## Ambiguous Edges - Review These
- `DriverChip` → `TyreBadge`  [AMBIGUOUS]
  docs/design/system/components/TyreBadge.md · relation: conceptually_related_to

## Knowledge Gaps
- **145 isolated node(s):** `Supply Chain Checks`, `Reduced Motion Behaviour`, `Tabular Figures`, `Formatting Rules (OutLap.fmt)`, `Timing Colours (Purple/Green/Yellow)` (+140 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 498 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Account Deletion and Data Export` connect `PRD Core Concepts` to `Dialogs, Sheets and Popovers`, `Project Rules (CLAUDE.md)`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Are the 35 inferred relationships involving `Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` (e.g. with `Alert Circle Icon (exclamation mark in a circle)` and `Alert Triangle Icon (exclamation mark in a warning triangle)`) actually correct?**
  _`Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` has 35 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Supply Chain Checks`, `Reduced Motion Behaviour`, `Tabular Figures` to the rest of the system?**
  _145 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PRD Core Concepts` be split into smaller, more focused modules?**
  _Cohesion score 0.08020050125313283 - nodes in this community are weakly interconnected._
- **Why does `Out Lap — Product Requirements Document` connect `PRD Overview Sections` to `PRD Core Concepts`, `PRD Approaches Considered`, `PRD Architecture Sections`, `PRD Phase 1 Features`, `PRD Decisions`, `PRD Goals`, `PRD Ways of Working`, `PRD Security Sections`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Picker` (e.g. with `LapTimeChart` and `Skeleton`) actually correct?**
  _`Picker` has 2 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `DriverChip` and `TyreBadge`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._