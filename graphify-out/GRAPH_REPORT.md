# Graph Report - F1Analytics  (2026-12-21)

## Corpus Check
- 116 files · ~35,057 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 753 nodes · 1067 edges · 49 communities (48 shown, 1 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.88)
- Token cost: 368,492 input · 0 output

## Community Hubs (Navigation)
- PRD Core Concepts
- Navigation and Data Tabs
- Job, Limit and Offline States
- AI Analyst Chat UI
- Icon Set
- Driver and Team Identity
- Admin, Filters and Forms
- Tyre Compounds and Stats
- App Shell and Overlays
- Telemetry and Time Deltas
- Token Build Scripts
- Graphify CI Workflow
- Design Brief Sections
- Accessibility and Contrast
- Page Header and Breadcrumbs
- Design System Foundations
- Design Principles
- Sport Conventions and Colours
- PRD Overview Sections
- Chart Frame and Pace Scatter
- Data Table Rules
- Race Event Overlays
- Kill Switches and Toggles
- Design Helper Functions
- PRD Security Sections
- Keyboard Interaction
- Chart Colour Strategy
- Copy Link and Live Regions
- Chart Guideline Sections
- Position Chart Spec
- PRD Approaches Considered
- Chart Frame Spec
- Dialog Spec
- PRD Architecture Sections
- Logo Set
- Clerk Theming
- Button Spec
- Destructive Confirmation
- Saved Comparison Cards
- PRD Phase 1 Features
- Graphify Usage Rules
- Stint Strip Spec
- Text Input Spec
- PRD Decisions
- Clerk Mapping Sections
- Content Guide Sections
- PRD Goals
- Contrast Pairs
- PRD Ways of Working

## God Nodes (most connected - your core abstractions)
1. `Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` - 35 edges
2. `Accessibility` - 31 edges
3. `Out Lap — Product Requirements Document` - 17 edges
4. `DriverChip` - 17 edges
5. `Sheet` - 17 edges
6. `RaceOverlays` - 17 edges
7. `Picker` - 16 edges
8. `Out Lap design system` - 15 edges
9. `SegmentedControl` - 14 edges
10. `Tooltip` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Cited Cell Underline` --semantically_similar_to--> `NumbersCheck`  [INFERRED] [semantically similar]
  docs/design/system/components/DataUsedPanel.md → docs/design/system/components/NumbersCheck.md
- `graphify query-first rule` --conceptually_related_to--> `graphify Knowledge Graph`  [INFERRED]
  CLAUDE.md → docs/PRD.md
- `graphify update after code changes` --conceptually_related_to--> `graphify Knowledge Graph`  [INFERRED]
  CLAUDE.md → docs/PRD.md
- `Favourite Driver Row` --semantically_similar_to--> `Muted Series with Highlighted Favourites`  [INFERRED] [semantically similar]
  docs/design/system/components/DataTable.md → docs/design/system/charts.md
- `Picker` --conceptually_related_to--> `Skeleton`  [INFERRED]
  docs/design/system/components/Picker.md → docs/design/system/components/Skeleton.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Analyst Answer Composition** — docs_design_system_components_chatthread, docs_design_system_components_toolsteps_toolsteps, docs_design_system_components_inlinechartcard_inlinechartcard, docs_design_system_components_datausedpanel, docs_design_system_components_numberscheck_numberscheck, docs_design_system_content_ai_generated_label [EXTRACTED 1.00]
- **Out Lap Chart Family** — docs_design_system_components_chartframe, docs_design_system_components_positionchart_positionchart, docs_design_system_components_gapchart_gapchart, docs_design_system_components_laptimechart_laptimechart, docs_design_system_components_telemetrytraces_telemetrytraces, docs_design_system_components_stintstrip_stintstrip, docs_design_system_components_pacescatter_pacescatter, docs_design_system_components_compoundbar [EXTRACTED 1.00]
- **On-demand telemetry fetch flow** — docs_prd_next_js_app_on_vercel, docs_prd_redis_job_queue_with_postgres_state, docs_prd_python_ingestion_worker, docs_prd_fastf1, docs_prd_on_demand_telemetry_cache [EXTRACTED 1.00]
- **Analyst usage and step limits** — docs_design_system_components_quotaindicator_daily_question_quota, docs_design_system_components_limitnotice_limitnotice, docs_design_system_components_toolsteps_tool_call_cap [INFERRED 0.65]
- **Analyst answer grounding** — docs_design_system_components_inlinechartcard_inlinechartcard, docs_design_system_components_numberscheck_numberscheck, docs_design_system_components_exampleconversation_exampleconversation [INFERRED 0.85]
- **Degraded or limited service messaging** — docs_design_system_components_offlinebanner_offlinebanner, docs_design_system_components_limitnotice_limitnotice, docs_design_system_components_jobprogress_jobprogress, docs_design_system_components_killswitch_killswitch [INFERRED 0.85]
- **Images can be switched off safely** — docs_prd_images_and_branding_policy, docs_prd_global_config_kill_switches, docs_design_design_system_brief_image_placeholder_fallback, docs_design_design_system_brief_driver_and_team_identity [INFERRED 0.85]
- **Components that become a Sheet on small screens** — docs_design_system_components_dialog_dialog, docs_design_system_components_eventnav_eventnav, docs_design_system_components_filterbar_filterbar, docs_design_system_components_picker_picker, docs_design_system_components_popover_popover [INFERRED 0.85]
- **Non-Colour Cue System** — docs_design_system_readme_never_colour_alone, docs_design_system_charts_colour_blind_strategy, docs_design_system_charts_dashed_second_driver_convention, docs_design_system_components_datatable_favourite_driver_row, docs_design_system_accessibility_tyre_edge_outline, docs_design_system_content_flag_and_race_overlay_conventions [INFERRED 0.85]
- **Meaning never carried by colour alone** — docs_design_system_components_positionchart_favourite_driver_highlighting, docs_design_system_components_raceoverlays_virtual_safety_car_overlay, docs_design_system_components_stintstrip_tyre_compound_segments, docs_design_system_components_tyrebadge_tyre_compound_ring, docs_design_system_components_timedelta_timing_colours, docs_design_system_components_telemetrytraces_delta_time_trace, docs_design_system_components_segmentedcontrol_radiogroup_keyboard_pattern [INFERRED 0.95]
- **Race overlay marks** — docs_design_system_components_raceoverlays_safety_car_overlay, docs_design_system_components_raceoverlays_virtual_safety_car_overlay, docs_design_system_components_raceoverlays_red_flag_overlay, docs_design_system_components_raceoverlays_yellow_flag_marker, docs_design_system_components_raceoverlays_rain_overlay [INFERRED 0.95]
- **Layered protection of user records** — docs_prd_record_ownership_authorization, docs_prd_row_level_security, docs_prd_least_privilege_database_roles, docs_prd_route_manifest [INFERRED 0.95]

## Communities (49 total, 1 thin omitted)

### Community 0 - "PRD Core Concepts"
Cohesion: 0.06
Nodes (60): Starter prompt for the design agent, Admin Components, Analyst Chat Components, Background Job Progress, Chart System, Clerk Appearance Mapping, Data Table, Design Tokens (+52 more)

### Community 1 - "Navigation and Data Tabs"
Cohesion: 0.05
Nodes (43): Accessibility, Anatomy, EmptyState, Upcoming session empty state, Variants, Accessibility, Anatomy, EventNav (+35 more)

### Community 2 - "Job, Limit and Offline States"
Cohesion: 0.05
Nodes (39): Accessibility, Alert, Anatomy, Variants, 500-Character Question Limit, Accessibility, Anatomy, ChatInput (+31 more)

### Community 3 - "AI Analyst Chat UI"
Cohesion: 0.07
Nodes (34): Accessibility, Analyst Answer Structure, Anatomy, ChatThread, Responsive, Sentence-Chunk Announcements, States, Streamed Analyst Answer (+26 more)

### Community 4 - "Icon Set"
Cohesion: 0.06
Nodes (36): Alert Circle Icon (exclamation mark in a circle), Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill), Alert Triangle Icon (exclamation mark in a warning triangle), Arrow Down Icon (downward arrow with shaft), Arrow Up Icon (upward arrow with shaft), Line Chart Icon (axes with a rising zigzag line), Check Icon (tick mark), Check Circle Icon (tick in a circle) (+28 more)

### Community 5 - "Driver and Team Identity"
Cohesion: 0.06
Nodes (32): Accessibility, Anatomy, DriverChip, States, The consumer provides, Variants, Accessibility, Anatomy (+24 more)

### Community 6 - "Admin, Filters and Forms"
Cohesion: 0.06
Nodes (32): Accessibility, Anatomy, API Endpoint Block, ApiDocs, Responsive, Accessibility, Anatomy, Audit Log Filters and Pagination (+24 more)

### Community 7 - "Tyre Compounds and Stats"
Cohesion: 0.06
Nodes (32): Accessibility, Anatomy, ChartStates, Not Enough Data State, Same-Size Chart Loading State, Accessibility, Anatomy, CompoundBar (+24 more)

### Community 8 - "App Shell and Overlays"
Cohesion: 0.08
Nodes (24): Focus Ring, Accessibility, Anatomy, AppShell, Primary Navigation, Responsive, Skip to Content Link, States (+16 more)

### Community 9 - "Telemetry and Time Deltas"
Cohesion: 0.09
Nodes (20): Accessibility, Anatomy, PositionChange, Variants, Accessibility, Anatomy, Corner and Sector Markers, Delta-Time Trace (+12 more)

### Community 10 - "Token Build Scripts"
Cohesion: 0.14
Nodes (17): dt, fails, gfx, row(), textPairs, tj, typemap, val() (+9 more)

### Community 11 - "Graphify CI Workflow"
Cohesion: 0.09
Nodes (21): concurrency, cancel-in-progress, group, jobs, update-graph, name, on, push (+13 more)

### Community 12 - "Design Brief Sections"
Cohesion: 0.11
Nodes (18): 1. What Out Lap is, 2. Who it's for, 3. What the design system must do, 4.1 Layout and navigation, 4.2 Data display, 4.3 Charts (the core of the product), 4.4 Inputs, 4.5 Feedback and system states (+10 more)

### Community 13 - "Accessibility and Contrast"
Cohesion: 0.16
Nodes (16): Accessibility, Accessibility Testing Checklist, build-tokens.mjs Contrast Check, Colour independence, Contrast Pair Audit, Focus, Keyboard, Reduced motion (+8 more)

### Community 14 - "Page Header and Breadcrumbs"
Cohesion: 0.14
Nodes (12): Accessibility, Anatomy, Breadcrumbs, Responsive, Season › Event › Session Path, States, Accessibility, Anatomy (+4 more)

### Community 15 - "Design System Foundations"
Cohesion: 0.14
Nodes (14): Colour, Files in this folder, Imagery and placeholders, Later phases (room left, not designed), Layout and breakpoints, Logo, Motion, Out Lap design system (+6 more)

### Community 16 - "Design Principles"
Cohesion: 0.19
Nodes (9): Reduced Motion Behaviour, Button Variants, Cited Cell Underline, Tabular Figures, Iconography, Inter and JetBrains Mono Typography, Motion Tokens and Reduced Motion, Out Lap Logo (+1 more)

### Community 17 - "Sport Conventions and Colours"
Cohesion: 0.21
Nodes (11): Tyre Edge Outline, Footer Disclaimer, Flag and Race Overlay Conventions, Formatting Rules (OutLap.fmt), Timing Colours (Purple/Green/Yellow), Tyre Compound Colours, UI Wording Conventions, Unofficial Fan Project Disclaimer (+3 more)

### Community 18 - "PRD Overview Sections"
Cohesion: 0.15
Nodes (13): 10. Phase 2–4 requirements (outline), 11. Non-functional requirements, 13. Quality bar, 1. Summary, 3. Users and key journeys, 4.1 Images and branding, 4. Data sources, 5. Phases and scope (+5 more)

### Community 19 - "Chart Frame and Pace Scatter"
Cohesion: 0.20
Nodes (9): Chart Rendering Performance Limits, Shared Chart Style, Highlighted Line Halo, Accessibility, Anatomy, Lap-time trend by tyre age, PaceScatter, States (+1 more)

### Community 20 - "Data Table Rules"
Cohesion: 0.17
Nodes (10): Alert Tones, Accessibility, Anatomy, DataTable, Favourite Driver Row, Responsive, States, Sticky First Column Responsive Table (+2 more)

### Community 21 - "Race Event Overlays"
Cohesion: 0.18
Nodes (11): Accessibility, Anatomy, Race Events Toggle, RaceOverlays, Rain Overlay, Red Flag Overlay, Safety Car Overlay, States (+3 more)

### Community 22 - "Kill Switches and Toggles"
Cohesion: 0.20
Nodes (10): Accessibility, Anatomy, Audit log of every switch change, KillSwitch, States, Accessibility, Anatomy, Immediate-Apply Switch (+2 more)

### Community 23 - "Design Helper Functions"
Cohesion: 0.33
Nodes (7): best(), contrast(), hexRgb(), lum(), mix(), pad(), rgbHex()

### Community 24 - "PRD Security Sections"
Cohesion: 0.20
Nodes (10): 12.1 Secure defaults, 12.2 Secrets, 12.3 Input validation and injection, 12.4 Authorization (most important), 12.5 Rate limiting, 12.6 Account deletion and data export, 12.7 Logging, audit and monitoring, 12.8 DDoS and edge protection (Vercel) (+2 more)

### Community 25 - "Keyboard Interaction"
Cohesion: 0.22
Nodes (8): Keyboard Interaction Map, Chart Crosshair and Tooltip, Accessibility, Anatomy, Choice, Native Choice Inputs, States, Sortable Columns

### Community 26 - "Chart Colour Strategy"
Cohesion: 0.39
Nodes (6): Categorical Palette (cat-1 to cat-8), Chart Table View, Dashed Second Driver Convention, Muted Series with Highlighted Favourites, Series Colour Precedence, Team-Colour Rule

### Community 27 - "Copy Link and Live Regions"
Cohesion: 0.25
Nodes (7): Live Regions and Landmarks, Button Loading State, Accessibility, Anatomy, Copied Confirmation, CopyLink, States

### Community 28 - "Chart Guideline Sections"
Cohesion: 0.25
Nodes (8): Chart guidelines, Chart types, Colour-blind strategy (summary), Colour of series, Shared style, Telling drivers apart without colour, The team-colour rule, Up to 20 series (position chart)

### Community 29 - "Position Chart Spec"
Cohesion: 0.25
Nodes (7): Accessibility, Anatomy, Direct End Labels, PositionChart, Positions Table View, Responsive, States

### Community 30 - "PRD Approaches Considered"
Cohesion: 0.25
Nodes (8): 14. Approaches considered, Accounts and auth, API layer, Environments, Hosting and data placement, Job queue and caching, Live data, Tyre analysis

### Community 31 - "Chart Frame Spec"
Cohesion: 0.29
Nodes (7): Accessibility, Anatomy, ChartFrame, Responsive, Sizes and spacing, States, Variants

### Community 32 - "Dialog Spec"
Cohesion: 0.29
Nodes (6): Accessibility, Anatomy, Dialog, Responsive, States, Variants

### Community 33 - "PRD Architecture Sections"
Cohesion: 0.29
Nodes (7): 8.1 Components, 8.2 Ingestion, 8.3 On-demand telemetry (the permanent cache), 8.4 Caching layers, 8.5 Free-tier budgets to watch, 8.6 Environments, 8. Architecture

### Community 34 - "Logo Set"
Cohesion: 0.33
Nodes (6): Out Lap Lockup, Dark Theme (orange lap-arc mark with light wordmark), Out Lap Lockup, Light Theme (burnt-orange lap-arc mark with dark wordmark), Out Lap Mark, Monochrome (near-black open lap arc with start dot), Out Lap Mark, Accent (burnt-orange open lap arc with start dot), Out Lap Mark, On Dark (light-orange open lap arc with start dot), Out Lap Logo Set (open lap arc with start dot)

### Community 35 - "Clerk Theming"
Cohesion: 0.60
Nodes (4): Clerk appearance Prop, Clerk Element Overrides, Clerk Variable to Token Mapping, Use Demo Account Button

### Community 36 - "Button Spec"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, Button, Sizes and spacing, States, Variants

### Community 37 - "Destructive Confirmation"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, DestructiveConfirm, Identity re-verification through Clerk, States, Typed confirmation phrase

### Community 38 - "Saved Comparison Cards"
Cohesion: 0.33
Nodes (6): Accessibility, Anatomy, Comparison Share Status, Responsive, SavedComparisonCard, States

### Community 39 - "PRD Phase 1 Features"
Cohesion: 0.33
Nodes (6): 7.1 Session pages, 7.2 Driver comparison, 7.3 Compound comparison (replaces "tyre wear"), 7.4 Accounts, favourites and sharing, 7.5 AI race analyst, 7. Feature requirements — Phase 1

### Community 41 - "Stint Strip Spec"
Cohesion: 0.40
Nodes (5): Accessibility, Anatomy, Pit Stop Gap, Responsive, StintStrip

### Community 42 - "Text Input Spec"
Cohesion: 0.40
Nodes (5): Accessibility, Anatomy, Live Search Field, States, TextInput

### Community 43 - "PRD Decisions"
Cohesion: 0.40
Nodes (5): 15. Decisions and open questions, Calls made in this document (please check), Decided by the developer, Left to the builder, Open questions for the developer

### Community 44 - "Clerk Mapping Sections"
Cohesion: 0.50
Nodes (4): Clerk appearance mapping, Elements, Example (Next.js), Variables

### Community 45 - "Content Guide Sections"
Cohesion: 0.50
Nodes (4): Content and sport conventions, Formatting rules, Sport conventions, Words

### Community 46 - "PRD Goals"
Cohesion: 0.50
Nodes (4): 2. Goals, non-goals, anti-goals, Anti-goals (failure even if it "works"), Goals, Non-goals (Phase 1)

### Community 47 - "Contrast Pairs"
Cohesion: 0.67
Nodes (3): Contrast, Graphic pairs (3:1), Text pairs

### Community 48 - "PRD Ways of Working"
Cohesion: 0.67
Nodes (3): 16.1 GitHub, 16.2 Project context with graphify, 16. Ways of working

## Knowledge Gaps
- **94 isolated node(s):** `Supply Chain Checks`, `Out Lap Logo`, `API Endpoint Block`, `Season › Event › Session Path`, `Typed confirmation phrase` (+89 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 441 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Accessibility` connect `Accessibility and Contrast` to `Dialog Spec`, `Navigation and Data Tabs`, `Job, Limit and Offline States`, `Driver and Team Identity`, `App Shell and Overlays`, `Page Header and Breadcrumbs`, `Contrast Pairs`, `Design Principles`, `Sport Conventions and Colours`, `Data Table Rules`, `Keyboard Interaction`, `Chart Colour Strategy`, `Copy Link and Live Regions`, `Position Chart Spec`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 35 inferred relationships involving `Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` (e.g. with `Alert Circle Icon (exclamation mark in a circle)` and `Alert Triangle Icon (exclamation mark in a warning triangle)`) actually correct?**
  _`Out Lap Icon Set (24px grid, 1.75 rounded stroke, no fill)` has 35 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Supply Chain Checks`, `Out Lap Logo`, `API Endpoint Block` to the rest of the system?**
  _94 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PRD Core Concepts` be split into smaller, more focused modules?**
  _Cohesion score 0.05540499849442939 - nodes in this community are weakly interconnected._
- **Why does `Sheet` connect `App Shell and Overlays` to `Dialog Spec`, `Navigation and Data Tabs`, `Driver and Team Identity`, `Admin, Filters and Forms`, `Accessibility and Contrast`, `Design Principles`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Navigation and Data Tabs` be split into smaller, more focused modules?**
  _Cohesion score 0.048625792811839326 - nodes in this community are weakly interconnected._
- **Why does `DriverChip` connect `Driver and Team Identity` to `Job, Limit and Offline States`, `Saved Comparison Cards`, `Tyre Compounds and Stats`, `Stint Strip Spec`, `Data Table Rules`, `Chart Colour Strategy`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._