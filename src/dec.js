// Presné desatinné čísla (BigInt). Peniaze nikdy nepočítame cez float.
const P = (n) => 10n ** BigInt(n);
export class Dec {
  constructor(v, s) { this.v = v; this.s = s; }
  static parse(t) { const m = /^\s*([+-]?)(\d*)(?:\.(\d*))?\s*$/.exec(t ?? ''); if (!m || (!m[2] && !m[3])) return null; const f = m[3] ?? ''; const v = BigInt((m[2] || '0') + f); return new Dec(m[1] === '-' ? -v : v, f.length); }
  static of(x) { return x instanceof Dec ? x : Dec.parse(String(x)); }
  static sum(a) { return a.reduce((x, y) => x.add(y), ZERO); }
  to(s) { return s >= this.s ? this.v * P(s - this.s) : null; }
  add(o) { const s = Math.max(this.s, o.s); return new Dec(this.to(s) + o.to(s), s); }
  neg() { return new Dec(-this.v, this.s); } sub(o) { return this.add(o.neg()); } abs() { return this.v < 0n ? this.neg() : this; }
  mul(o) { return new Dec(this.v * o.v, this.s + o.s); }
  div(o, s = 20) { if (o.v === 0n) return null; const num = this.v * P(s + o.s), den = o.v * P(this.s); return new Dec(num / den, s); }
  // zaokrúhlenie polovice smerom od nuly
  round(s = 2) { if (this.s <= s) return new Dec(this.to(s), s); const d = P(this.s - s), a = this.v < 0n ? -this.v : this.v; const r = (a + d / 2n) / d; return new Dec(this.v < 0n ? -r : r, s); }
  cmp(o) { const d = this.sub(o).v; return d < 0n ? -1 : d > 0n ? 1 : 0; } eq(o) { return this.cmp(o) === 0; } get zero() { return this.v === 0n; } get negative() { return this.v < 0n; }
  decimals() { let v = this.v, s = this.s; while (s > 0 && v % 10n === 0n) { v /= 10n; --s; } return s; }
  toString() { const a = (this.v < 0n ? -this.v : this.v).toString().padStart(this.s + 1, '0'); return (this.v < 0n ? '-' : '') + (this.s ? a.slice(0, -this.s) + '.' + a.slice(-this.s) : a); }
  // slovenský zápis: 1 234,50 (aspoň min desatinných miest, nič sa nezaokrúhľuje)
  sk(min = 2) { const d = Math.max(min, this.decimals()); const [i, f] = this.round(d).toString().replace('-', '').split('.'); return (this.negative ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (f ? ',' + f : ''); }
}
export const ZERO = new Dec(0n, 0);
