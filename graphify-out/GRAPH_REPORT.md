# Graph Report - F1Analytics  (2026-12-22)

## Corpus Check
- 117 files · ~43,143 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 859 nodes · 1429 edges · 48 communities
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 214 edges (avg confidence: 0.89)
- Token cost: 157,890 total (input and output combined)

## Community Hubs (Navigation)
- Navigation Map Pages
- PRD Core Concepts
- Page Headers and Stat Tiles
- PRD Sections
- Icon Set
- Pickers, Forms and Lap Times
- Accessibility and Navigation
- Project Rules and Security
- Limits, Offline and Examples
- Design Brief Concepts
- Buttons and Clerk Theming
- AI Analyst Chat UI
- Token Build Scripts
- Graphify CI Workflow
- Data Table and Chart Frame
- Design Brief Sections
- Design Principles and Shared Navigation
- Jobs and Feedback Messages
- Tyre Badges and Stints
- Design System Foundations
- Sport Conventions
- Telemetry and Chart States
- Saved Comparisons and Share Links
- Analyst Charts and Number Checks
- Dialogs and Destructive Confirm
- Position Chart and Favourites
- Permissions and Status Pills
- API Docs and Select
- Pace Scatter Spec
- Tooltip and Position Change
- Chart Colour Strategy
- Design Helper Functions
- App Shell Spec
- Event Nav Spec
- Gap Chart Spec
- Chart Guideline Sections
- Driver Chip Spec
- Filter Bar Spec
- Race Event Overlays
- Sheet Spec
- Kill Switch Spec
- Popover Spec
- Logo Set
- Audit Log Table Spec
- Empty State Spec
- Team Badge Spec
- Never Colour Alone
- Compound Bar Spec

## God Nodes (most connected - your core abstractions)
1. `Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` - 35 edges
2. `Accessibility` - 30 edges
3. `DataTable` - 20 edges
4. `Picker` - 20 edges
5. `Sheet` - 19 edges
6. `ChartFrame` - 18 edges
7. `DriverChip` - 17 edges
8. `Button` - 17 edges
9. `Out Lap — Product Requirements Document` - 17 edges
10. `Public Access` - 17 edges

## Surprising Connections (you probably didn't know these)
- `AI analyst` --semantically_similar_to--> `Honest AI`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/design/system/README.md
- `Footer unofficial-project disclaimer` --semantically_similar_to--> `Design rules for screens`  [INFERRED] [semantically similar]
  docs/design/system/components/AppShell.md → CLAUDE.md
- `Append-only audit_log` --conceptually_related_to--> `AuditLogTable`  [INFERRED]
  CLAUDE.md → docs/design/system/components/AuditLogTable.md
- `Rate limits returning 429 with Retry-After` --conceptually_related_to--> `LimitNotice`  [INFERRED]
  CLAUDE.md → docs/design/system/components/LimitNotice.md
- `AI analyst` --conceptually_related_to--> `ChatThread`  [INFERRED]
  CLAUDE.md → docs/design/system/components/ChatThread.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Analyst answer composition** — docs_design_system_components_chatthread_chatthread, docs_design_system_components_toolsteps_toolsteps, docs_design_system_components_inlinechartcard_inlinechartcard, docs_design_system_components_datausedpanel_datausedpanel, docs_design_system_components_numberscheck_numberscheck, docs_design_system_components_chatinput_chatinput [EXTRACTED 1.00]
- **Mutually exclusive view switchers** — docs_design_system_components_tabs_tabs, docs_design_system_components_segmentedcontrol_segmentedcontrol, docs_design_system_components_select_select [EXTRACTED 1.00]
- **Out Lap Chart Family** — docs_design_system_components_chartframe_chartframe, docs_design_system_components_positionchart_positionchart, docs_design_system_components_gapchart_gapchart, docs_design_system_components_laptimechart_laptimechart, docs_design_system_components_telemetrytraces_telemetrytraces, docs_design_system_components_stintstrip_stintstrip, docs_design_system_components_pacescatter_pacescatter, docs_design_system_components_compoundbar_compoundbar [EXTRACTED 1.00]
- **Save and share a comparison flow** — docs_design_navigation_map_driver_comparison_page, docs_design_navigation_map_sign_in_page, docs_design_navigation_map_saved_comparisons_page, docs_design_navigation_map_shared_comparison_page, docs_design_navigation_map_404_not_found_page [EXTRACTED 1.00]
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

## Communities (48 total, 0 thin omitted)

### Community 0 - "Navigation Map Pages"
Cohesion: 0.06
Nodes (77): AI analyst, 404 Not Found Page, 500 Something Went Wrong Page, Access levels, Account Deleted Page, Account Menu, Admin, Admin Access (+69 more)

### Community 1 - "PRD Core Concepts"
Cohesion: 0.06
Nodes (56): Phased delivery plan (0 Design to 4 Live), Admin Components, Analyst Chat Components, Background Job Progress, 503 Temporarily Unavailable Page, Image Credits Page, Read-Only Mode State, Replay Route (+48 more)

### Community 2 - "Page Headers and Stat Tiles"
Cohesion: 0.05
Nodes (36): Accessibility, Anatomy, Breadcrumbs, Responsive, Season > Event > Session path, States, Accessibility, Anatomy (+28 more)

### Community 3 - "PRD Sections"
Cohesion: 0.05
Nodes (37): 10. Phase 2–4 requirements (outline), 11. Non-functional requirements, 13. Quality bar, 14. Approaches considered, 15. Decisions and open questions, 16.1 GitHub, 16.2 Project context with graphify, 16. Ways of working (+29 more)

### Community 4 - "Icon Set"
Cohesion: 0.06
Nodes (36): Alert Circle Icon (exclamation mark in a circle), Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill), Alert Triangle Icon (exclamation mark in a warning triangle), Arrow Down Icon (downward arrow with shaft), Arrow Up Icon (upward arrow with shaft), Line Chart Icon (axes with a rising zigzag line), Check Icon (tick mark), Check Circle Icon (tick in a circle) (+28 more)

### Community 5 - "Pickers, Forms and Lap Times"
Cohesion: 0.06
Nodes (32): Accessibility, Anatomy, Checkbox and radio group, Choice, States, Accessibility, Anatomy, FormField (+24 more)

### Community 6 - "Accessibility and Navigation"
Cohesion: 0.07
Nodes (31): Accessibility, Accessibility Testing Checklist, build-tokens.mjs Contrast Check, Colour independence, Contrast, Contrast Pair Audit, Focus, Graphic pairs (3:1) (+23 more)

### Community 7 - "Project Rules and Security"
Cohesion: 0.08
Nodes (29): Append-only audit_log, Clerk auth with publicMetadata roles, Environments and branch flow (dev/test/prod), Git and GitHub conventions, graphify, graphify knowledge graph rules, Hand-written job queue, Least-privilege DB roles (+21 more)

### Community 8 - "Limits, Offline and Examples"
Cohesion: 0.07
Nodes (28): Accessibility, Anatomy, 500-character limit counter, ChatInput, States, Accessibility, Anatomy, ExampleConversation (+20 more)

### Community 9 - "Design Brief Concepts"
Cohesion: 0.15
Nodes (14): Starter prompt for the design agent, Chart System, Clerk Appearance Mapping, Data Table, Design Tokens, Driver and Team Identity, Out Lap Design System, Position Chart (+6 more)

### Community 10 - "Buttons and Clerk Theming"
Cohesion: 0.11
Nodes (20): Focus Ring, Clerk appearance mapping, Clerk appearance Prop, Clerk Element Overrides, Clerk Variable to Token Mapping, Elements, Example (Next.js), Use Demo Account Button (+12 more)

### Community 11 - "AI Analyst Chat UI"
Cohesion: 0.10
Nodes (22): Accessibility, Anatomy, ChatThread, Responsive, Sentence-chunk live announcements, States, Streaming caret, Accessibility (+14 more)

### Community 12 - "Token Build Scripts"
Cohesion: 0.14
Nodes (17): dt, fails, gfx, row(), textPairs, tj, typemap, val() (+9 more)

### Community 13 - "Graphify CI Workflow"
Cohesion: 0.09
Nodes (21): concurrency, cancel-in-progress, group, jobs, update-graph, name, on, push (+13 more)

### Community 14 - "Data Table and Chart Frame"
Cohesion: 0.11
Nodes (20): Shared Chart Style, Accessibility, Anatomy, Chart crosshair and keyboard navigation, Highlighted line halo, Chart Table toggle, ChartFrame, Responsive (+12 more)

### Community 15 - "Design Brief Sections"
Cohesion: 0.11
Nodes (18): 1. What Out Lap is, 2. Who it's for, 3. What the design system must do, 4.1 Layout and navigation, 4.2 Data display, 4.3 Charts (the core of the product), 4.4 Inputs, 4.5 Feedback and system states (+10 more)

### Community 16 - "Design Principles and Shared Navigation"
Cohesion: 0.15
Nodes (16): Design rules for screens, Active Navigation Item, Footer Links, Shared navigation, Footer unofficial-project disclaimer, Variants, Both themes first-class, Layout and breakpoints (mobile-first, 375px min) (+8 more)

### Community 17 - "Jobs and Feedback Messages"
Cohesion: 0.13
Nodes (15): Telemetry permanent cache, Accessibility, Alert, Anatomy, Variants, Accessibility, Anatomy, Background fetch job (+7 more)

### Community 18 - "Tyre Badges and Stints"
Cohesion: 0.14
Nodes (13): Accessibility, Anatomy, Pit stop shown as gap between segments, Responsive, StintStrip, Gantt-like tyre stint bar per driver, Accessibility, Anatomy (+5 more)

### Community 19 - "Design System Foundations"
Cohesion: 0.13
Nodes (15): Colour, Files in this folder, Iconography, Imagery and placeholders, Later phases (room left, not designed), Layout and breakpoints, Logo, Motion (+7 more)

### Community 20 - "Sport Conventions"
Cohesion: 0.14
Nodes (13): Tyre Edge Outline, Content and sport conventions, Em Dash for Missing Values, Formatting rules, Formatting Rules (OutLap.fmt), Sport conventions, Tabular Figures, Timing Colours (Purple/Green/Yellow) (+5 more)

### Community 21 - "Telemetry and Chart States"
Cohesion: 0.15
Nodes (13): Accessibility, Anatomy, ChartStates, Not enough data message with numbers, Accessibility, Anatomy, Corner markers (T1, T2) and sector boundaries (S1-S3), Responsive (+5 more)

### Community 22 - "Saved Comparisons and Share Links"
Cohesion: 0.15
Nodes (13): Same-height chart placeholders, Accessibility, Anatomy, Copy confirmation in place, CopyLink, States, Accessibility, Anatomy (+5 more)

### Community 23 - "Analyst Charts and Number Checks"
Cohesion: 0.15
Nodes (12): Accessibility, Anatomy, InlineChartCard, Open in Compare link, Tool source line, States, Accessibility, Anatomy (+4 more)

### Community 24 - "Dialogs and Destructive Confirm"
Cohesion: 0.18
Nodes (12): Accessibility, Anatomy, DestructiveConfirm, List of what will be removed, States, Accessibility, Anatomy, Dialog (+4 more)

### Community 25 - "Position Chart and Favourites"
Cohesion: 0.18
Nodes (11): Accessibility, Anatomy, FavouriteDrivers, Star toggle card (aria-pressed), States, Accessibility, Anatomy, Highlight favourites, mute others (+3 more)

### Community 26 - "Permissions and Status Pills"
Cohesion: 0.17
Nodes (12): Accessibility, Anatomy, api_docs permission, Grant/revoke permission, PermissionControl, States, abbr title expansion of status abbreviations, Accessibility (+4 more)

### Community 27 - "API Docs and Select"
Cohesion: 0.18
Nodes (10): Endpoint access rule pill (Public/Login/Admin), Accessibility, Anatomy, ApiDocs, Responsive, Sticky endpoint index, Accessibility, Anatomy (+2 more)

### Community 28 - "Pace Scatter Spec"
Cohesion: 0.18
Nodes (7): Accessibility, Anatomy, PaceScatter, Small multiples beyond 3 compounds, States, Per-compound trend line, Fuel Burn-Off Compound Label

### Community 29 - "Tooltip and Position Change"
Cohesion: 0.18
Nodes (11): Accessibility, Anatomy, Pit-lane start (PL), PositionChange, Variants, Accessibility, Anatomy, States (+3 more)

### Community 30 - "Chart Colour Strategy"
Cohesion: 0.33
Nodes (7): Categorical Palette (cat-1 to cat-8), Chart Rendering Performance Limits, Chart Table View, Dashed Second Driver Convention, Muted Series with Highlighted Favourites, Series Colour Precedence, Team-Colour Rule

### Community 31 - "Design Helper Functions"
Cohesion: 0.33
Nodes (7): best(), contrast(), hexRgb(), lum(), mix(), pad(), rgbHex()

### Community 32 - "App Shell Spec"
Cohesion: 0.22
Nodes (9): Accessibility, Anatomy, AppShell, Primary top navigation, Responsive, Skip to content link, States, The consumer provides (+1 more)

### Community 33 - "Event Nav Spec"
Cohesion: 0.22
Nodes (9): Accessibility, Anatomy, Current event highlight (aria-current), Event search filter, EventNav, Events grouped by month, Responsive, Season picker 2023-2026 (+1 more)

### Community 34 - "Gap Chart Spec"
Cohesion: 0.22
Nodes (8): Accessibility, Anatomy, Gap to leader by lap, GapChart, Interval to car ahead mode, +1 LAP end label, States, Variants

### Community 35 - "Chart Guideline Sections"
Cohesion: 0.25
Nodes (8): Chart guidelines, Chart types, Colour-blind strategy (summary), Colour of series, Shared style, Telling drivers apart without colour, The team-colour rule, Up to 20 series (position chart)

### Community 36 - "Driver Chip Spec"
Cohesion: 0.25
Nodes (8): Accessibility, Anatomy, DriverChip, Initials placeholder on team colour, States, The consumer provides, Variants, Images are optional

### Community 37 - "Filter Bar Spec"
Cohesion: 0.25
Nodes (8): Accessibility, Anatomy, Filter chips (aria-pressed toggles), FilterBar, Filters button opens Sheet below bp-md, Responsive, Result count announcement, States

### Community 38 - "Race Event Overlays"
Cohesion: 0.25
Nodes (6): Accessibility, Anatomy, RaceOverlays, States, Track temperature line (separate small chart, never second y axis), Flag and Race Overlay Conventions

### Community 39 - "Sheet Spec"
Cohesion: 0.25
Nodes (8): Accessibility, Anatomy, Bottom sheet (phone) vs side sheet (desktop, 400px), Modal focus trap with Esc dismiss and focus return, Responsive, Sheet, States, Variants

### Community 40 - "Kill Switch Spec"
Cohesion: 0.29
Nodes (6): Accessibility, Anatomy, KillSwitch, Site-wide kill switches, States, Audited permission actions

### Community 41 - "Popover Spec"
Cohesion: 0.29
Nodes (6): Accessibility, Anatomy, Non-modal anchored panel, Popover, Responsive, States

### Community 42 - "Logo Set"
Cohesion: 0.33
Nodes (6): Out Lap Lockup, Dark Theme (orange lap-arc mark with light wordmark), Out Lap Lockup, Light Theme (burnt-orange lap-arc mark with dark wordmark), Out Lap Mark, Monochrome (near-black open lap arc with start dot), Out Lap Mark, Accent (burnt-orange open lap arc with start dot), Out Lap Mark, On Dark (light-orange open lap arc with start dot), Out Lap Logo Set (open lap arc with start dot)

### Community 43 - "Audit Log Table Spec"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, AuditLogTable, Responsive, States, Local Time with Track Time

### Community 44 - "Empty State Spec"
Cohesion: 0.33
Nodes (5): Accessibility, Anatomy, EmptyState, Single next-step action, Variants

### Community 45 - "Team Badge Spec"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, States, Team logo placeholder (two letters on team colour), TeamBadge, The consumer provides

### Community 46 - "Never Colour Alone"
Cohesion: 0.40
Nodes (5): Alert tone variants (info/success/warning/error), Audit result pill (OK/Denied/Error), Favourite driver row highlight, Teammate dashed marker, Never colour alone

### Community 47 - "Compound Bar Spec"
Cohesion: 0.40
Nodes (5): Accessibility, Anatomy, Median clean-lap delta vs fastest compound, CompoundBar, States

## Ambiguous Edges - Review These
- `DriverChip` → `TyreBadge`  [AMBIGUOUS]
  docs/design/system/components/TyreBadge.md · relation: conceptually_related_to

## Knowledge Gaps
- **138 isolated node(s):** `Keyboard Interaction Map`, `Live Regions and Landmarks`, `Reduced Motion Behaviour`, `Gap to leader by lap`, `Interval to car ahead mode` (+133 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 483 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Out Lap — Product Requirements Document` connect `PRD Sections` to `Navigation Map Pages`, `PRD Core Concepts`, `Project Rules and Security`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Are the 35 inferred relationships involving `Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` (e.g. with `Alert Circle Icon (exclamation mark in a circle)` and `Alert Triangle Icon (exclamation mark in a warning triangle)`) actually correct?**
  _`Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` has 35 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Keyboard Interaction Map`, `Live Regions and Landmarks`, `Reduced Motion Behaviour` to the rest of the system?**
  _138 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Navigation Map Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.06052393857271906 - nodes in this community are weakly interconnected._
- **Why does `Accessibility` connect `Accessibility and Navigation` to `Page Headers and Stat Tiles`, `Pickers, Forms and Lap Times`, `Sheet Spec`, `Limits, Offline and Examples`, `Buttons and Clerk Theming`, `Data Table and Chart Frame`, `Jobs and Feedback Messages`, `Sport Conventions`, `Dialogs and Destructive Confirm`, `Position Chart and Favourites`, `Chart Colour Strategy`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Picker` (e.g. with `Compound Comparison Page` and `Driver Comparison Page`) actually correct?**
  _`Picker` has 4 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `DriverChip` and `TyreBadge`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._