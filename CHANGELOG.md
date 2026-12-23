# Istoric versiuni

## Ciornă, fără etichetă: v2 – 22.12.2026
- Dosar nou `v2/`: așezarea comună a ecranelor (meniu, listă, fișă; coș și bon; tablă pe zile), peste jetoanele din v1.
  `v2/tema.css` = tema din v1 plus `v2/asezare.css`. Nimic din v1 nu se schimbă.
- Regulile v2 se aplică numai în interiorul clasei `.icc2`, deci o pagină veche din aceeași aplicație rămâne cum e.
- 23.12.2026: `v2/punte.css` trece o aplicație cu v1 la aspectul nou fără rescrierea paginilor, doar când pagina are
  `<html data-aspect="2">`; `v2/meniu.js` (`<icc-meniu>`) desenează meniul: stânga pe calculator, coloană îngustă pe tabletă, bară jos
  pe telefon. `v2/antet.js` și `v2/ui.js` sunt variantele Preact. `v2/stil.css` schimbă doar stilul, pentru aplicațiile cu meniul lor.
- Versiunea din `package.json` se urcă la 2.0.0 abia când aspectul e aprobat; până atunci nicio aplicație nu îl folosește.

## v1.14.1 – 11.12.2026 (reparație)
- `intrebari.js`: pe telefon, bara „N întrebări de la Ion · Răspunde” nu mai acoperă meniul „Aplicațiile tale” (sau meniul contului)
  deschis din antet (Ion, 11.12). Bara primește un strat imediat sub antet (z-index-ul antetului minus 1), deci meniurile din antet
  stau deasupra ei. Antetele lipite fără z-index primesc 41.

## v1.14.0 – 06.12.2026
- `intrebari.js`: ferestrele vin pe rând (Ion, 06.12). Se vede doar cea mai nouă (cele urgente înainte), cu „încă N” în colț
  în locul săgeților „1/3”; după „Am citit”, „Trimite” sau „Mai târziu” vine următoarea.
- „Mai târziu” (și X, Esc, clic lângă fereastră) amână doar fereastra de pe ecran, nu pe toate; ea revine la ora fixă următoare.
- Fiecare fereastră se notează „arătată” abia când apare pe ecran, deci una nevăzută revine și după reîncărcarea paginii.
- Fără migrație: folosește aceleași funcții (`afisat`, `trimite`).

## v1.13.0 – 26.11.2026
- `intrebari.js`: anunțuri (Ion, 26.11). Un set cu `anunt = true` apare în aceeași fereastră ca întrebările, cu textul anunțului
  și două butoane: „Citește mai târziu” (revine la ora fixă următoare) și „Am citit” (Ion vede ora la „Răspunsuri noi”).
  Eticheta din antet spune „N anunț/anunțuri”; pe telefon bara spune „un anunț de la Ion” cu butonul „Citește”.
- Are nevoie de migrația `intrebari` „anunțuri” din 26.11 (coloana `anunt`; anunțul nou apare imediat, fără ora fixă).

## v1.12.0 – 26.11.2026
- `intrebari.js`: trimitere parțială (Ion, 26.11). Un singur buton „Trimite”, care trimite tot ce e completat, chiar dacă nu e tot.
  Răspunsurile trimise ies din formular; întrebările rămase apar ca listă restrânsă (cu numerotare nouă) și revin la 10, 13 și 15.
  În antet: „N trimise” lângă numărul întrebărilor rămase. „Istoricul meu” arată răspunsurile deja trimise (90 de zile, doar citire).
- Panoul lui Ion: și trimiterile parțiale apar la „Răspunsuri noi”, cu „Trimis parțial (X/Y)”.
- Are nevoie de migrația `intrebari` din 26.11 (funcția `istoric`, coloanele `trimise` și `partial_la`).

## v1.11.1 – 25.11.2026 (reparație)
- `intrebari.js`: eticheta și fereastra apar doar cât se vede cercul cu inițiale (nu pe ecranul de intrare sau după „Ieși”);
  supravegherea antetului se face cel mult o dată pe cadru, ca să nu încetinească aplicațiile care redesenează des.

## v1.11.0 – 25.11.2026
- `intrebari.js` (nou): întrebările lui Ion și ale firelor către colegi, în orice aplicație (aprobat de Ion pe 25.11).
  Colegul care are întrebări nerăspunse vede în antet eticheta „N seturi de întrebări”; pe calculator formularul apare singur
  o dată la 10:00, 13:00 și 15:00 (ora României), doar în tabul la care se uită; „Mai târziu” îl amână până la ora următoare.
  Pe telefon și tabletă nu apare nimic singur: o bară sub antet cu „Răspunde” deschide formularul ca foaie de jos.
  Fiecare răspuns se salvează singur; un set trimis într-un tab se închide în toate taburile și aplicațiile (timp real, schema `intrebari`).
- Ion (administratorul) vede eticheta verde „N răspunsuri noi” (sau gri „N seturi deschise”) și panoul cu răspunsurile,
  cine a deschis și cine a amânat; „Am văzut” și „Redeschide”.
- Pornește singur din `<icc-aplicatie>`, `<icc-vasile>` și `<icc-tasker>` când primesc clientul Supabase; aplicațiile doar urcă versiunea.
  `cont.js` păstrează locul etichetei când redesenează cercul cu inițiale.

## v1.10.0 – 18.11.2026
- Pe telefon (ecran sub 640 px, ținut în picioare, sau telefon culcat), butoanele lui Vasile și Tasker nu mai plutesc în colțul
  din dreapta-jos (acopereau „Salvează”, barele de jos și finalul fișelor): stau mici (30 px) în antet, chiar în stânga cercului
  cu inițiale (varianta A aleasă de Ion pe 18.11). Cifra roșie de pe Tasker arată sarcinile noi; fără sarcini noi nu apare nicio cifră.
  Cine nu are Tasker vede doar butonul lui Vasile. O atingere deschide panoul, ca până acum.
- Dacă antetul nu încape pe un rând (telefoane înguste, de 360–375 px), Tasker se așază peste marginea lui Vasile și, la nevoie,
  amândoi se micșorează (28, apoi 26 px). Se verifică din nou la rotirea telefonului și când aplicația își completează antetul.
- Pe tabletă și pe calculator nu se schimbă nimic. Dacă cercul cu inițiale nu se vede (ex. ecranul de intrare), butoanele rămân plutitoare.
- `doc.js` (nou): locul din antet; `cont.js` păstrează locul când redesenează cercul cu inițiale. Aplicațiile doar urcă versiunea.

## v1.9.0 – 14.11.2026
- `mfa.js` (nou): codul de pe telefon (MFA). `pazaMfa(sb)` arată fereastra „Codul de pe telefon” peste aplicație când contul are codul activat
  și sesiunea e doar cu parolă; `activareMfa(sb, element)` = activarea cu cod QR (Portal, doar administratorul).
  Pornită singură de `<icc-tasker>`, `<icc-vasile>` și `<icc-aplicatie>` când primesc clientul Supabase: aplicațiile doar urcă versiunea.
  Conturile fără cod activat nu văd nimic nou. Lacătul adevărat e în bază (portal.cere_mfa, platforma-icc).

## v1.8.1 – 13.11.2026 (reparație)
- `tasker.js`, cardul de filtre de pe calculator (cerut de Ion pe 13.11): butoanele sunt așezate pe coloane egale, cu cifra sus
  și numele jos, ca plăcile de pe telefon; fiecare rând are titlul deasupra (Stare, Tip, Origine). Primul buton e „toate”:
  arată câte sarcini ai în total și șterge toate filtrele. Numele întreg al fiecărui filtru apare când ții mausul pe el.

## v1.8.0 – 12.11.2026
- `tasker.js`: lista e împărțită pe secțiuni (cerut de Ion pe 12.11), în ordinea: Întâlniri azi, Termen azi, Termen depășit,
  Noi de la colegi, În următoarele 7 zile, Fără termen, Mai târziu, Întâlniri viitoare; la final „Date colegilor”
  (sarcinile pe care le-ai dat altora și încă nu le-au rezolvat; le vezi, nu le poți bifa în locul lor).
  Rezolvatele nu apar în widget, doar în aplicația Sarcini.
- `tasker.js`, doar pe calculator (ecran lat și maus): un singur card cu filtre multiple, pe trei rânduri:
  Stare (noi, depășite, azi; nimic ales = toate), Tip (de ofertat, de facturat, întâlniri, altele) și De la (create de mine,
  alocate de colegi, alocate de sistem, date colegilor, recurente). În același rând = oricare; între rânduri = toate.
  Fiecare buton arată câte sarcini ar rămâne. Pe telefon și tabletă rămân cele patru plăci cu cifre.
  Necesită `sarcini.widget_mele()` din 12.11 17:35 (câmpurile `a_mea`, `recurenta` și lista `date`).
- `tasker.js` și `vasile.js`: pe telefon, mutarea butonului pornește după 1 s ținut apăsat (era 1,5 s).
  Cât muți butonul, apare un cerc punctat „Pune la loc” pe locul inițial; dacă îi dai drumul deasupra lui,
  butonul revine la loc și uită locul ales.

## v1.7.2 – 12.11.2026
- Vasile și Tasker se ascund reciproc: cât e deschis panoul unuia, butonul celuilalt nu se vede (cerut de Ion pe 12.11).
- `tasker.js`: în dreapta portretului, patru plăci cu cifre (toate, noi, depășite, azi) care filtrează lista la apăsare;
  rândul de sus cu cifrele a dispărut (lista are mai mult loc). Butoanele: „Aplicația Sarcini” (tab nou) și
  „Sarcină prin Vasile” (închide Tasker, deschide Vasile cu „Dă o sarcină lui ” scris; Vasile propune sarcina cu Aprob).

## v1.7.1 – 12.11.2026 (reparație)
- `vasile.js`: „×” (Închide) nu mai face același lucru ca „–” (Minimizează). Minimizează (și Esc, Ctrl+J) păstrează conversația;
  Închide încheie conversația (rămâne salvată), iar la următoarea deschidere Vasile pornește de la zero, ca la „Discuție nouă”.
- `tasker.js`: panoul are doar „×” (Tasker nu are conversație de păstrat, deci „–” era în plus).

## v1.7.0 – 12.11.2026
- `tasker.js` (nou): `<icc-tasker aplicatie="…">`, widgetul de sarcini Tasker în toate aplicațiile (cerut de Ion pe 12.11).
  Închis: fața lui Tasker într-un cerc mov, în colțul din dreapta-jos, cu Vasile în stânga lui; în dreapta feței, contorul
  sarcinilor („noi/total” pe roșu când un coleg ți-a dat ceva nou, altfel totalul), aceeași regulă ca iconița din Oferte.
  Cât ai sarcini noi nevăzute, fața pulsează, doar pe calculator (ecran lat și maus); pe telefon și tabletă nu.
  Deschis: panou în dreapta, ca la Vasile, cu sarcinile tale nerezolvate (nouă, termen, de la cine, oferta sau contractul),
  bifa „rezolvată” și butonul „Deschide aplicația Sarcini” (tab nou). Datele vin din schema sarcini (`widget_mele`,
  `widget_vazut`, `widget_bifeaza`): fiecare vede și bifează doar sarcinile lui; din widget nu se creează sarcini.
  Se mută ca Vasile (ținut apăsat 1,5 s; 1 s din v1.8.0); locul e ținut minte pe dispozitiv.
- `vasile.js`: se dă la stânga lui Tasker (variabila `--icc-tasker-lat`); se închide când se deschide Tasker (și Tasker se închide când se deschide Vasile): nu stau deschiși împreună.

## v1.6.1 – 12.11.2026 (reparație)
- `vasile.js`: butonul lui Vasile nu mai apare celor pe care serverul îi oprește (`portal.vasile_web_permis()`; decizia lui Ion
  din 12.11: instalatorii nu au Vasile în aplicații). Dacă verificarea nu răspunde, butonul rămâne, iar serverul refuză la prima cerere.

## v1.6.0 – 12.11.2026
- `vasile.js`: butonul rotund al lui Vasile se poate muta (cerut de Ion pe 12.11: pe telefon acoperea butoanele aplicației).
  Apăsare scurtă = deschide discuția; ținut apăsat 1,5 secunde = butonul se ridică (vibrează scurt pe telefon) și se trage
  cu degetul sau cu mausul oriunde pe ecran. Locul rămâne ținut minte pe acel dispozitiv; nu iese niciodată din ecran.
  Pe telefon butonul e puțin mai mic (54 px) și mai aproape de colț; eticheta „Vasile · Ctrl J” apare doar unde există maus.

## v1.5.1 – 12.11.2026 (reparație)
- `vasile.js`: pe ecranele înalte (de la ~1080 px), portretul pătrat lua prea mult loc și butonul „Trimite” ieșea din panou
  (tăiat în dreapta, iar panoul se putea deplasa lateral). Coloana cu caseta și butoanele are acum minimum 248 px; portretul se strânge.

## v1.5.0 – 12.11.2026
- `vasile.js` (nou): `<icc-vasile aplicatie="…">`, asistentul AI Vasile în toate aplicațiile (aprobat de Ion pe 12.11).
  Închis: fața lui Vasile într-un cerc cu albastrul temei, în colțul din dreapta-jos (Ctrl+J). Deschis: un panou plutitor în dreapta,
  sub antet; pagina se strânge spre stânga cât e deschis, ca să nu acopere datele (sub 1024 px panoul ia tot ecranul).
  Jos, pe 27% din înălțime: portretul, caseta de scris și rândul Fișier · ✦ Opus · Trimite. „Discuție nouă” începe o conversație curată;
  minimizat, conversația rămâne, iar un răspuns nou aprinde un punct albastru pe buton.
- Panoul doar desenează și trimite (fără reguli, chei sau date): drepturile și uneltele se hotărăsc pe server, după logarea comună
  și bifele omului din Portal. Butonul apare doar celor logați cu acces în Portal.
- Evenimentul `icc-vasile` (detail `{ deschis }`) și clasa `icc-vasile-deschis` pe `<html>`, pentru aplicațiile care vor să ascundă
  ceva cât e panoul deschis (Service: harta; Instalații: stivele).
- Fața rotundă e o excepție de la regula „rounded-md, fără pastile”: e un avatar, ca cercul utilizatorului.

## v1.4.2 – 12.11.2026
- `<icc-utilizator>`: rândul fix „Bibliotecă tehnică” în meniul cercului, deasupra versiunii; deschide https://apps.instalcorp.ro/biblioteca/
  într-o filă nouă (biblioteca unică de normative și manuale, decizia lui Ion din 11.11.2026). Atributul `fara-biblioteca` îl ascunde
  (folosit chiar în pagina bibliotecii).

## v1.4.1 – 10.11.2026 (reparație)
- Antetul pe telefon, derulat (semnalat de Ion pe 10.11, Oferte în Telegram): butonul ☰ nu mai cade pe un rând al doilea, sub pastilă,
  peste conținutul paginii; rândul pastilei nu se mai rupe cât meniul e închis (spații mai mici pe telefon, sigla și cardul cedează loc).
- `<icc-aplicatie>`: pe ecranele foarte înguste cardul cu numele se scurtează („Cash F…”) în loc să intre peste butoanele din dreapta.
- Pagina nu se mai vede pe lângă și pe sub pastilă: banda antetului are fundalul paginii, care se stinge doar la marginea de jos;
  sticla pastilei e mai puțin transparentă (85% zi, 90% noapte), ca textul din spate să nu se mai citească prin ea.

## v1.4.0 – 08.11.2026
- `Antet`: o legătură din bară poate avea sub-pagini (`{ label, sub: [{ href, label, nota, on }] }`): pe calculator se deschide
  o listă la clic (cu explicația scurtă sub fiecare nume), pe telefon apar la vedere în meniul ☰, sub un titlu mic.
  Pentru OPS (ISCIR ▾, ANRE ▾), cerut de Ion pe 08.11: meniul trece sus, ca în celelalte aplicații.
- `<icc-utilizator>`: un element `{ titlu }` pune un titlu mic de grup în meniul cercului (ex. „Configurări”).

## v1.3.0 – 08.11.2026
- `cont.js` (nou): două elemente HTML proprii, aceleași în Preact, JavaScript simplu și React (cerute de Ion pe 08.11):
  `<icc-aplicatie>` = sigla firmei, care la clic deschide lista aplicațiilor la care omul are acces (din portal, `portal.eu()`),
  plus „Toate aplicațiile”, și cardul cu numele aplicației, care duce la pagina de start (fără listă, cerut de Ion); `<icc-utilizator>` = cercul cu inițiale și meniul
  utilizatorului (ajutor, setări, versiunea, ieșire).
- `Antet`: proprietăți noi, opționale: `cod` + `sb` (sau `aplicatii`) pun cardul în locul numelui; `cont` = sarcinile, zi/noapte și cercul,
  mereu la vedere (și pe telefon, lângă ☰). Aplicațiile care nu le dau arată ca înainte.
- REGULI.md 4d: bara compactă.
- `navLink` exportat direct din `antet.js` (clasele unei legături din bară), pentru aplicațiile React care nu folosesc `Antet`.

## v1.2.3 – 07.11.2026 (reparație)
- Antetul (regula lui Ion): sigla firmei duce la portal (`portal`, implicit https://apps.instalcorp.ro/), iar numele aplicației,
  scris în dreapta siglei și vizibil pe toate ecranele, duce la pagina de start (`home`). Clasele `SIGLA_LINK`, `NUME_APP` și adresa `PORTAL`
  sunt exportate pentru aplicațiile React.
- REGULI.md: regula antetului și cifrele cardurilor aliniate.

## v1.2.2 – 07.11.2026 (reparație)
- `punte.css`: tab-urile „linie” (`.tabs > .tab`) pe telefon stau într-un cadru gri, câte două pe rând; cel ales e alb și încadrat (ca un comutator). Pe calculator rămân la fel.

## v1.2.1 – 07.11.2026
- `clasic.css` (nou): tema ICC v2 („dashboardcn”) pentru clasele vechi (culori, fonturi, câmpuri, liste, carduri, tabele, ferestre),
  mutată din Oferte (tema/tema-icc-v2.css 2.0.0) ca s-o primească toate aplicațiile Preact. Se importă în stratul `legacy`.

## v1.2.0 – 07.11.2026
- `punte.css` (nou): aduce paginile vechi ale aplicațiilor Preact (clasele din style.css / tema-icc) la regulile aspectului:
  butoane și insigne fără „pastile”, comutatoare, greutăți, așezarea pe telefon (butoane egale, date una sub alta, filtre câte două),
  tab-urile Sarcinilor, linkuri lungi care se rup. Încercată pe Oferte (pilot B).
- `tema.css`: varianta `culcat:` (telefon ținut culcat); câmpurile de dată pe iPhone au forma celorlalte câmpuri.
- `REGULI.md` (nou): regulile aspectului, în cuvinte simple.

## v1.1.3 – 07.11.2026 (reparație)
- Butoanele din antet (meniul ☰ și comutatorul zi/noapte) au colțuri rotunjite (rounded-md), ca toate butoanele; nicio „pastilă” la butoane.

## v1.1.2 – 07.11.2026 (reparație)
- Antetul: marginea de sus a pastilei nu mai împinge pagina în jos (antetul e „flow-root”). Probă: la derulare pagina stă pe loc.

## v1.1.1 – 07.11.2026 (reparații)
- Listele native (`select`) noaptea: lista deschisă era albă; acum are culorile temei (`color-scheme` + culori pe `option`).
- Antetul: înălțime fixă, pastila se micșorează înăuntrul lui, ca în dashboardcn (sticlă, granulație, tranziție 0,7 s).
  Înainte pagina se mișca la trecerea bandă ↔ pastilă și antetul „pâlpâia” lângă pragul de 24 px.
  Pastila are lățimea conținutului de sub ea.

## v1.1.0 – 07.11.2026
- `ui.js`: piese noi `field`, `fieldHint`, `inputSm`, `textarea`, `alert(ton)`, `actions`, `panel`, `chevron`.
- `piese.js` (nou): meniul derulant „Mai multe” pentru Preact (`creeazaPiese`).
- Reparații: butoanele „outline” își arată conturul; listele (`select`) au lățime automată de la tabletă în sus; comutatorul (`tabsList`) ocupă tot rândul pe telefon.
- Regula lățimilor: o lățime proprie peste o piesă se dă cu „!” (ex. `w-20!`).

## v1.0.0 – 07.11.2026
- Prima versiune (decizia D77): tema dashboardcn ca jetoane Tailwind v4 (`--icc-*`), zi și noapte.
- `ui.js`: buton, card, câmp, listă, bifă, insignă, tabel, comutator, fereastră, meniu derulant, lățimea paginii.
- `antet.js`: antetul aplicațiilor Preact (bandă → pastilă, meniu pe telefon, antet nefixat pe telefon culcat).
- Pilot: aplicația Oferte.
