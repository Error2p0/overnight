// Stiahne oficiálne pravidlá a ukážky OpenPEPPOL na porovnávacie testy (do tests/rules-cache, necommituje sa).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const B = 'https://raw.githubusercontent.com/OpenPEPPOL/peppol-bis-invoice-3/master/rules/', dir = new URL('../tests/rules-cache/', import.meta.url).pathname; fs.mkdirSync(dir, { recursive: true });
const units = 'F001 P0100 P0101 P0112 R001 R002 R003 R004 R005 R007 R010 R020 R040 R041 R042 R043 R044 R046 R051 R053 R054 R055 R061 R080 R100 R101 R110 R111 R120 R121 R130'.split(' ');
const list = [['sch/PEPPOL-EN16931-UBL.sch'], ['sch/CEN-EN16931-UBL.sch'], ...units.map(u => [`unit-UBL-PEPPOL/PEPPOL-EN16931-${u}.xml`])];
for (const [f] of list) { const out = dir + f.split('/').pop(); try { execFileSync('curl', ['-sfL', '--retry', '3', '-o', out, B + f]); console.log('ok', f); } catch { console.log('CHÝBA', f); } }
