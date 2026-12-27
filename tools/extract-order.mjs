// Zo stromu údajov, ktorý zverejňuje OpenPEPPOL, vyrobí src/order.js: povolené údaje a ich poradie v každej časti.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { parseXml, kid, kids } from '../src/xml.js';
const B = 'https://raw.githubusercontent.com/OpenPEPPOL/peppol-bis-invoice-3/master/structure/syntax/'; const memo = {}; const get = (f) => memo[f] ??= parseXml(execFileSync('curl', ['-sSf', B + f]).toString()); const term = (e) => kid(e, 'Term').text.trim().replace(/^\w+:/, '');
const out = {}; const flat = (e) => e.kids.flatMap(k => k.name === 'Element' ? [k] : k.name === 'Include' ? (r => r.name === 'Element' ? [r] : flat(r))(get(k.text.trim())) : []);
function walk(e, p) { const ch = flat(e); if (!ch.length) return; const o = out[p] ??= []; for (const c of ch) { const t = term(c); if (!o.includes(t)) o.push(t); walk(c, p + '/' + t); } }
for (const [f, r] of [['ubl-invoice.xml', 'Invoice'], ['ubl-creditnote.xml', 'CreditNote']]) walk(kid(get(f), 'Document'), r);
fs.writeFileSync(new URL('../src/order.js', import.meta.url), '// Vygenerované zo zoznamu údajov Peppol (tools/extract-order.mjs): časť dokladu -> údaje v povinnom poradí\nexport const ORDER = {\n' + Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v.join(' '))}`).join(',\n') + '\n};\n'); console.log(Object.keys(out).length, 'častí'); void kids;
