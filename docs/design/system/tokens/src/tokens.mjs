// Out Lap tokens — single source. [name, dark, light, usage]
export const colors = [
 // Surfaces
 ['bg','#0b0d10','#f5f6f8','Page background behind every surface.'],
 ['surface-1','#14171c','#ffffff','Default surface: cards, tables, chart plots, nav bar.'],
 ['surface-2','#1b1f25','#f0f2f5','Raised or hovered surface: row hover, input fields, segmented-control track.'],
 ['surface-3','#252a32','#e3e7ec','Selected or pressed surface: selected row, pressed button, active list item.'],
 ['surface-overlay','#20252c','#ffffff','Menus, popovers, dialogs and sheets (paired with shadow tokens).'],
 ['tooltip-bg','#e9edf2','#1b1f25','Tooltip and chart-tooltip background (inverted against the theme).'],
 ['tooltip-ink','#12151a','#eef1f5','Text on tooltip-bg.'],
 ['line','#262b33','#e1e5ea','Hairline dividers, table row rules, card borders. Decorative only: never the sole edge of a control.'],
 ['line-strong','#68717e','#7f8792','Control borders (inputs, checkboxes, outline buttons). 3:1 against surface-1 and surface-2.'],
 // Text
 ['ink','#eef1f5','#12151a','Primary text and numbers on bg and every surface.'],
 ['ink-muted','#a9b1bc','#4a525d','Secondary text: subtitles, column headers, help text. AA on every surface.'],
 ['ink-subtle','#8f98a4','#5b636e','Tertiary text: axis labels, timestamps, placeholders. AA on bg, surface-1, surface-2.'],
 ['ink-disabled','#5b636e','#9aa1ab','Disabled labels only (exempt from contrast; never for information).'],
 ['ink-inverse','#12151a','#ffffff','Text on ink-coloured fills.'],
 // Brand accent (UI chrome only — never a data colour)
 ['accent','#fb923c','#c2410c','Brand “tyre-warmer” orange: primary buttons, active nav marker, links. Never used to encode data.'],
 ['accent-hover','#fdba74','#9a3412','Hover/pressed state of accent fills and links.'],
 ['accent-ink','#1a0d05','#ffffff','Text and icons on an accent fill.'],
 ['accent-soft','#3a2314','#fff1e6','Tinted background for selected nav items and the brand callout.'],
 ['accent-soft-ink','#fdba74','#9a3412','Text on accent-soft.'],
 ['focus','#fdba74','#c2410c','Keyboard focus ring: 2px solid with a 2px bg-coloured gap. 3:1 against every surface.'],
 // Feedback
 ['info','#7cb4ff','#1d4ed8','Info text/icon on info-bg or any surface.'],
 ['info-bg','#13243d','#eaf1ff','Info alert and toast background.'],
 ['info-border','#2b4c7e','#a9c4f5','Info alert border.'],
 ['success','#5fd08b','#15803d','Success text/icon (e.g. “Link copied”, “Numbers checked”).'],
 ['success-bg','#10291c','#e8f6ee','Success alert background.'],
 ['success-border','#23593a','#9ed4b2','Success alert border.'],
 ['warning','#f5c451','#8a5a00','Warning text/icon (limits, stale data).'],
 ['warning-bg','#2e2410','#fdf5e1','Warning alert background.'],
 ['warning-border','#6b5419','#e6c977','Warning alert border.'],
 ['danger','#ff8a8a','#b91c1c','Error and destructive text/icon; destructive button fill in light theme.'],
 ['danger-bg','#3a1617','#fdecec','Error alert background.'],
 ['danger-border','#7a2e30','#f0a8a8','Error alert border and invalid field border.'],
 ['danger-fill','#e5484d','#b91c1c','Destructive button fill.'],
 ['danger-fill-ink','#16080a','#ffffff','Text on danger-fill.'],
 // Tyres (sport convention)
 ['tyre-soft','#ff4d4d','#f43f3f','Soft compound (red). Always shown with the letter S.'],
 ['tyre-medium','#ffd12e','#e8b400','Medium compound (yellow). Always with the letter M.'],
 ['tyre-hard','#f2f4f7','#ffffff','Hard compound (white). Always with the letter H and tyre-edge outline.'],
 ['tyre-edge','#9aa1ab','#5b636e','1px outline on light tyre fills (hard in both themes, medium in light) so they stay visible against light surfaces.'],
 ['tyre-inter','#3ec55a','#1f9a3a','Intermediate compound (green). Always with the letter I.'],
 ['tyre-wet','#3d8bff','#2f7cf6','Full wet compound (blue). Always with the letter W.'],
 ['tyre-unknown','#8f98a4','#8a929d','Unknown or test compound. Letter “?”.'],
 // Timing (sport convention)
 ['timing-overall','#c084fc','#7e22ce','Purple: fastest of anyone (overall best) — text colour, always with the ◆ mark.'],
 ['timing-overall-bg','#2b1840','#f4ebfd','Cell tint behind an overall-best time.'],
 ['timing-personal','#4ade80','#166534','Green: driver’s personal best — text colour, always with the ● mark.'],
 ['timing-personal-bg','#0f2a1a','#e7f6ed','Cell tint behind a personal-best time.'],
 ['timing-slower','#facc15','#8a5a00','Yellow: slower than personal best (sector times only).'],
 // Track status (sport convention)
 ['flag-green','#22c55e','#15803d','Green flag / track clear.'],
 ['flag-yellow','#facc15','#a16207','Yellow and double-yellow flag markers.'],
 ['flag-red','#ef4444','#b91c1c','Red flag: session stopped.'],
 ['flag-blue','#60a5fa','#1d4ed8','Blue flag markers.'],
 ['flag-sc','#f59e0b','#b45309','Safety Car label and band edge.'],
 ['flag-vsc','#fbbf24','#92400e','Virtual Safety Car label and hatched band edge.'],
 ['overlay-sc','rgba(245, 158, 11, 0.16)','rgba(217, 119, 6, 0.14)','Safety Car shaded band on lap-based charts (solid).'],
 ['overlay-vsc','rgba(251, 191, 36, 0.10)','rgba(217, 119, 6, 0.08)','Virtual Safety Car band (paired with a 45° hatch so it differs from SC without colour).'],
 ['overlay-red','rgba(239, 68, 68, 0.18)','rgba(220, 38, 38, 0.12)','Red-flag band.'],
 ['overlay-rain','rgba(96, 165, 250, 0.14)','rgba(37, 99, 235, 0.10)','Rain strip/band from weather data.'],
 // Deltas and position change (colour-blind safe pair: blue / rose)
 ['delta-gain','{position-gain}','{position-gain}','Faster lap or sector delta: the same green as position-gain. Always with the “−” sign.'],
 ['delta-loss','#fb7185','#be123c','Slower delta and places lost. Always with the “+” sign or ▼ and the number.'],
 ['position-gain','#5fd08b','#166534','Places gained: green ▲ with the number (▲2). Paired with delta-loss ▼ for places lost.'],
 ['delta-neutral','{ink-subtle}','{ink-subtle}','No change (●, “0”).'],
 // Chart chrome
 ['chart-bg','{surface-1}','{surface-1}','Plot background.'],
 ['chart-grid','#20252c','#eceff3','Gridlines: recessive, 1px.'],
 ['chart-axis','#3a414b','#c3c9d1','Axis baseline and ticks.'],
 ['chart-label','{ink-subtle}','{ink-subtle}','Axis tick labels and annotations.'],
 ['chart-crosshair','#c4cad3','#3a414b','Crosshair line shared across stacked telemetry traces.'],
 ['chart-muted','#4a525d','#c3c8cf','Non-highlighted series in the 20-driver position chart.'],
 ['cat-1','#338ced','#257de0','Categorical slot 1 (blue) — only for non-team, non-tyre series.'],
 ['cat-2','#e76624','#f47230','Categorical slot 2 (orange).'],
 ['cat-3','#00a888','#00b894','Categorical slot 3 (aqua).'],
 ['cat-4','#d28e05','#f2a600','Categorical slot 4 (yellow).'],
 ['cat-5','#e24d8b','#ee7fac','Categorical slot 5 (magenta).'],
 ['cat-6','#0aac23','#008a17','Categorical slot 6 (green).'],
 ['cat-7','#9887ef','#6a4ce2','Categorical slot 7 (violet).'],
 ['cat-8','#eb6263','#ec4647','Categorical slot 8 (red).'],
];
export const fonts = {
  families: { sans: '"Inter", "Inter Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', mono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace' },
};
export const typeGroups = [
 {name:'Display & headings', family:'sans', styles:[
  {name:'display',fontSize:'32px',lineHeight:'36px',fontWeight:700,letterSpacing:'-0.02em',usage:'Page hero, event name on the session header.',sample:'Italian Grand Prix'},
  {name:'heading-1',fontSize:'24px',lineHeight:'30px',fontWeight:650,letterSpacing:'-0.015em',usage:'Page title.',sample:'Race results'},
  {name:'heading-2',fontSize:'20px',lineHeight:'26px',fontWeight:650,letterSpacing:'-0.01em',usage:'Section title (chart card, table card).',sample:'Gap to leader'},
  {name:'heading-3',fontSize:'16px',lineHeight:'22px',fontWeight:600,usage:'Card title, dialog title.',sample:'Tyre stints'},
 ]},
 {name:'Text', family:'sans', styles:[
  {name:'body-lg',fontSize:'16px',lineHeight:'24px',fontWeight:400,usage:'Analyst answers and long-form text.',sample:'Leclerc lost three places in the second stint.'},
  {name:'body',fontSize:'14px',lineHeight:'20px',fontWeight:400,usage:'Default UI text, table cells, form fields.',sample:'Pick two drivers to compare.'},
  {name:'body-strong',fontSize:'14px',lineHeight:'20px',fontWeight:600,usage:'Emphasis in UI text, button labels.',sample:'Compare drivers'},
  {name:'body-sm',fontSize:'13px',lineHeight:'18px',fontWeight:400,usage:'Compact tables, help text, legends.',sample:'Clean laps only'},
  {name:'caption',fontSize:'12px',lineHeight:'16px',fontWeight:500,usage:'Axis labels, chip text, timestamps. Minimum size for any text.',sample:'Track 41 °C'},
  {name:'overline',fontSize:'11px',lineHeight:'16px',fontWeight:650,letterSpacing:'0.08em',usage:'Uppercase labels: column groups, “LAP 23 / 57”, status pills.',sample:'LAP 23 / 57'},
 ]},
 {name:'Data (tabular figures)', family:'sans', styles:[
  {name:'data',fontSize:'14px',lineHeight:'20px',fontWeight:500,usage:'Lap times, gaps, positions in tables. Always font-variant-numeric: tabular-nums.',sample:'1:23.456  +0.412'},
  {name:'data-sm',fontSize:'12px',lineHeight:'16px',fontWeight:500,usage:'Dense tables on phone, tooltip values.',sample:'28.914'},
  {name:'data-lg',fontSize:'28px',lineHeight:'32px',fontWeight:650,letterSpacing:'-0.01em',usage:'Stat tile headline number.',sample:'1:21.046'},
  {name:'driver-code',fontSize:'13px',lineHeight:'16px',fontWeight:700,letterSpacing:'0.04em',usage:'Three-letter driver codes (LEC, VER).',sample:'LEC'},
 ]},
 {name:'Code', family:'mono', styles:[
  {name:'code',fontSize:'13px',lineHeight:'20px',fontWeight:400,usage:'API docs, tool-call inputs in the Data used panel, audit-log IPs.',sample:'get_stints(session_id=9158)'},
 ]},
];
export const families = {
 spacing:{note:'4px grid. Dense data uses space-1 to space-3; page rhythm uses space-4 to space-12.',tokens:[
  ['space-0','0','No space.'],['space-hair','2px','Gap between stacked chart fills; icon nudges.'],['space-1','4px','Chip padding, icon–label gap in pills.'],['space-2','8px','Table cell horizontal padding (compact), gap between inline controls.'],['space-3','12px','Table cell padding (default), field label gap.'],['space-4','16px','Card padding on phone, gap between cards.'],['space-5','20px','Card padding on tablet.'],['space-6','24px','Card padding on desktop, section gap.'],['space-8','32px','Gap between page sections.'],['space-10','40px','Page header vertical padding (desktop).'],['space-12','48px','Large empty-state padding.'],['space-16','64px','Footer top padding on desktop.']]},
 radius:{note:'Small and precise: timing screens are square-edged. Pills only for status.',tokens:[
  ['radius-0','0','Table cells, chart plot area.'],['radius-xs','2px','Bars and stint segments (data ends).'],['radius-sm','4px','Badges, chips, tooltips, checkboxes.'],['radius-md','6px','Buttons, inputs, segmented controls.'],['radius-lg','10px','Cards, dialogs, sheets, popovers.'],['radius-pill','999px','Status pills, toggle tracks, avatars.']]},
 size:{note:'Control and target sizes. WCAG 2.2 AA asks for 24×24 targets; Out Lap uses 36px on desktop and 44px on touch.',tokens:[
  ['control-sm','28px','Compact controls inside table toolbars (desktop only).'],['control-md','36px','Default buttons, inputs, selects.'],['control-lg','44px','Touch layouts (< 768px) and the chat input.'],['row-compact','32px','Compact table row.'],['row-default','40px','Default table row.'],['icon-sm','16px','Icons inside controls and pills.'],['icon-md','20px','Standalone icons.'],['avatar-sm','24px','Driver avatar in tables.'],['avatar-md','32px','Driver chip.'],['avatar-lg','48px','Driver header and picker.'],['nav-height','56px','Top navigation bar.'],['content-max','1440px','Maximum content width.'],['measure','68ch','Maximum line length for prose (analyst answers, docs).']]},
 border:{tokens:[['border-hair','1px','Dividers, card and control borders.'],['border-strong','2px','Selected state, focus ring width, active tab marker.']]},
 duration:{note:'Every animation has a prefers-reduced-motion alternative: durations drop to 0ms and streaming text appears in chunks.',tokens:[
  ['duration-instant','0ms','Reduced-motion value for every duration.'],['duration-fast','120ms','Hover, press, toggle thumb.'],['duration-base','200ms','Popovers, tooltips, tab marker.'],['duration-slow','320ms','Sheets and dialogs entering.'],['duration-skeleton','1400ms','Skeleton shimmer cycle (off under reduced motion).']]},
 easing:{tokens:[['ease-standard','cubic-bezier(0.2, 0, 0, 1)','Most transitions.'],['ease-exit','cubic-bezier(0.4, 0, 1, 1)','Elements leaving.'],['ease-linear','linear','Progress bars.']]},
 breakpoint:{note:'Mobile-first min-width breakpoints. 375px is the smallest supported width.',tokens:[
  ['bp-sm','480px','Large phones: two stat tiles per row.'],['bp-md','768px','Tablet: side sheets become dialogs, 44px targets relax to 36px.'],['bp-lg','1024px','Desktop: persistent filter bar, two-column compare layout.'],['bp-xl','1280px','Wide desktop: chart + table side by side.'],['bp-2xl','1536px','Large desktop: content stops at content-max.']]},
 zIndex:{tokens:[['z-base','0','Page content.'],['z-sticky','100','Sticky table headers and columns.'],['z-nav','200','Top navigation.'],['z-dropdown','300','Menus, pickers, popovers.'],['z-overlay','400','Dialog and sheet scrim.'],['z-modal','410','Dialogs and sheets.'],['z-toast','500','Toasts.'],['z-tooltip','600','Tooltips.']]},
 opacity:{tokens:[['opacity-disabled','0.45','Disabled controls.'],['opacity-muted-series','0.55','Non-highlighted series in multi-series charts.'],['opacity-scrim','0.6','Dialog scrim (over a black scrim colour).']]},
};
export const shadow = [
 ['shadow-1','0 1px 2px rgba(0, 0, 0, 0.5)','0 1px 2px rgba(18, 21, 26, 0.08)','Raised buttons, sticky header edge.'],
 ['shadow-2','0 4px 12px rgba(0, 0, 0, 0.45)','0 4px 12px rgba(18, 21, 26, 0.10)','Popovers, menus, tooltips.'],
 ['shadow-3','0 12px 32px rgba(0, 0, 0, 0.55)','0 12px 32px rgba(18, 21, 26, 0.16)','Dialogs and sheets. Never on chart marks.'],
];
