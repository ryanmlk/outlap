import fs from 'fs';
import {colors,fonts,typeGroups,families,shadow} from './tokens.mjs';
import {cr} from './contrast.mjs';
// Usage: node build-tokens.mjs <scratch-dir> [docs/design/system]
// Writes the artifact-format tokens.json + contrast tables to <scratch-dir>, and the W3C JSON + CSS to the repo dir.
const OUT=process.argv[2]||'.', REPO=process.argv[3];
const val=(name,th)=>{const t=colors.find(c=>c[0]===name);let v=th==='dark'?t[1]:t[2];if(v.startsWith('{'))return val(v.slice(1,-1),th);return v};
// page format
const tj={name:'Out Lap',version:1,meta:{source:'docs/design/design-system-brief.md + docs/PRD.md (ryanmlk/outlap)'},
 color:{themes:[{id:'dark',name:'Dark'},{id:'light',name:'Light'}],tokens:colors.map(([name,d,l,usage])=>({name,value:{dark:d,light:l},usage}))},
 type:{fonts:[],families:fonts.families,groups:typeGroups},
 shadow:{tokens:shadow.map(([name,d,l,usage])=>({name,value:{dark:d,light:l},usage}))}};
for(const [k,f] of Object.entries(families)) tj[k]={...(f.note?{note:f.note}:{}),tokens:f.tokens.map(([name,value,usage])=>({name,value,usage}))};
fs.writeFileSync(OUT+'/tokens.json',JSON.stringify(tj,null,1));
// CSS
const cv=(v)=>v.startsWith('{')?`var(--${v.slice(1,-1)})`:v;
let css='/* Out Lap — generated from tokens.json (docs/design/system/tokens/tokens.json). Do not edit by hand. */\n';
css+='@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500&display=swap");\n\n';
for(const th of ['dark','light']){
 css+=(th==='dark'?':root, [data-theme="dark"]':'[data-theme="light"]')+' {\n  color-scheme: '+th+';\n';
 for(const c of colors) css+=`  --${c[0]}: ${cv(th==='dark'?c[1]:c[2])};\n`;
 for(const s of shadow) css+=`  --${s[0]}: ${th==='dark'?s[1]:s[2]};\n`;
 css+='}\n';
}
css+='@media (prefers-color-scheme: light) {\n  :root:not([data-theme="dark"]) {\n    color-scheme: light;\n';
for(const c of colors) css+=`    --${c[0]}: ${cv(c[2])};\n`;
for(const s of shadow) css+=`    --${s[0]}: ${s[2]};\n`;
css+='  }\n}\n:root {\n';
for(const f of Object.values(families)) for(const [n,v] of f.tokens) css+=`  --${n}: ${v};\n`;
for(const [k,v] of Object.entries(fonts.families)) css+=`  --font-${k}: ${v};\n`;
css+='}\n';
for(const g of typeGroups) for(const s of g.styles){
 css+=`.${s.name} { font-family: var(--font-${g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight};${s.letterSpacing?` letter-spacing: ${s.letterSpacing};`:''}${g.name.startsWith('Data')?' font-variant-numeric: tabular-nums;':''}${s.name==='overline'?' text-transform: uppercase;':''} }\n`;
}
css+='@media (prefers-reduced-motion: reduce) {\n  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }\n}\n';
// DTCG
const dt={$description:'Out Lap design tokens (W3C Design Tokens format). Colour values carry both themes under $extensions.',color:{},font:{family:{}},typography:{},shadow:{}};
for(const [n,d,l,u] of colors){const ref=v=>v.startsWith('{')?`{color.${v.slice(1,-1)}}`:v;dt.color[n]={$type:'color',$value:ref(d),$description:u,$extensions:{'outlap.themes':{dark:ref(d),light:ref(l)}}}}
for(const [k,v] of Object.entries(fonts.families)) dt.font.family[k]={$type:'fontFamily',$value:v.split(',').map(s=>s.trim().replace(/"/g,''))};
for(const g of typeGroups) for(const s of g.styles) dt.typography[s.name]={$type:'typography',$value:{fontFamily:`{font.family.${g.family}}`,fontSize:s.fontSize,lineHeight:s.lineHeight,fontWeight:s.fontWeight,letterSpacing:s.letterSpacing||'0'},$description:s.usage};
for(const [n,d,l,u] of shadow) dt.shadow[n]={$type:'shadow',$value:d,$description:u,$extensions:{'outlap.themes':{dark:d,light:l}}};
const typemap={spacing:'dimension',radius:'dimension',size:'dimension',border:'dimension',duration:'duration',easing:'cubicBezier',breakpoint:'dimension',zIndex:'number',opacity:'number'};
for(const [k,f] of Object.entries(families)){dt[k]={};for(const [n,v,u] of f.tokens){let val=v;if(typemap[k]==='cubicBezier'){const m=v.match(/[\d.]+/g);val=m&&m.length===4?m.map(Number):[0,0,1,1]}else if(typemap[k]==='number')val=Number(v);dt[k][n]={$type:typemap[k],$value:val,$description:u}}}
if(REPO){fs.mkdirSync(REPO+'/tokens',{recursive:true});fs.writeFileSync(REPO+'/tokens/tokens.json',JSON.stringify(dt,null,2)+'\n');fs.writeFileSync(REPO+'/tokens/tokens.css',css)}
fs.writeFileSync(OUT+'/../tokens.local.css',css);
// Contrast
const T=4.5,G=3;
const textPairs=[['ink',['bg','surface-1','surface-2','surface-3','surface-overlay']],['ink-muted',['bg','surface-1','surface-2','surface-3','surface-overlay']],['ink-subtle',['bg','surface-1','surface-2','surface-overlay']],['tooltip-ink',['tooltip-bg']],['accent',['bg','surface-1','surface-2']],['accent-ink',['accent']],['accent-soft-ink',['accent-soft']],['ink-inverse',['ink']],
['info',['info-bg','surface-1']],['success',['success-bg','surface-1']],['warning',['warning-bg','surface-1']],['danger',['danger-bg','surface-1']],['danger-fill-ink',['danger-fill']],
['timing-overall',['surface-1','surface-2','timing-overall-bg']],['timing-personal',['surface-1','surface-2','timing-personal-bg']],['timing-slower',['surface-1','surface-2']],['delta-gain',['surface-1','surface-2']],['delta-loss',['surface-1','surface-2']],['position-gain',['surface-1','surface-2','accent-soft']],['ink',['timing-overall-bg','timing-personal-bg']],['ink',['info-bg','success-bg','warning-bg','danger-bg','accent-soft']]];
const gfx=[['focus',['bg','surface-1','surface-2','surface-3','surface-overlay']],['line-strong',['surface-1','surface-2','bg']],['tyre-soft',['surface-1']],['tyre-edge',['surface-1']],['tyre-inter',['surface-1']],['tyre-wet',['surface-1']],['flag-sc',['surface-1']],['flag-red',['surface-1']],['flag-yellow',['surface-1']],['chart-crosshair',['surface-1']],['delta-gain',['surface-1']],['delta-loss',['surface-1']],['position-gain',['surface-1']]];
let md='| Foreground | Background | Dark | Light | Needs |\n|---|---|---|---|---|\n';let fails=[];
const row=(fg,bg,need)=>{const d=cr(val(fg,'dark'),val(bg,'dark')),l=cr(val(fg,'light'),val(bg,'light'));const ok=x=>x>=need?`${x.toFixed(2)} ✓`:`**${x.toFixed(2)} ✗**`;if(d<need||l<need)fails.push(`${fg}/${bg} ${d.toFixed(2)} ${l.toFixed(2)} need ${need}`);md+=`| \`${fg}\` | \`${bg}\` | ${ok(d)} | ${ok(l)} | ${need}:1 |\n`};
for(const [f,bs] of textPairs) for(const b of bs) row(f,b,T);
let md2='| Graphic | Against | Dark | Light | Needs |\n|---|---|---|---|---|\n';const save=md;md=md2;
for(const [f,bs] of gfx) for(const b of bs) row(f,b,G);
md2=md;md=save;
fs.writeFileSync(OUT+'/../contrast-text.md',md);fs.writeFileSync(OUT+'/../contrast-gfx.md',md2);
console.log(fails.length?'FAILS:\n'+fails.join('\n'):'all pass');
