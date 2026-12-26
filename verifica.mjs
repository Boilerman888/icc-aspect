// Verificarea fiecărei versiuni: JS fără erori de sintaxă, conformitate REGULI.md, igienă repo public și tema compilată cu Tailwind v4.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';

const REGEX_IGIENA = [
  { nume: 'adresă de email reală', re: /[a-z0-9._%+-]+@(?!example\.)[a-z0-9.-]+\.[a-z]{2,}/i },
  { nume: 'număr de telefon', re: /\b(?:\+40|0040|0)7\d{8}\b/ },
  { nume: 'cheie / token secret', re: /\b(?:sk-[a-zA-Z0-9]{16,}|eyJ[a-zA-Z0-9_-]{20,}\.[a-zA-Z0-9_-]{10,}|sb_secret_[a-zA-Z0-9_-]+|ghp_[a-zA-Z0-9]{20,}|sbp_[a-zA-Z0-9]{20,})\b/ },
];

function verificaReguli(v, fisier, text) {
  const cale = `${v}/${fisier}`;
  for (const { nume, re } of REGEX_IGIENA) {
    const m = text.match(re);
    if (m) throw new Error(`${cale}: conține ${nume} (${m[0]}) — repo-ul este public`);
  }
  if (fisier.endsWith('.js')) {
    // Exemple de utilizare <icc-utilizator nume="..."> trebuie să rămână generice („Prenume Nume”)
    for (const m of text.matchAll(/<icc-utilizator[^>]*\bnume="([^"]+)"/g)) {
      if (m[1] !== 'Prenume Nume') throw new Error(`${cale}: exemplu <icc-utilizator nume="${m[1]}"> trebuie să fie generic ("Prenume Nume")`);
    }
    // Comentarii cu liste de nume proprii de persoane (ex. „(Nume1, Nume2, Nume3, …)”) nu au ce căuta în repo public
    for (const m of text.matchAll(/\/\/.*?\(([A-ZĂÂÎȘȚ][a-zăâîșț]+,\s*[A-ZĂÂÎȘȚ][a-zăâîșț]+,\s*[A-ZĂÂÎȘȚ][a-zăâîșț]+[^)]*)\)/g)) {
      throw new Error(`${cale}: posibilă listă de nume interne în comentariu (${m[1]})`);
    }
    // REGULI.md 1: fără colțuri tip pastilă (999px / 9999px) în piesele JS (ex. .icq-chip)
    const pastila = text.match(/border-radius\s*:\s*999\d?px/i);
    if (pastila) throw new Error(`${cale}: încalcă REGULI.md #1 (${pastila[0]} — folosește raza temei, nu pastilă)`);
    if (fisier === 'intrebari.js') {
      const chip = text.match(/\.icq-chip\{[^}]*\}/);
      if (chip && /999\d?px|rounded-full/i.test(chip[0])) {
        throw new Error(`${cale}: .icq-chip nu are voie să fie pastilă (REGULI.md #1)`);
      }
    }
    // REGULI.md 4: greutate text maxim semibold (600)
    const fw = text.match(/font-weight\s*:\s*(6[1-9]\d|[7-9]\d\d|bold\b)/i) || text.match(/\bfont-(?:bold|extrabold|black)\b/);
    if (fw) throw new Error(`${cale}: încalcă REGULI.md #4 (${fw[0]} — maxim font-weight 600)`);
  }
  if (fisier === 'tema.css' || fisier === 'punte.css') {
    const fw = text.match(/font-weight\s*:\s*(6[1-9]\d|[7-9]\d\d|bold\b)/i) || text.match(/\bfont-(?:bold|extrabold|black)\b/);
    if (fw) throw new Error(`${cale}: încalcă REGULI.md #4 (${fw[0]} — maxim font-weight 600)`);
  }
}

const versiuni = readdirSync('.').filter((d) => /^v\d+$/.test(d) && statSync(d).isDirectory());
for (const v of versiuni) {
  const fisiere = readdirSync(v);
  for (const f of fisiere.filter((f) => f.endsWith('.js'))) execSync(`node --check ${v}/${f}`, { stdio: 'inherit' });
  for (const f of fisiere.filter((f) => f.endsWith('.js') || f.endsWith('.css'))) {
    verificaReguli(v, f, readFileSync(`${v}/${f}`, 'utf8'));
  }
  console.log(`${v}: sintaxă, REGULI.md și igienă repo public ok`);
  if (!existsSync('node_modules/.bin/tailwindcss')) {
    throw new Error(`${v}: lipsește node_modules/.bin/tailwindcss — rulează npm ci pentru verificarea Tailwind`);
  }
  mkdirSync('.proba', { recursive: true });
  const importClasic = existsSync(`${v}/clasic.css`) ? `@layer legacy, theme, base, components, utilities;\n@import "../${v}/clasic.css" layer(legacy);\n` : "";
  const importPunte = existsSync(`${v}/punte.css`) ? `@import "../${v}/punte.css";\n` : "";
  writeFileSync(`.proba/${v}.css`, `${importClasic}@import "tailwindcss";\n@import "../${v}/tema.css";\n${importPunte}`);
  execSync(`npx tailwindcss -i .proba/${v}.css -o .proba/${v}.out.css`, { stdio: 'inherit' });
  const n = statSync(`.proba/${v}.out.css`).size;
  if (n < 10000) throw new Error(`${v}: CSS prea mic (${n} B)`);
  console.log(`${v}: ok (${n} B)`);
}
