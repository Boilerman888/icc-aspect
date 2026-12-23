// icc-aspect v2 – meniul aplicațiilor, ca element HTML propriu: <icc-meniu>. Merge la fel în Preact, în JavaScript simplu și în React.
// Calculator (peste 1080 px): coloană în stânga, cu iconiță și nume. Tabletă și telefon culcat: coloană îngustă, iconița cu numele mic dedesubt.
// Telefon: bară jos cu patru pagini și „Mai mult”. Se pune ÎN antet (header.a2), care îi dă înălțimea; stilul e în punte.css.
//   m.links = [{ href, label, on, nota, ic, nr, scurt }, { label, ic, sub: [{ href, label, nota, on }] }]   (valorile goale se sar)
import { iconitaPentru, svg } from './iconite.js';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const TELEFON = matchMedia('(max-width: 720px)');
const LAT = matchMedia('(min-width: 1081px)');

class IccMeniu extends HTMLElement {
  constructor() {
    super(); this._l = []; this._semn = ''; this._mana = {}; this._foaie = null;
    this._afara = (e) => { if (this._foaie && !this._foaie.contains(e.target) && !e.target.closest?.('[data-m2-deschide]')) this.inchide(); };
    this._esc = (e) => { if (e.key === 'Escape') this.inchide(); };
    this._ruta = () => this.inchide();
    this._latime = () => { this.inchide(); this.deseneaza(); };
  }
  connectedCallback() {
    this.deseneaza(); addEventListener('hashchange', this._ruta); TELEFON.addEventListener('change', this._latime); LAT.addEventListener('change', this._latime);
  }
  disconnectedCallback() {
    this.inchide(); removeEventListener('hashchange', this._ruta); TELEFON.removeEventListener('change', this._latime); LAT.removeEventListener('change', this._latime);
  }
  get links() { return this._l; }
  set links(v) {
    const l = (Array.isArray(v) ? v : []).filter((x) => x && (x.href || x.sub || x.onClick)).map((x) => (x.sub ? { ...x, sub: x.sub.filter(Boolean) } : x));
    const semn = JSON.stringify(l); this._l = l;
    if (semn === this._semn) return;
    this._semn = semn; if (this.isConnected) this.deseneaza();
  }
  activ(x) { return !!(x.on || (x.sub && x.sub.some((s) => s.on))); }
  // o pagină: iconiță, nume, eventual un număr
  leg(x, cls = '') {
    const a = el(x.href ? 'a' : 'button', 'm2-a ' + cls);
    if (x.href) a.href = x.href; else a.type = 'button';
    if (x.ext) { a.target = '_blank'; a.rel = 'noopener'; }
    if (this.activ(x)) a.setAttribute('aria-current', 'page');
    a.innerHTML = svg(x.ic || iconitaPentru(x.label)); a.append(el('span', 't', cls === 'tel' ? x.scurt || x.label : x.label));
    if (x.nr) a.append(el('span', 'n', x.nr));
    a.addEventListener('click', () => { this.inchide(); x.onClick && x.onClick(); });
    return a;
  }
  deseneaza() {
    this.replaceChildren(); this._foaie = null;
    if (!this._l.length) return;
    const nav = el('nav', TELEFON.matches ? 'm2-tel' : 'm2-lat'); nav.setAttribute('aria-label', 'Paginile aplicației');
    if (TELEFON.matches) this.telefon(nav); else for (const x of this._l) nav.append(x.sub ? this.grup(x) : this.leg(x));
    this.append(nav);
  }
  grup(x) {
    const g = el('div', 'm2-g'), b = el('button', 'm2-a'); b.type = 'button'; b.dataset.m2Deschide = '';
    b.innerHTML = svg(x.ic || iconitaPentru(x.label)); b.append(el('span', 't', x.label)); b.insertAdjacentHTML('beforeend', svg('jos', 'm2-ic m2-jos'));
    const on = this.activ(x), larg = LAT.matches, desf = larg && (this._mana[x.label] ?? on);
    b.setAttribute('aria-expanded', String(desf)); if (on && !desf) b.setAttribute('aria-current', 'true');
    b.onclick = () => { if (larg) { this._mana[x.label] = !desf; this.deseneaza(); } else this.foaie([x], b); };
    g.append(b);
    if (desf) { const s = el('div', 'm2-s'); for (const y of x.sub) { const a = this.leg(y, 'mic'); if (y.nota) a.title = y.nota; s.append(a); } g.append(s); }
    return g;
  }
  telefon(nav) {
    const l = this._l, multe = l.length > 5, vizibile = multe ? l.slice(0, 4) : l, rest = multe ? l.slice(4) : [];
    for (const x of vizibile) {
      if (!x.sub) { nav.append(this.leg(x, 'tel')); continue; }
      const b = el('button', 'm2-a tel'); b.type = 'button'; b.dataset.m2Deschide = ''; if (this.activ(x)) b.setAttribute('aria-current', 'page');
      b.innerHTML = svg(x.ic || iconitaPentru(x.label)); b.append(el('span', 't', x.scurt || x.label)); b.onclick = () => this.foaie([x], b); nav.append(b);
    }
    if (!multe) return;
    const b = el('button', 'm2-a tel'); b.type = 'button'; b.dataset.m2Deschide = ''; if (rest.some((x) => this.activ(x))) b.setAttribute('aria-current', 'page');
    b.innerHTML = svg('mai'); b.append(el('span', 't', 'Mai mult')); b.onclick = () => this.foaie(rest, b); nav.append(b);
  }
  // foaia de jos (telefon) sau lista de lângă iconiță (tabletă)
  foaie(l, langa) {
    if (this._foaie && this._langa === langa) return this.inchide();
    this.inchide(); this._langa = langa; langa.setAttribute('aria-expanded', 'true');
    const f = el('div', 'm2-foaie'); f.setAttribute('role', 'dialog'); f.setAttribute('aria-label', l.length === 1 ? l[0].label : 'Celelalte pagini');
    const c = el('div', 'm2-corp');
    for (const x of l) {
      if (!x.sub) { c.append(this.leg(x)); continue; }
      c.append(el('div', 'm2-titlu', x.label));
      for (const y of x.sub) { const a = this.leg(y); if (y.nota) a.querySelector('.t').append(el('small', '', y.nota)); c.append(a); }
    }
    f.append(c); this.append(f); this._foaie = f;
    if (!TELEFON.matches) { const r = langa.getBoundingClientRect(); c.style.left = r.right + 6 + 'px'; c.style.top = Math.max(8, Math.min(r.top, innerHeight - c.offsetHeight - 8)) + 'px'; }
    else f.addEventListener('click', (e) => { if (e.target === f) this.inchide(); });
    setTimeout(() => document.addEventListener('pointerdown', this._afara)); document.addEventListener('keydown', this._esc);
    c.querySelector('a,button')?.focus({ preventScroll: true });
  }
  inchide() {
    if (!this._foaie) return;
    this._foaie.remove(); this._foaie = null; this._langa?.setAttribute('aria-expanded', 'false'); this._langa = null;
    document.removeEventListener('pointerdown', this._afara); document.removeEventListener('keydown', this._esc);
  }
}
if (!customElements.get('icc-meniu')) customElements.define('icc-meniu', IccMeniu);
