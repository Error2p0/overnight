// Sadzba: strany A4 ako SVG v milimetroch. Každý text sa meria, zalamuje a podľa potreby zmenší.
// Ak sa nezmestí ani pri najmenšej veľkosti, zapíše sa chyba do `issues` (testy ju nesmú nájsť).
import METRICS from './metrics.json' with { type: 'json' };
export const PT = 0.3528; // mm na bod
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function width(str, font, size) { const m = METRICS[font]; let w = 0; for (const c of str) w += m[c] ?? m['?']; return w * size * PT; }
export const missing = (str, font) => [...str].filter(c => !(c in METRICS[font]));
export function wrap(str, font, size, maxW) {
  const lines = []; for (const para of String(str).split('\n')) { let line = ''; for (const w of para.split(' ')) { const t = line ? line + ' ' + w : w; if (width(t, font, size) <= maxW || !line) line = t; else { lines.push(line); line = w; } } lines.push(line); } return lines;
}
export class Page {
  constructor(label, w = 210, h = 297) { this.label = label; this.w = w; this.h = h; this.out = []; this.issues = []; this.texts = []; this.boxes = []; }
  raw(s) { this.out.push(s); return this; }
  rect(x, y, w, h, o = {}) { return this.raw(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 0}" fill="${o.fill ?? 'none'}" stroke="${o.stroke ?? 'none'}" stroke-width="${o.sw ?? 0.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`); }
  line(x1, y1, x2, y2, o = {}) { return this.raw(`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${o.stroke ?? '#2b2b3a'}" stroke-width="${o.sw ?? 0.4}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`); }
  art(svg, x, y, size, o = {}) { const k = size / 120; return this.raw(`<g transform="translate(${x} ${y}) scale(${k})"${o.opacity ? ` opacity="${o.opacity}"` : ''}>${svg}</g>`); }
  // Vráti y pod posledným riadkom. box: {maxW, maxH}
  text(str, x, y, o = {}) {
    const { font = 'Andika', size = 12, min = 8, maxW = 1e9, maxH = 1e9, align = 'left', color = '#2b2b3a', lh = 1.32, mirror = false, flip = false, oneLine = false } = o; str = String(str);
    let sz = size, lines; for (; ; sz -= 0.5) { lines = oneLine ? str.split('\n') : wrap(str, font, sz, maxW); const wide = Math.max(...lines.map(l => width(l, font, sz))); if ((wide <= maxW + 0.01 && lines.length * sz * PT * lh <= maxH + 0.01)) break; if (sz <= min) { this.issues.push(`${this.label}: text sa nezmestil „${str.slice(0, 50)}“`); break; } }
    const miss = missing(str.replace(/\n/g, ''), font); if (miss.length) this.issues.push(`${this.label}: chýba znak ${miss.join('')}`);
    const fam = font === 'AndikaBold' ? 'font-family="Andika" font-weight="bold"' : `font-family="${font}"`; const step = sz * PT * lh; const H = lines.length * step;
    const mid = align === 'center' ? x : align === 'right' ? x - maxW / 2 : x + maxW / 2;
    const parts = lines.map((l, i) => { const w = width(l, font, sz), lx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, ly = y + step * i + sz * PT * 1.02; if (lx < -0.01 || lx + w > this.w + 0.01 || ly > this.h) this.issues.push(`${this.label}: text mimo strany „${l.slice(0, 40)}“`); const row = flip ? lines.length - 1 - i : i, bx = flip || mirror ? 2 * mid - lx - w : lx; if (l.trim()) this.occupy(bx, y + step * row + sz * PT * 0.28, w, sz * PT * 0.82, l); return `<text x="${lx.toFixed(2)}" y="${ly.toFixed(2)}">${esc(l)}</text>`; }).join('');
    let t = `<g ${fam} font-size="${(sz * PT).toFixed(3)}" fill="${color}">${parts}</g>`;
    const cx = align === 'center' ? x : align === 'right' ? x - maxW / 2 : x + maxW / 2;
    if (mirror) t = `<g transform="translate(${(2 * cx).toFixed(2)} 0) scale(-1 1)">${t}</g>`; if (flip) t = `<g transform="rotate(180 ${cx.toFixed(2)} ${(y + H / 2).toFixed(2)})">${t}</g>`;
    this.out.push(t); this.texts.push(str); this.lastSize = sz; return y + H;
  }
  // Zaregistruje obsadenú plochu a ohlási prekrytie s iným textom alebo odznakom.
  occupy(x, y, w, h, what) { for (const b of this.boxes) if (Math.min(x + w, b.x + b.w) - Math.max(x, b.x) > 0.3 && Math.min(y + h, b.y + b.h) - Math.max(y, b.y) > 0.3) this.issues.push(`${this.label}: „${what.slice(0, 30)}“ sa prekrýva s „${b.what.slice(0, 30)}“`); this.boxes.push({ x, y, w, h, what }); return this; }
  svg() { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}mm" height="${this.h}mm"><rect width="${this.w}" height="${this.h}" fill="#fff"/>${this.out.join('')}</svg>`; }
}
