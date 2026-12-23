// icc-aspect v2 – iconițele meniului: aceeași grosime de linie, același desen în toate aplicațiile.
// O pagină din meniu primește iconița după numele ei; aplicația poate cere alta cu { ic: 'cheie' }.
const D = {
  acasa: '<path d="M4 11.2 12 4l8 7.2V20h-5.500v-5.500h-5V20H4z"/>',
  grafic: '<path d="M4 19h16M5 15l4-5 4 3 6-7"/>',
  oameni: '<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7" r="3.5"/><path d="M22 20v-1.5a4 4 0 0 0-3-3.85M15.500 3.65a3.500 3.500 0 0 1 0 6.700"/>',
  om: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  foaie: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  sablon: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M10 9v11"/>',
  semnat: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 16c1.500-3 2.500-3 3 0 .600-1.500 1.500-1.500 3 0"/>',
  bon: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.500 8h5M9.500 12h5"/>',
  bani: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.600"/><path d="M6.500 12h.01M17.500 12h.01"/>',
  intra: '<path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M4 20h16"/>',
  iese: '<path d="M12 15V4M7.500 8.500 12 4l4.500 4.500M4 20h16"/>',
  banca: '<path d="M4 9.500 12 4l8 5.500zM5.500 9.500V17M10 9.500V17M14 9.500V17M18.500 9.500V17M4 20h16"/>',
  calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',
  ceas: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  cheie: '<path d="M14.500 6.500a4 4 0 0 0-5.400 5l-5.600 5.600 3.400 3.400 5.600-5.600a4 4 0 0 0 5-5.400l-2.500 2.500-3-.500-.500-3z"/>',
  flacara: '<path d="M12 21a6 6 0 0 0 6-6c0-4.500-4-6-4-11-3 1.500-5 4-5 7-1-.500-1.500-1.500-1.500-2.500C6 10 6 12.500 6 15a6 6 0 0 0 6 6z"/>',
  cutie: '<path d="m12 3 8 4.500v9L12 21l-8-4.500v-9z"/><path d="m4 7.500 8 4.500 8-4.500M12 12v9"/>',
  scut: '<path d="M12 3 5 6v5.500c0 4.500 3 7.800 7 9.500 4-1.700 7-5 7-9.500V6z"/><path d="m9 12 2.200 2.200L15.200 10"/>',
  masina: '<path d="M4 16v-4l2-5.500h12L20 12v4z"/><path d="M4 12h16"/><circle cx="7.500" cy="17" r="1.800"/><circle cx="16.500" cy="17" r="1.800"/>',
  dosar: '<path d="M3.500 6.500h6l2 2.500h9v10.500h-17z"/>',
  sigiliu: '<circle cx="12" cy="9" r="5.500"/><path d="m8.500 13.500-1.500 7 5-2.500 5 2.500-1.500-7"/>',
  telefon: '<path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15 15 0 0 1 4.500 5.500a2 2 0 0 1 2-2z"/>',
  lista: '<path d="M8.500 6H20M8.500 12H20M8.500 18H20M4 6h.01M4 12h.01M4 18h.01"/>',
  uneste: '<path d="M5 4v4a4 4 0 0 0 4 4h10M5 20v-4a4 4 0 0 1 4-4M15.500 8.500 19 12l-3.500 3.500"/>',
  dublu: '<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2"/><path d="M15.500 8.500V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.500a2 2 0 0 0 2 2h2.500"/>',
  harta: '<path d="m3.500 6 5.500-2 6 2 5.500-2v14l-5.500 2-6-2-5.500 2zM9 4v14M15 6v14"/>',
  bifa: '<circle cx="12" cy="12" r="8.500"/><path d="m8.500 12.300 2.400 2.400 4.800-5"/>',
  carte: '<path d="M5 19V5.500A2.500 2.500 0 0 1 7.500 3H19v18H7a2 2 0 0 1 0-4h12"/>',
  cos: '<path d="M3 4h2.500l2.200 11h10.500l2-8H6.500"/><circle cx="9" cy="19.300" r="1.400"/><circle cx="16.800" cy="19.300" r="1.400"/>',
  cadou: '<path d="M4 11h16v9.500H4zM3 7.500h18V11H3zM12 7.500v13M12 7.500C9 7.500 7.500 6.500 7.500 5S10 3 12 7.500C14 3 16.500 3.500 16.500 5s-1.500 2.500-4.500 2.500"/>',
  luna: '<path d="M20 13.500A8 8 0 1 1 10.500 4a6.500 6.500 0 0 0 9.500 9.500z"/>',
  procent: '<path d="M18.500 5.500l-13 13"/><circle cx="7.500" cy="7.500" r="2.500"/><circle cx="16.500" cy="16.500" r="2.500"/>',
  creste: '<path d="M4 17l5.500-6 4 3.500L20 7M15 7h5v5"/>',
  mesaj: '<path d="M4 5h16v11.500H10L5.500 20v-3.500H4z"/>',
  setari: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',
  mai: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="2.600"/>',
  jos: '<path d="m7 10 5 5 5-5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
};
// numele paginii (fără diacritice) → iconița; prima potrivire câștigă
const DUPA = [
  [/^(dashboard|panou|acasa|privire|start)/, 'grafic'], [/^azi/, 'calendar'], [/dublur/, 'dublu'], [/unir/, 'uneste'], [/telefon/, 'telefon'],
  [/client|oameni|persoan|utilizator/, 'oameni'], [/lead/, 'mesaj'], [/registru unic|registre|registru/, 'lista'], [/sablo/, 'sablon'], [/contract|acte/, 'semnat'],
  [/catalog|stoc|produse|materiale|depozit/, 'cutie'], [/achizit|necesar/, 'cos'], [/scaden/, 'calendar'], [/incasar/, 'intra'], [/plati|plata/, 'iese'], [/bifat|verificat/, 'bifa'],
  [/furnizor/, 'cutie'], [/cec/, 'bon'], [/extras|banc/, 'banca'], [/^ics$|firme/, 'dosar'], [/iscir/, 'scut'], [/anre|gaz/, 'flacara'], [/financiar|decont|remuner|salar|pret/, 'bani'],
  [/voucher|bonus/, 'cadou'], [/pontaj|ore|overtime/, 'ceas'], [/calcul/, 'procent'], [/factur/, 'bon'], [/simul/, 'creste'], [/^luna/, 'calendar'], [/admin|setari|configur/, 'setari'],
  [/absen|concedi|zile/, 'calendar'], [/ssm|psi|instruir|autoriza/, 'scut'], [/masin|auto|flota|vehicul/, 'masina'], [/scul/, 'cheie'], [/revizi|interven|service|reparat/, 'cheie'],
  [/sigili/, 'sigiliu'], [/lucrar|dosar|proiect/, 'dosar'], [/bibliot|normativ|ghid|ajutor/, 'carte'], [/harta|teren|adres/, 'harta'], [/sarcin/, 'bifa'], [/raport|import/, 'foaie'],
];
export const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
export const iconitaPentru = (nume) => { const n = norm(nume); return (DUPA.find(([r]) => r.test(n)) || [, 'foaie'])[1]; };
export const svg = (nume, cls = 'm2-ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${D[nume] || D.foaie}</svg>`;
