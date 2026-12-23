// icc-aspect v2 – antetul aplicațiilor Preact: banda de sus (sigla, numele aplicației, contul) și meniul paginilor (meniu.js).
// Aceeași folosire ca în v1: creeazaAntet({ html, useState, useEffect }) → { Antet, ThemeToggle, navLink }.
// În plus: start = numele paginii de început (prima din meniu, ex. „Registru”); fără el, prima e „Acasă”; start=${false} o scoate.
import { creeazaAntet as v1 } from '../v1/antet.js';
import '../v1/cont.js';
import './meniu.js';

export { PORTAL, SIGLA_LINK, NUME_APP, navLink } from '../v1/antet.js';

export function creeazaAntet(p) {
  const { html } = p, vechi = v1(p);
  function Antet({ brand, home = '#/', links = [], right, cod, sb, aplicatii, cont, start = 'Acasă' }) {
    const l = links.filter((x) => x && (x.href || x.sub));
    const alta = l.some((x) => x.on || (x.sub && x.sub.some((s) => s && s.on)));
    const toate = start && !l.some((x) => x.href === home) ? [{ href: home, label: start.label || start, ic: start.ic, on: start.on ?? !alta }, ...l] : l;
    return html`<header class="a2" data-ro>
      <div class="a2-in">
        <icc-aplicatie nume=${brand} acasa=${home} cod=${cod} sb=${sb} aplicatii=${aplicatii}></icc-aplicatie>
        <div class="a2-dr">${cont || right}</div>
      </div>
      <icc-meniu links=${toate}></icc-meniu>
    </header>`;
  }
  return { ...vechi, Antet };
}
