# icc-aspect

Repo PUBLIC cu aspectul comun al aplicațiilor Instalcorp (decizia D77). Codul proiectului în platformă: `platforma`.

Instrucțiunile complete interne de lucru sunt în `AGENTS.md` și `.agents/rules/` din repo-ul privat `platforma-icc`; aici doar regulile publice ale repo-ului:
- Fără date interne, sigle, nume de clienți, chei sau logică de aplicație: repo-ul este public.
- O schimbare de aspect vizibil = dosar nou (`v2/`); o reparație = etichetă nouă în același dosar. Se trece în `CHANGELOG.md`.
- Înainte de commit: `npm run verifica`. Etichetele (`vX.Y.Z`) nu se mută și nu se șterg.
- Răspunsuri în română, fără coduri interne neexplicate.
- Etichetele le creează robotul (`.github/workflows/eticheta.yml`) din versiunea din `package.json`, la fiecare schimbare pe `main`; nu se împing de mână.
