# SEMS 2.0 — Katalogu i lendeve

Projekt final per lenden **Programimi ne WWW 2026**.

**Autoret:** Dea Berisha, Nysret, Dion

Tema e projektit eshte katalogu i lendeve te Fakultetit te Shkencave Matematike dhe
Natyrore. Qellimi eshte qe nje kandidat ose student te shohe lendet e ofruara, kreditet
ECTS dhe profesoret pergjegjes pa pasur nevoje per llogari, dhe te llogarise mesataren
e peshuar para se te regjistroje semestrin.

Projekti ka dy pjese ne te njejten repo:

1. **Faqet publike** ne root — HTML, CSS dhe JavaScript i paster, pa build step.
2. **Portali SEMS** ne `client/` — aplikacion React + Vite per studentin dhe profesorin.

Te dy pjeset perdorin te njejtat ngjyra dhe radius, prandaj duken si nje produkt i vetem.
Vlerat e design tokens jane kopjuar nga `client/src/styles/variables.css` ne `:root` te
`css/style.css`.

## Si te hapet projekti

Faqet publike hapen direkt me double-click, pa npm dhe pa server:

```
index.html
```

Nga menyja e cdo faqeje, linku **Hyr ne portal** con te aplikacioni React ne `client/`.

## Struktura

```
index.html        ballina dhe llogaritesi i mesatares
katalogu.html     gjashte lendet, kerkimi dhe filtrimi
kontakti.html     formulari i kontaktit
css/style.css     i gjithe CSS
js/script.js      i gjithe JavaScript
images/           kater SVG origjinale
client/           portali React (pjesa e dyte)
```

## Funksionalitetet ne JavaScript

**A. Kerkimi dhe filtrimi i lendeve** (`katalogu.html`). Gjashte kartelat e lendeve jane
te shkruara direkt ne HTML. JavaScript lexon titullin nga `.lenda-titulli` dhe kategorine
nga atributi `data-kategori`, pastaj vetem i fsheh ose i shfaq kartelat. Kerkimi sipas
titullit dhe filtrimi sipas kategorise punojne bashke. Numeruesi tregon sa lende duken,
kur nuk ka perputhje shfaqet nje mesazh i qarte, dhe butoni "Rishfaq te gjitha" i kthen
te gjitha kartelat.

**B. Validimi i formularit** (`kontakti.html`). Ne submit therritet `preventDefault()`,
prandaj asgje nuk dergohet. Pervec atributeve `required` te HTML-se, JavaScript kontrollon
gjate shtesa: emri duhet te kete se paku 3 karaktere pas `trim()`, email-i duhet te kaloje
nje regex, numri studentor duhet te kete vetem shifra, dhe mesazhi se paku 10 karaktere.
Gabimet shfaqen nen secilen fushe ne faqe, pa `alert`, dhe fusha e pare me gabim merr
fokusin. Kur te dhenat jane te sakta, shfaqet nje permbledhje qe e thote qarte se eshte
vetem demonstrim: pa email, pa server dhe pa ruajtje.

**C. Llogaritesi i mesatares se peshuar** (`index.html`). Perdoruesi fut noten dhe ECTS
per disa lende dhe mund te shtoje ose heqe rreshta. Mesatarja llogaritet duke peshuar cdo
note me kreditet e saj. Nota jashte intervalit 6–10, nota jo e plote dhe ECTS jo-numerik
ose bosh japin mesazh gabimi per secilin rresht. Logjika eshte marre si referece nga
`client/src/app/utils/notat.js` dhe eshte rishkruar si JavaScript i paster, pa `import`
dhe pa `export`. Skedari origjinal nuk eshte prekur.

Nuk perdoret `localStorage`, `fetch`, API, React, asnje librari e jashtme dhe asnje
build step.

## Ndarja e punes

| Kush | Cfare | Commit-et |
|---|---|---|
| Dion | Backend-i fillestar, validimi, struktura semantike e faqeve, tabelat e renditshme, simulatori i mesatares dhe unit testet; rregullat e printimit per Transkripten dhe Vertetimet dhe overflow-i i layout-it kryesor ne portal | `03ff3db`, `2c18abf`, `bf4b1a9`, `5764ead`, `e0040c4`, `43a2fd6` |
| Nysret | Meta tags dhe favicon, labels dhe aria-label per filtrat, caption dhe scope ne tabela, elementet semantike, faqja 404; aria-live te permbledhja dhe role="alert" te gabimet e formularit te kontaktit | `0d51f4a`, `33d6ff0`, `fa1dcec`, `8d4ec2e`, `94ee969` |
| Dea | Migrimi ne frontend-only me JSON, konfigurimi per Vercel, faqet publike ne root me katalogun, formularin dhe llogaritesin, rregullimi i diakritikeve ne tekstin e faqeve, print stylesheet per faqet publike | `9ecebf3`, `4bab16b`, `6851625`, `24cd5be` |

Puna e perbashket: bashkimi i degeve `nysret` dhe `dion/frontend` ne `main` u be bashke,
duke zgjidhur konfliktet ne `Konsultime.jsx`, `Pagesat.jsx`, `Vertetimet.jsx`,
`ProfStudentet.jsx` dhe `package.json` (commit-et `daf0c3b` dhe `e212491`). Dega `nysret`
u bashkua perseri ne `main` per permiresimet e qasshmerise te formularit (commit-i
`2ce7301`). Dizajni i faqeve publike u dakordua ne grup qe te perputhet me portalin.

## Burimet dhe licencat e imazheve

Te kater imazhet jane SVG origjinale, te punuara se bashku me AI:
`logo-sems.svg`, `hero-studimet.svg`, `katalogu-kerkimi.svg`, `kontakti-mesazhi.svg`.

## Deklarimi i perdorimit te AI-se

Per kete projekt eshte perdorur **Claude**.
Puna qe e kemi bere vete:
- nje pjese te portalit React ne `client/` — komponentet, routing-u, faqet e studentit dhe te
  profesorit, tabelat e renditshme, Toast-i, simulatori i mesatares dhe unit testet,
- design system-i i projektit: ngjyrat, tipografia dhe radius-at, te cilat faqet publike
  i trashegojne nga portali,
- te gjitha vendimet e arkitektures,
- permbajtjes se gjashte lendeve dhe e fushave te formularit,
- testimi dhe verifikimi i cdo ndryshimi para se te pranohej.

Ku na ka ndihmuar AI-ja:
- shkrimi i kodit fillestar te tri faqeve publike, te `css/style.css` dhe te
  `js/script.js` sipas kerkesave qe i percaktuam ne,
- gjenerimi i kater SVG-ve sipas pershkrimit tone,
- rishkrimi i logjikes se mesatares nga React ne JavaScript i paster,
- shkrimi i JSON files,
- zgjidhja e konflikteve gjate bashkimit te branches `nysret` dhe `dion/frontend`.

Cfare kemi verifikuar: faqet jane hapur ne browser dhe jane testuar ne gjeresi 360px dhe
1000px, kerkimi dhe filtrimi jane provuar me rezultate dhe pa rezultate, formulari eshte
testuar me te dhena te gabuara dhe te sakta, llogaritesi eshte provuar me note 11 dhe me
ECTS bosh, navigimi eshte bere vetem me Tab, dhe burimi i HTML-se eshte kontrolluar qe
gjashte kartelat te jene vertet ne HTML. Build-i dhe te 13 unit testet e portalit jane
ekzekutuar dhe kalojne. Secili anetar i grupit e kupton dhe mund ta shpjegoje kodin qe
i takon.

## Portali React ne client/

Portali eshte i publikuar ne https://sems-2-0-client-c9g4qvzgv-kod-3.vercel.app/ dhe linku **Hyr ne portal**
ne menyne e cdo faqeje publike con atje, ne nje tab te ri.

Mund te startohet edhe lokalisht:

```bash
cd client
npm install
npm run dev
```

Hapet ne http://localhost:5173

| Llogari demo | ID | Fjalekalimi |
|---|---|---|
| Student | `111` | `student123` |
| Profesor | `000` | `profesor123` |

Build-i i portalit: `npm run build --prefix client`, output ne `client/dist`.
Testet: `npm test --prefix client`.
.