import { PLACE_ART, placeSvg, HERO, TREASURE } from '../src/art.js'; import { chromium } from 'playwright';
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1320, height: 900 } });
await p.setContent('<body style="font:12px sans-serif;display:grid;grid-template-columns:repeat(8,150px);gap:8px">' + [...Object.keys(PLACE_ART).map(k => [k, placeSvg(k)]), ...Object.entries(HERO), ...Object.entries(TREASURE)].map(([k, s]) => `<div><svg viewBox="0 0 120 120" width="150">${s}</svg>${k}</div>`).join(''));
await p.screenshot({ path: process.argv[2], fullPage: true }); await b.close();
