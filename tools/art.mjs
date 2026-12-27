// Vektorové kresby kariet. Všetko je vlastné, kreslené z jednoduchých tvarov.
export const INK = '#1b1f3b';
export const TYPE = [
  { c: '#4d7ea8', d: '#2c4f70', l: '#cfe0ee' }, // Reťaze
  { c: '#3f9c8c', d: '#1f5f55', l: '#cdeae4' }, // Prievan
  { c: '#7a5ba6', d: '#47316b', l: '#ddd2ec' }, // Tieň
  { c: '#d9654f', d: '#8c3324', l: '#f7d5cd' }, // Kvílenie
];
export const FAM = [
  { c: '#f2b84b', d: '#8a5a00', l: '#fdeecb' }, // Umelci
  { c: '#c65b7c', d: '#7a2743', l: '#f6d8e1' }, // Boháči
  { c: '#6fa84f', d: '#38611f', l: '#dcecd2' }, // Vedci
];
const S = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;

// --- symboly typov strachu (100 x 100) ---
export const typeIcon = [
  (c = INK) => `<g fill="none" stroke="${c}" stroke-width="11"><ellipse cx="32" cy="32" rx="22" ry="14" transform="rotate(45 32 32)"/><ellipse cx="68" cy="68" rx="22" ry="14" transform="rotate(45 68 68)"/><path d="M40 40l20 20" stroke-linecap="round"/></g>`,
  (c = INK) => `<g fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"><path d="M8 36h54a15 15 0 1 0-14-20"/><path d="M8 56h76"/><path d="M8 76h44a13 13 0 1 1-12 17"/></g>`,
  (c = INK) => `<path fill="${c}" d="M22 94V60L10 34q-3-9 5-11 6-1 9 7l7 15 0-34q0-9 8-9t8 9v29l3-32q1-9 9-8t7 10l-3 31 8-24q3-8 10-6 8 3 5 11L75 50l8-8q7-6 12 0 4 5-2 11L74 76v18z"/>`,
  (c = INK) => `<g><path fill="${c}" d="M50 6c-24 0-34 18-34 38v50l11-9 11 9 12-9 12 9 11-9 11 9V44C84 24 74 6 50 6z"/><g fill="#fff"><ellipse cx="38" cy="40" rx="6" ry="8"/><ellipse cx="62" cy="40" rx="6" ry="8"/><ellipse cx="50" cy="64" rx="9" ry="13"/></g></g>`,
];
export const famIcon = [
  (c = INK) => `<path fill="${c}" d="M36 74a15 12 0 1 1-8-11V18l50-10v52a15 12 0 1 1-8-11V28L36 35z"/>`,
  (c = INK) => `<path fill="${c}" d="M26 14h48v50h20v14H6V64h20z"/><path d="M26 50h48" stroke="#fff" stroke-width="7"/>`,
  (c = INK) => `<g fill="none" stroke="${c}"><circle cx="42" cy="42" r="26" stroke-width="11"/><path d="M62 62l26 26" stroke-width="15" stroke-linecap="round"/></g>`,
];
export const icon = (fn, size, c) => `<svg viewBox="0 0 100 100" style="width:${size};height:${size};display:block">${fn(c)}</svg>`;
const star = (x, y, r = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe9a8"/>`;

// --- duch (hlavná postava hry) ---
export const ghost = (x, y, s, o = {}) => {
  const { fill = '#fff', mood = 'smile', arms = true, tilt = 0 } = o;
  const m = { smile: `<path d="M-9 14q9 10 18 0" fill="none" ${S}/>`, boo: `<ellipse cx="0" cy="18" rx="9" ry="12" fill="${INK}"/><path d="M-5 25q5-5 10 0" fill="#ef7f74"/>`, sly: `<path d="M-10 14q12 7 20-3" fill="none" ${S}/>` }[mood];
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})">${arms ? `<path d="M-32 6q-20-4-24-22 14-2 28 8zM32 6q20-4 24-22-14-2-28 8z" fill="${fill}" ${S}/>` : ''}
  <path d="M0-46c-25 0-35 20-35 42v52l12-9 11 10 12-10 12 10 11-10 12 9V-4C35-26 25-46 0-46z" fill="${fill}" ${S}/><ellipse cx="-12" cy="-8" rx="5" ry="7.500" fill="${INK}"/><ellipse cx="12" cy="-8" rx="5" ry="7.500" fill="${INK}"/><circle cx="-10" cy="-11" r="1.800" fill="#fff"/><circle cx="14" cy="-11" r="1.800" fill="#fff"/><ellipse cx="-22" cy="5" rx="5" ry="3" fill="#f4b6ae"/><ellipse cx="22" cy="5" rx="5" ry="3" fill="#f4b6ae"/>${m}</g>`;
};

// --- karty strachu: scéna 240 x 210 ---
const wall = (t) => `<rect width="240" height="210" fill="${t.d}"/><g fill="${t.c}" opacity=".28">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 28}" width="14" height="160"/>`).join('')}</g><rect y="160" width="240" height="50" fill="${INK}"/><rect y="156" width="240" height="7" fill="${t.c}"/>`;
const link = (x, y, a, c) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${INK}" stroke-width="9"/><ellipse cx="${x}" cy="${y}" rx="15" ry="9" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${c}" stroke-width="5"/>`;
const chain = (pts, c) => pts.map(([x, y], i) => link(x, y, i % 2 ? 60 : 10, c)).join('');
const candle = (x, y, lit) => `<rect x="${x - 6}" y="${y - 34}" width="12" height="34" fill="#fff4dc" ${S}/><path d="M${x - 14} ${y}h28l-5 8h-18z" fill="#d8a13a" ${S}/>${lit ? `<path d="M${x} ${y - 58}q9 12 0 22-9-10 0-22z" fill="#ffd45e" ${S}/>` : `<path d="M${x} ${y - 36}q8-10 0-18t4-16" fill="none" stroke="#e8f5f2" stroke-width="3" stroke-linecap="round"/>`}`;
const swirl = (y, w, o = 1) => `<path d="M${120 - w} ${y}h${w * 1.3}a15 15 0 1 0-14-20" fill="none" stroke="#e8f8f4" stroke-width="7" stroke-linecap="round" opacity="${o}"/>`;
const hand = (x, y, s, c = '#120f22') => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c}" d="M22 120V60L10 34q-3-9 5-11 6-1 9 7l7 15V11q0-9 8-9t8 9v29l3-32q1-9 9-8t7 10l-3 31 8-24q3-8 10-6 8 3 5 11L75 50l8-8q7-6 12 0 4 5-2 11L74 76v44z"/></g>`;
export function scareArt(type, v) {
  const t = TYPE[type]; let g = wall(t);
  if (type === 0) {
    const c = '#dfe8f0';
    if (v === 1) g += ghost(120, 105, 1.15, { mood: 'sly' }) + chain([[176, 128], [194, 142], [210, 158]], c);
    if (v === 2) g += ghost(120, 96, 1.3, { mood: 'boo', tilt: -5 }) + chain([[46, 120], [58, 138], [76, 150], [96, 157], [118, 158], [140, 157], [160, 150], [180, 138], [192, 120]], c);
    if (v === 3) g += chain([[20, 14], [30, 34], [44, 52], [60, 68]], c) + chain([[220, 14], [210, 34], [196, 52], [180, 68]], c) + ghost(120, 112, 1.6, { mood: 'boo' }) + chain([[36, 140], [52, 156], [72, 168], [96, 174], [120, 176], [144, 174], [168, 168], [188, 156], [204, 140]], c);
  }
  if (type === 1) {
    if (v === 1) g += swirl(70, 70, .8) + candle(176, 156, true) + ghost(84, 112, 1, { mood: 'sly', tilt: 8 });
    if (v === 2) g += swirl(54, 90) + swirl(110, 60, .7) + candle(196, 156, false) + candle(166, 156, false) + ghost(76, 108, 1.2, { mood: 'boo', tilt: 14 });
    if (v === 3) g += `<g transform="rotate(-8 170 90)"><rect x="132" y="26" width="76" height="110" fill="#ffe9a8" ${S}/><path d="M132 26l-26-16v116l26 10zM208 26l24-14v112l-24 12z" fill="#b98a55" ${S}/></g>` + swirl(40, 100) + swirl(92, 90) + swirl(140, 80, .8) + ghost(78, 104, 1.45, { mood: 'boo', tilt: 16 });
  }
  if (type === 2) {
    if (v === 1) g += `<circle cx="66" cy="92" r="58" fill="#ffe9a8" opacity=".25"/>` + hand(118, 36, 1) + ghost(62, 126, .72, { mood: 'sly' });
    if (v === 2) g += `<circle cx="120" cy="88" r="84" fill="#ffe9a8" opacity=".25"/>` + hand(18, 22, 1.2) + `<g transform="translate(240 0) scale(-1 1)">${hand(18, 22, 1.2)}</g>` + ghost(120, 128, .8, { mood: 'smile' });
    if (v === 3) g += `<circle cx="120" cy="90" r="104" fill="#ffe9a8" opacity=".3"/><path d="M22 160Q20 28 120 14 220 28 218 160l-24-14-22 14-26-14-26 14-26-14-26 14-22-14z" fill="#120f22"/><path d="M74 66l34 16-32 8zM166 66l-34 16 32 8z" fill="#ffd45e"/><path d="M70 112q50 34 100 0l-12 6-10-2-10 9-10-6-8 8-8-8-10 6-10-9-10 2z" fill="#ffd45e"/>` + ghost(120, 172, .6, { mood: 'smile' });
  }
  if (type === 3) {
    const wave = (r, o) => `<path d="M${120 - r} ${96 - r * .5}q-18 ${r * .5} 0 ${r}M${120 + r} ${96 - r * .5}q18 ${r * .5} 0 ${r}" fill="none" stroke="#ffe1d8" stroke-width="7" stroke-linecap="round" opacity="${o}"/>`;
    if (v === 1) g += ghost(120, 108, 1.05, { mood: 'boo', arms: false }) + wave(58, .9);
    if (v === 2) g += ghost(120, 104, 1.3, { mood: 'boo' }) + wave(86, .9) + wave(104, .6);
    if (v === 3) g += wave(78, 1) + wave(94, .8) + wave(110, .55) + ghost(120, 108, 1.7, { mood: 'boo', arms: false }) + `<path d="M36 20l12 20-10 4 16 22M204 20l-12 20 10 4-16 22" fill="none" stroke="#ffd45e" stroke-width="5" stroke-linejoin="round"/>`;
  }
  return `<svg viewBox="0 0 240 210" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">${g}</svg>`;
}

// --- hostia: scéna 240 x 190, portrét zo skladaných častí ---
const SK = ['#f3cfae', '#e0a878', '#a9714b', '#f7dcc4'];
function face(o) {
  const { skin = 0, eyes = 'wide', mouth = 'o', w = 38, h = 44 } = o; const sk = SK[skin];
  const e = { wide: `<g fill="#fff" ${S}><circle cx="-15" cy="-4" r="11"/><circle cx="15" cy="-4" r="11"/></g><circle cx="-13" cy="-2" r="3.200" fill="${INK}"/><circle cx="13" cy="-2" r="3.200" fill="${INK}"/>`,
    side: `<g fill="#fff" ${S}><circle cx="-15" cy="-4" r="10"/><circle cx="15" cy="-4" r="10"/></g><circle cx="-20" cy="-4" r="3.400" fill="${INK}"/><circle cx="10" cy="-4" r="3.400" fill="${INK}"/>`,
    calm: `<path d="M-24-4q9-9 18 0M6-4q9-9 18 0" fill="none" ${S}/><circle cx="-15" cy="-3" r="3" fill="${INK}"/><circle cx="15" cy="-3" r="3" fill="${INK}"/>`,
    glasses: `<g fill="#eaf4ff" ${S}><circle cx="-16" cy="-4" r="13"/><circle cx="16" cy="-4" r="13"/><path d="M-3-5h6"/></g><circle cx="-14" cy="-3" r="3.200" fill="${INK}"/><circle cx="14" cy="-3" r="3.200" fill="${INK}"/>` }[eyes];
  const m = { o: `<ellipse cx="0" cy="24" rx="7" ry="9" fill="${INK}"/>`, big: `<ellipse cx="0" cy="24" rx="13" ry="14" fill="${INK}"/><path d="M-8 32q8-7 16 0-8 7-16 0z" fill="#ef7f74"/>`, wavy: `<path d="M-14 24q4-6 7 0t7 0 7 0 7 0" fill="none" ${S}/>`, flat: `<path d="M-9 24h18" ${S}/>`, teeth: `<rect x="-13" y="18" width="26" height="11" rx="4" fill="#fff" ${S}/><path d="M-4.500 18v11M4.500 18v11" ${S} stroke-width="1.600"/>` }[mouth];
  return `<path d="M-11 30v24h22V30z" fill="${sk}" ${S}/><ellipse cx="${-w}" cy="2" rx="7" ry="9" fill="${sk}" ${S}/><ellipse cx="${w}" cy="2" rx="7" ry="9" fill="${sk}" ${S}/><ellipse rx="${w}" ry="${h}" fill="${sk}" ${S}/>${o.brow ?? ''}${e}<path d="M-2 5q-5 8 3 8" fill="none" ${S}/>${m}${o.sweat === false ? '' : `<path d="M31-26q6 9 0 13-6-4 0-13z" fill="#8fd0ee" ${S} stroke-width="1.600"/>`}`;
}
const body = (c, extra = '') => `<path d="M-62 118Q-60 58-20 50h40q40 8 42 68z" fill="${c}" ${S}/>${extra}`;
const P = [
  // 0 Básnik
  () => body('#3d4a7a', `<path d="M-20 50l20 22 20-22 6 10-26 26-26-26z" fill="#fff" ${S}/>`) + face({ eyes: 'side', mouth: 'wavy' }) + `<path d="M-40-8q-6-46 38-44 46 0 42 42-8-22-22-26 2 8-4 10-6-12-22-10-22 4-32 28z" fill="#3a2a22" ${S}/><g transform="translate(56 62) rotate(24)"><path d="M0 0q18-50 10-64-24 20-18 62z" fill="#fff" ${S}/><path d="M0 4L4-40" ${S}/></g>`,
  // 1 Dedič gombíkárne
  () => body('#2f6f62', `<path d="M0 54v60" ${S}/><g fill="#ffd45e" ${S}><circle cx="-12" cy="72" r="5"/><circle cx="-12" cy="92" r="5"/><circle cx="12" cy="72" r="5"/><circle cx="12" cy="92" r="5"/></g>`) + face({ skin: 3, mouth: 'flat', w: 34, h: 42 }) + `<path d="M-34-14q2-34 36-34t34 32q-34 4-40-14-10 18-30 16z" fill="#c98d3b" ${S}/><path d="M-10 16q10-8 20 0" fill="none" ${S}/>`,
  // 2 Harfistka
  () => `<path d="M-46-4q-14 70-4 116h100q10-46-4-116z" fill="#7a3d2a" ${S}/>` + body('#7690c9') + face({ skin: 0, eyes: 'calm', mouth: 'o', w: 34 }) + `<path d="M-38 6q-8-58 38-58t38 58q-6-30-24-40-20 14-52 40z" fill="#7a3d2a" ${S}/><g transform="translate(66 40)"><path d="M-8 78q-10-60 0-90 20-20 34 6 4 40-20 84z" fill="none" stroke="${INK}" stroke-width="11"/><path d="M-8 78q-10-60 0-90 20-20 34 6 4 40-20 84z" fill="none" stroke="#f2b84b" stroke-width="6.500"/><path d="M-2-8v80M7-14v78M16-12v60" stroke="${INK}" stroke-width="1.500"/></g>`,
  // 3 Maliar
  () => body('#e9e4d8', `<g><circle cx="-30" cy="92" r="6" fill="#d9654f"/><circle cx="-8" cy="104" r="5" fill="#4d7ea8"/><circle cx="24" cy="88" r="7" fill="#f2b84b"/></g>`) + face({ skin: 1, eyes: 'side', mouth: 'o' }) + `<path d="M-48-26q-4-26 44-28 54 0 48 24-20 12-92 4z" fill="#d9654f" ${S}/><path d="M-4-52v-9" ${S}/><path d="M-13 14q-12-6-18 5 12 7 18-1 6 8 18 1-6-11-18-5z" fill="#3a2a22" ${S} transform="translate(13 0)"/><g transform="translate(-70 74)"><circle r="17" fill="#c94f3d" ${S}/><path d="M0-15q2-10 9-11" fill="none" ${S}/></g>`,
  // 4 Pani s pudlami
  () => body('#c65b7c', `<path d="M-34 58q34 24 68 0" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="1 9" stroke-linecap="round"/>`) + face({ skin: 3, mouth: 'big', w: 36 }) + `<path d="M-40 0q-16-58 40-58t40 58q-8-32-40-34-32 2-40 34z" fill="#e8e2f2" ${S}/><circle cx="0" cy="-60" r="17" fill="#e8e2f2" ${S}/>` + [[-78, 84], [74, 78], [92, 100]].map(([x, y]) => `<g transform="translate(${x} ${y})"><g fill="#fff" ${S}><circle cx="-13" cy="-4" r="9"/><circle cx="13" cy="-4" r="9"/><circle cy="-15" r="11"/><ellipse cy="2" rx="12" ry="13"/></g><circle cx="-4" cy="-1" r="2" fill="${INK}"/><circle cx="4" cy="-1" r="2" fill="${INK}"/><ellipse cy="6" rx="3.500" ry="2.500" fill="${INK}"/></g>`).join(''),
  // 5 Operná diva
  () => body('#a3305a', `<path d="M-40 66q40 34 80 0" fill="none" stroke="#ffd45e" stroke-width="6"/>`) + face({ skin: 0, eyes: 'calm', mouth: 'big', w: 40, h: 46 }) + `<path d="M-44 10q-14-66 44-66t44 66q-2-34-22-46-20 12-46 6-18 10-20 40z" fill="#d99a2b" ${S}/><path d="M-26-50l8-20 12 14 7-18 9 18 12-14 6 20z" fill="#ffd45e" ${S}/><g fill="#7fd0c0" ${S}><circle cx="-43" cy="24" r="6"/><circle cx="43" cy="24" r="6"/></g>`,
  // 6 Kúzelník
  () => body('#26264a', `<path d="M-20 50L0 78l20-28" fill="#fff" ${S}/><path d="M-14 62L0 70l14-8v16L0 70l-14 8z" fill="#d9654f" ${S}/>`) + face({ skin: 2, mouth: 'o' }) + `<path d="M-52-30h104v9H-52zM-32-30v-46h64v46z" fill="#26264a" ${S}/><path d="M-32-40h64" stroke="#d9654f" stroke-width="7"/><path d="M-22 16q12-10 22 0 10-10 22 0-10 8-22 2-12 6-22-2z" fill="#eee" ${S}/><g transform="translate(74 60)"><ellipse cx="0" cy="18" rx="15" ry="17" fill="#fff" ${S}/><path d="M-9 4q-10-30-2-32 8 0 6 30M9 4q10-30 2-32-8 0-6 30" fill="#fff" ${S}/><circle cx="-5" cy="14" r="2" fill="${INK}"/><circle cx="5" cy="14" r="2" fill="${INK}"/></g>`,
  // 7 Profesorka hluku
  () => body('#5c8a4a', `<path d="M-20 50l20 24 20-24z" fill="#fff" ${S}/>`) + face({ skin: 0, eyes: 'glasses', mouth: 'flat', w: 35 }) + `<path d="M-37-10q-4-42 37-42t37 42q-14-24-37-24t-37 24z" fill="#9a9fb5" ${S}/><circle cx="0" cy="-58" r="14" fill="#9a9fb5" ${S}/><g transform="translate(66 66)"><path d="M-14 0l34-24v48z" fill="#f2b84b" ${S}/><rect x="-26" y="-8" width="14" height="16" fill="#8a5a00" ${S}/></g>`,
  // 8 Režisér
  () => body('#404040', `<path d="M-34 54q34 26 68 0l10 14q-44 30-88 0z" fill="#d9654f" ${S}/>`) + face({ skin: 1, eyes: 'wide', mouth: 'big' }) + `<path d="M-42-18q0-34 42-34t42 34q-20-10-42-10t-42 10z" fill="#5a4636" ${S}/><path d="M-50-18q50-18 100 0-50 8-100 0z" fill="#5a4636" ${S}/><path d="M-20 36q20 20 40 0l-6 16q-14 8-28 0z" fill="#3a2a22" ${S}/><g transform="translate(-78 66) rotate(-10)"><rect x="-20" y="-4" width="44" height="30" fill="#222" ${S}/><path d="M-20-8l42-10 2 9-42 10z" fill="#fff" ${S}/><path d="M-8-10l4 8M6-14l4 8" ${S}/></g>`,
  // 9 Zberateľ machu
  () => body('#6b5a3c', `<path d="M-34 86h22v20h-22zM12 86h22v20H12z" fill="#8a7650" ${S}/>`) + face({ skin: 3, eyes: 'glasses', mouth: 'wavy', w: 34 }) + `<path d="M-46-24q6-34 46-34t46 34q-46-12-92 0z" fill="#8a7650" ${S}/><g transform="translate(72 74)"><path d="M-18 14V-8h36v22q-18 10-36 0z" fill="#dff0f7" ${S}/><path d="M-14 10q4-14 14-8 12-8 14 8-14 6-28 0z" fill="#6fa84f" ${S}/><path d="M-20-8h40v-8h-40z" fill="#b98a55" ${S}/></g>`,
  // 10 Kráľ paštét
  () => body('#f4f1ea', `<path d="M-18 52v62M18 52v62" ${S}/><path d="M-30 58q30 22 60 0" fill="none" stroke="#d9654f" stroke-width="9"/>`) + face({ skin: 3, mouth: 'teeth', w: 46, h: 44 }) + `<path d="M-32-32l-6-26 18 12 20-20 20 20 18-12-6 26z" fill="#ffd45e" ${S}/><path d="M-20 14q10-9 20 0 10-9 20 0" fill="none" ${S}/><g transform="translate(-78 84)"><ellipse cx="0" cy="12" rx="22" ry="7" fill="#b9c2cf" ${S}/><path d="M-22 12v-14h44v14" fill="#d5dbe4" ${S}/><ellipse cx="0" cy="-2" rx="22" ry="7" fill="#e7a58f" ${S}/></g>`,
  // 11 Meteorológ
  () => body('#e2b93b', `<path d="M0 50v66" ${S}/><path d="M-10 66h20M-10 84h20" ${S}/>`) + face({ skin: 2, eyes: 'side', mouth: 'o', w: 36 }) + `<path d="M-46-14q-2-42 46-42t46 42q-46-14-92 0z" fill="#e2b93b" ${S}/><path d="M-50-14q50-18 100 0-6 10-14 6-36-12-72 0-10 4-14-6z" fill="#c99d20" ${S}/><g transform="translate(74 34)"><path d="M-26 6q-4-16 12-16 6-14 20-6 16-2 16 12 0 12-14 12h-24q-10 0-10-2z" fill="#e8edf5" ${S}/><path d="M-10 18l-6 12M4 18l-6 12M18 18l-6 12" stroke="#4d7ea8" stroke-width="4" stroke-linecap="round"/></g>`,
  // 12 Archivárka
  () => body('#4c5f7d', `<path d="M-14 50L0 66l14-16" fill="#fff" ${S}/><path d="M-6 66h12l3 40H-9z" fill="#c65b7c" ${S}/>`) + face({ skin: 1, eyes: 'glasses', mouth: 'flat', w: 33, h: 44 }) + `<path d="M-36-6q-4-46 36-46t36 46q-12-26-36-26-14 18-36 26z" fill="#1f1a1a" ${S}/><path d="M22-46l26-16" stroke="#f2b84b" stroke-width="6" stroke-linecap="round"/><circle cx="26" cy="-46" r="12" fill="#1f1a1a" ${S}/><g transform="translate(-76 80)">${[0, 1, 2, 3].map(i => `<rect x="${-20 + i * 3}" y="${18 - i * 12}" width="40" height="11" fill="${['#d9654f', '#f2b84b', '#6fa84f', '#fff'][i]}" ${S}/>`).join('')}</g>`,
  // 13 Barónka
  () => body('#5b3a7a', `<path d="M-46 62q46-30 92 0 4 14-8 16-38-24-76 0-12-2-8-16z" fill="#fff" ${S}/>`) + face({ skin: 3, eyes: 'calm', mouth: 'teeth', w: 34 }) + `<path d="M-38 6Q-52-70 0-72t38 78q-4-34-38-38-34 4-38 38z" fill="#c9cdd9" ${S}/><path d="M-20-56q20-12 40 0M-26-42q26-14 52 0" fill="none" ${S}/><path d="M-14-70l4-14 10 9 10-9 4 14z" fill="#ffd45e" ${S}/><circle cx="17" cy="19" r="2.400" fill="${INK}"/>`,
  // 14 Riaditeľ cirkusu
  () => body('#c23b2e', `<path d="M-20 50l20 60 20-60z" fill="#fff" ${S}/><g fill="#ffd45e" ${S}><circle cx="-34" cy="80" r="5"/><circle cx="34" cy="80" r="5"/></g>`) + face({ skin: 1, mouth: 'big' }) + `<path d="M-50-30h100v9H-50zM-30-30l-5-42h70l-5 42z" fill="#2a1f2f" ${S}/><path d="M-33-42h66" stroke="#c23b2e" stroke-width="8"/><path d="M0 12q-10-8-24-2-10 0-14-10 2 22 20 20 12 0 18-8 6 8 18 8 18 2 20-20-4 10-14 10-14-6-24 2z" fill="#2a1f2f" ${S}/>`,
  // 15 Lovkyňa bacilov
  () => body('#eef3f7', `<path d="M-14 50L0 70l14-20" fill="#7fc4d6" ${S}/><path d="M22 82h22v16H22z" fill="#fff" ${S}/>`) + face({ skin: 2, eyes: 'wide', mouth: 'wavy', w: 35 }) + `<path d="M-39 8q-12-62 39-62t39 62q-4-34-20-40-34 2-46 10-10 10-12 30z" fill="#26201e" ${S}/><path d="M-37-32h74v13h-74z" fill="#7fc4d6" ${S}/><g transform="translate(-76 70)"><circle r="21" fill="#dff3e6" ${S}/><circle cx="-6" cy="-4" r="6" fill="#6fa84f" ${S}/><circle cx="8" cy="5" r="4.500" fill="#d9654f" ${S}/><path d="M15 15l17 17" stroke="${INK}" stroke-width="9" stroke-linecap="round"/></g>`,
  // 16 Vynálezca
  () => body('#8a6a4a', `<path d="M-34 56v60M34 56v60" stroke="#3a2a22" stroke-width="9"/>`) + face({ skin: 0, eyes: 'calm', mouth: 'flat', sweat: false }) + `<path d="M-38-20q-26-8-20-26 14 6 18-6 2-16 18-12 8-14 24-4 16-8 20 8 16-2 14 12 12 12-6 26-10-16-34-14-24 0-34 16z" fill="#e6e6e6" ${S}/><path d="M-46 2q-2-58 46-58t46 58" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-46 2q-2-58 46-58t46 58" fill="none" stroke="#6fa84f" stroke-width="5.500"/><g fill="#6fa84f" ${S}><rect x="-56" y="-12" width="18" height="30" rx="8"/><rect x="38" y="-12" width="18" height="30" rx="8"/></g>`,
  // 17 Grófka Nebojsová
  () => body('#1f3f5b', `<path d="M-22 50q22 40 44 0" fill="#fff" ${S}/><path d="M0 78l9 11-9 13-9-13z" fill="#d9654f" ${S}/>`) + face({ skin: 1, eyes: 'calm', mouth: 'flat', w: 36, h: 47, sweat: false, brow: `<path d="M-27-20l18 5M27-20l-18 5" ${S} stroke-width="4"/>` }) + `<path d="M-40-4q-4-50 40-50t40 50q-8-20-18-26-24 4-44-2-12 10-18 28z" fill="#6b2f2a" ${S}/><path d="M-62-34q62-34 124 0-20 8-62 6t-62-6z" fill="#1f3f5b" ${S}/><path d="M30-42q34-44 46-16-18-4-26 18z" fill="#d9654f" ${S}/>`,
];
export function guestArt(i, fam, late) {
  const f = FAM[fam];
  const bg = late
    ? `<rect width="240" height="190" fill="${f.d}"/><g transform="translate(192 40)"><circle r="21" fill="#fff3c4"/></g>${[[30, 30], [58, 16], [92, 34], [150, 18], [20, 78], [222, 90], [128, 10]].map(([x, y]) => star(x, y, 2)).join('')}`
    : `<rect width="240" height="190" fill="${f.l}"/><g transform="translate(194 42)"><circle r="21" fill="${f.c}"/><circle cx="-9" cy="-5" r="18" fill="${f.l}"/></g>`;
  const pattern = `<g fill="none" stroke="${late ? f.c : f.c}" opacity="${late ? .35 : .5}" stroke-width="3">${Array.from({ length: 7 }, (_, k) => `<path d="M${k * 40 - 10} 190v-70q0-20 20-20t20 20v70"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 240 190" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">${bg}${pattern}<g transform="translate(120 84) scale(1.02)">${P[i]()}</g></svg>`;
}
export const hotelBack = (dark, light, accent, label = '') => `<svg viewBox="0 0 630 880" style="width:100%;height:100%;display:block"><rect width="630" height="880" fill="${dark}"/><rect x="28" y="28" width="574" height="824" rx="26" fill="none" stroke="${light}" stroke-width="6"/><rect x="42" y="42" width="546" height="796" rx="18" fill="none" stroke="${light}" stroke-width="2"/>
${[[90, 110], [170, 80], [300, 120], [470, 90], [540, 160], [120, 220], [520, 250]].map(([x, y]) => star(x, y, 5)).join('')}<circle cx="455" cy="215" r="62" fill="#fff3c4"/><circle cx="432" cy="200" r="54" fill="${dark}"/>
<g stroke="${light}" stroke-width="7" stroke-linejoin="round" fill="${dark}"><path d="M150 720V400h330v320z"/><path d="M125 410L200 320h230l75 90z"/><path d="M265 330V230l50-62 50 62v100z"/><path d="M250 236l65-86 65 86z"/></g>
<g fill="${accent}">${[185, 255, 345, 415].flatMap(x => [440, 530].map(y => (x === 345 && y === 530) ? '' : `<path d="M${x} ${y + 52}v-34q0-18 16-18t16 18v34z"/>`)).join('')}<circle cx="315" cy="270" r="17"/></g><path d="M280 720v-70q0-35 35-35t35 35v70z" fill="${accent}"/><g transform="translate(361 548) scale(.62)">${ghost(0, 0, .8)}</g><path d="M60 720h510" stroke="${light}" stroke-width="7"/>${label ? '' : `<path d="M280 720q-40 40-20 90M350 720q40 40 20 90" fill="none" stroke="${light}" stroke-width="4"/>`}${label ? `<text x="315" y="808" text-anchor="middle" font-family="Alegreya Sans" font-weight="700" font-size="54" letter-spacing="10" fill="${light}">${label}</text>` : ''}</svg>`;
