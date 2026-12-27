// Malý prísny XML parser. Bez DTD a externých entít (ochrana pred útokmi), s číslami riadkov pre zrozumiteľné chyby.
// Uzol: { name, ns, pre, attrs:{}, kids:[], text, line }
export class XmlError extends Error { constructor(msg, line) { super(msg); this.line = line; } }
const ENT = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
export function decodeBytes(buf) {
  const u = new Uint8Array(buf); let enc = 'utf-8';
  if (u[0] === 0xff && u[1] === 0xfe) enc = 'utf-16le'; else if (u[0] === 0xfe && u[1] === 0xff) enc = 'utf-16be';
  else if (!(u[0] === 0xef && u[1] === 0xbb && u[2] === 0xbf)) { const m = /^\s*<\?xml[^>]*encoding\s*=\s*["']([\w.:-]+)["']/.exec(String.fromCharCode(...u.subarray(0, 200))); if (m) enc = m[1].toLowerCase(); }
  let dec; try { dec = new TextDecoder(enc, { fatal: true }); } catch { throw new XmlError(`Súbor používa kódovanie „${enc}“, ktoré nepoznáme.`, 1); }
  try { return dec.decode(u); } catch { throw new XmlError(`Súbor tvrdí, že je v kódovaní ${enc}, ale obsahuje znaky, ktoré doň nepatria. Zrejme je poškodený alebo zle uložený.`, 1); }
}
export function parseXml(src) {
  if (src.charCodeAt(0) === 0xfeff) src = src.slice(1);
  let i = 0; const n = src.length; let line = 1, counted = 0;
  const at = (p = i) => { for (let k = src.indexOf('\n', counted); k !== -1 && k < p; k = src.indexOf('\n', counted)) { ++line; counted = k + 1; } return line; };
  const fail = (m, p) => { throw new XmlError(m, at(p)); };
  const unent = (s, p) => s.indexOf('&') < 0 ? s : s.replace(/&(#x[0-9a-fA-F]+|#\d+|\w+)?(;?)/g, (all, e, semi) => { if (!e || !semi) fail('Znak & musí byť v XML zapísaný ako &amp;amp;.'.replace('&amp;amp;', '&amp;'), p); if (e[0] === '#') { const c = e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1); if (!(c === 9 || c === 10 || c === 13 || (c >= 32 && c <= 0x10ffff && !(c >= 0xd800 && c <= 0xdfff)))) fail(`Nepovolený znak &${e};.`, p); return String.fromCodePoint(c); } if (!(e in ENT)) fail(`Neznáma skratka &${e};.`, p); return ENT[e]; });
  const root = { kids: [], text: '' }; const stack = [root]; let ns = { xml: 'xml' }; const nsStack = []; let seen = false;
  while (i < n) {
    if (src[i] !== '<') { let j = src.indexOf('<', i); if (j < 0) j = n; const raw = src.slice(i, j); if (stack.length === 1) { if (raw.trim()) fail(seen ? 'Za koncom dokumentu je ešte ďalší text.' : 'Toto nie je XML súbor.', i); } else if (raw.trim()) stack[stack.length - 1].text += unent(raw, i); i = j; continue; }
    if (src.startsWith('<!--', i)) { const j = src.indexOf('-->', i + 4); if (j < 0) fail('Poznámka v XML nie je ukončená.', i); i = j + 3; continue; }
    if (src.startsWith('<![CDATA[', i)) { const j = src.indexOf(']]>', i); if (j < 0 || stack.length === 1) fail('Blok CDATA nie je ukončený.', i); stack[stack.length - 1].text += src.slice(i + 9, j); i = j + 3; continue; }
    if (src.startsWith('<?', i)) { const j = src.indexOf('?>', i); if (j < 0) fail('Úvodná značka XML nie je ukončená.', i); i = j + 2; continue; }
    if (src.startsWith('<!', i)) fail('Súbor obsahuje definíciu DOCTYPE. Do faktúry nepatrí a z bezpečnostných dôvodov ju neotvárame.', i);
    if (src[i + 1] === '/') { const j = src.indexOf('>', i); if (j < 0) fail('Súbor je useknutý uprostred značky.', i); const name = src.slice(i + 2, j).trim(); const top = stack.pop(); if (!stack.length) fail(`Značka </${name}> nemá začiatok.`, i); if (top.q !== name) fail(`Značka <${top.q}> z riadku ${top.line} nie je ukončená, namiesto nej prišla </${name}>.`, i); if (top.kids.length) top.text = top.text.trim(); ns = nsStack.pop(); i = j + 1; continue; }
    const start = i; let j = i + 1; const re = /[\s/>]/g; re.lastIndex = j; const e = re.exec(src); if (!e) fail('Súbor je useknutý uprostred značky.', i); const q = src.slice(j, e.index); if (!/^[A-Za-z_][\w.-]*(:[A-Za-z_][\w.-]*)?$/.test(q)) fail(`Neplatný názov značky „${q.slice(0, 30)}“.`, i); j = e.index;
    const attrs = {}; let selfClose = false; const attrRe = /\s*(?:([A-Za-z_][\w.:-]*)\s*=\s*("[^"<]*"|'[^'<]*')|(\/?>))/y;
    for (; ;) { attrRe.lastIndex = j; const m = attrRe.exec(src); if (!m) fail(j >= n || src.indexOf('>', j) < 0 ? 'Súbor je useknutý uprostred značky.' : `Chyba v zápise značky <${q}>.`, start); j = attrRe.lastIndex; if (m[3]) { selfClose = m[3] === '/>'; break; } if (m[1] in attrs) fail(`Značka <${q}> má dvakrát údaj ${m[1]}.`, start); attrs[m[1]] = unent(m[2].slice(1, -1), start); }
    nsStack.push(ns); for (const a in attrs) if (a === 'xmlns' || a.startsWith('xmlns:')) { if (ns === nsStack[nsStack.length - 1]) ns = { ...ns }; ns[a === 'xmlns' ? '' : a.slice(6)] = attrs[a]; }
    const c = q.indexOf(':'), pre = c < 0 ? '' : q.slice(0, c); if (pre && !(pre in ns)) fail(`Predpona „${pre}:“ nie je v súbore zavedená.`, start);
    const node = { name: c < 0 ? q : q.slice(c + 1), q, pre, ns: ns[pre] ?? '', attrs, kids: [], text: '', line: at(start) };
    if (stack.length === 1) { if (seen) fail('Súbor má viac hlavných značiek.', start); seen = true; } stack[stack.length - 1].kids.push(node);
    if (selfClose) ns = nsStack.pop(); else { stack.push(node); if (stack.length > 200) fail('Súbor má priveľa vnorených značiek.', start); } i = j;
  }
  if (stack.length > 1) fail(`Súbor nie je celý. Značka <${stack[stack.length - 1].q}> z riadku ${stack[stack.length - 1].line} nie je ukončená.`, n); if (!seen) fail('Súbor je prázdny.', 0); return root.kids[0];
}
export const kid = (node, name) => { if (node) for (const k of node.kids) if (k.name === name) return k; return null; };
export const kids = (node, name) => node ? node.kids.filter(k => k.name === name) : [];
export const path = (node, p) => { for (const s of p.split('/')) { node = kid(node, s); if (!node) return null; } return node; };
export const txt = (node, p) => { const x = p ? path(node, p) : node; return x ? x.text.trim() : ''; };
