# SPARDHA 2027 — Online Sports Tournament and Team Management Portal

**Question 14 · Web Application Development (25AIM363) · Project Evaluation: 30 Marks**

> ### 🌐 Live portal: **https://usman01789.github.io/spardha-2027/**
> Open it on any phone, tablet or laptop — no installation, no server, works on mobile data.
>
> Source code: **https://github.com/Usman01789/spardha-2027**

| | |
|---|---|
| **Students** | Tinkar Mohammad Usmaniya Gani (1NH25AI126-T) · Sravan Kumar C (1NH25AI122-T) |
| **Guide** | Mr. Syam Dev R S |
| **Department** | Artificial Intelligence & Machine Learning |
| **Event** | SPARDHA 2027 — Inter-College Sports Championship, 12–15 March 2027, University Sports Complex, Bengaluru |
| **Report** | `25AIM363_Report_1NH25AI126-T.docx` / `.pdf` |

A complete front-end tournament portal built with HTML5, CSS3, JavaScript, XHTML, XML, DTD and CSS for XML presentation. All pages share one data source (`js/data.js`) and one external stylesheet (`css/style.css`).

---

## 1. How to open the website

### Online (recommended — this is what to show in the demo)

```
https://usman01789.github.io/spardha-2027/
```

Works on iPhone, Android, Windows or Mac. Nothing runs on the presenter's laptop.

### Offline, from this folder

Double-click **`00-OPEN-WEBSITE.bat`** — it opens `index.html` in Microsoft Edge.

Or right-click `index.html` → *Open with* → **Microsoft Edge / Chrome**.

- No server, database or installation is required.
- For the XML pages and the XHTML console, double-click **`00-SHOW-XHTML-XML.bat`**.
- The XML files are styled by `xml/sports.css`.
- The XHTML live console opens as `application/xhtml+xml` in Chrome/Edge.

---

## 2. Pages

| Page | File | Main content |
|---|---|---|
| Home | `index.html` | Hero, live countdown, six sport categories, tournament format, entry summary table, CTA |
| Teams | `teams.html` | Team directory with filters/search, hover spotlight, fee table, team registration form with live fee calculator |
| Players | `players.html` | Star-player cards, grouped player directory, player registration form with live eligibility checks |
| Fixtures | `fixtures.html` | Next-match countdown, sport-filtered fixture table, venue directory table |
| Results | `results.html` | Dynamic points tables, match result cards, publish-result form that recalculates rankings |
| Live Score (XHTML) | `xhtml/live-score.xhtml` | XHTML 1.0 Strict score console with run/wicket buttons, commentary, required run rate and session timer |

---

## 3. Project structure

```
Web Application Project/
├── 00-OPEN-WEBSITE.bat        Double-click launcher for the site (Windows)
├── 00-SHOW-XHTML-XML.bat      Opens the XHTML console + XML feeds
├── LIVE-SITE.url               Shortcut to the published website
├── index.html
├── teams.html
├── players.html
├── fixtures.html
├── results.html
├── css/
│   ├── style.css              External stylesheet for all HTML pages
│   └── live.css               External stylesheet for the XHTML page
├── js/
│   ├── data.js                Shared teams, players, fixtures, results, sports data
│   ├── main.js                Navigation, countdown, reveal, toast, shared helpers
│   ├── teams.js               Team filtering, fee calculator, team validation
│   ├── players.js             Player table, dependent dropdowns, eligibility engine
│   ├── fixtures.js            Fixture table with rowspan/colspan, next-match timer
│   └── results.js             Standings calculation, result cards, publish form
├── images/                    Sport photographs and background images
├── screenshots/               Report-ready screenshots of every page
├── xhtml/
│   └── live-score.xhtml       Valid XHTML 1.0 Strict document with JavaScript
├── xml/
│   ├── teams.xml              Team records
│   ├── players.xml            Player records
│   ├── fixtures.xml           Fixture records
│   ├── sports.dtd             Shared DTD for all three XML documents
│   └── sports.css             CSS presentation for the XML documents
└── 25AIM363_Report_1NH25AI126-T.docx / .pdf
```

---

## 3.1 Screenshots for the report

The `screenshots/` folder contains clean, full-page captures used in the report and available for further documentation:

| File | Page |
|---|---|
| `01-home.png` | Home page |
| `02-teams.png` | Team directory, fees and registration form |
| `03-players.png` | Player directory and registration form |
| `04-fixtures.png` | Fixtures and venue directory |
| `05-results.png` | Standings, results and publish form |
| `06-live-score-xhtml.png` | XHTML live score console |
| `07-xml-teams.png` | XML team records with CSS |
| `08-xml-players.png` | XML player records with CSS |
| `09-xml-fixtures.png` | XML fixture records with CSS |
| `10-mobile-home.png` | Responsive mobile home page |

---

## 4. Requirement coverage

| # | Mandatory requirement | Where it is implemented |
|---|---|---|
| 1 | Minimum 4 interconnected webpages | 5 HTML pages + 1 XHTML page, linked by the shared navigation and footer |
| 2 | Semantic HTML5 elements | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `table`, `form` |
| 3 | Working navigation links | Shared header on every page + footer quick links + sport deep links (`teams.html?sport=...`) |
| 4 | Minimum 2 tables with rowspan/colspan | Home entry table (`rowspan`/`colspan`), teams fee table, players table, fixtures table, venue table |
| 5 | Ordered and unordered lists | Home tournament stages (`ol`), team benefits (`ul`), results ranking rules (`ol`), legend (`ul`), squad rules (`ul`) |
| 6 | Minimum 2 forms with different controls | Team registration, player registration, result publishing. Controls: text, email, tel, number, date, select, checkbox, search |
| 7 | External stylesheet | `css/style.css` on all HTML pages, `css/live.css` on the XHTML page |
| 8 | Minimum 4 Flexbox cards | 6 sport cards, 18 team cards, 4 star-player cards, stat strip (all `display:flex; flex-wrap:wrap`) |
| 9 | Background images in 2+ sections | Home hero (`hero.jpg`), page heroes and CTA (`stadium.jpg`) |
| 10 | Minimum 5 JavaScript validation conditions | Team form: name, sport, college, captain, email, mobile, squad size, declaration. Player form: name, email, mobile, jersey, sport, team, position, age, duplicate jersey, declaration. Result form: sport, date, teams, scores |
| 11 | Minimum 3 event handlers | `click`, `input`, `change`, `submit`, `blur`, `mouseover`, `mouseout`, `focusin`, `keydown`, `load` |
| 12 | DOM manipulation | Team cards, player table rows, fixture rows, result cards, standings, confirmations, toasts, live score |
| 13 | Dynamic functionality | Tournament countdown, next-match countdown, fee calculator, filtering/search, eligibility engine, ranking calculation, XHTML live score and timer |
| 14 | XHTML with JavaScript | `xhtml/live-score.xhtml` — XHTML 1.0 Strict, external CSS, DOM-based live scoring |
| 15 | XML + DTD + CSS presentation | `xml/teams.xml`, `xml/players.xml`, `xml/fixtures.xml`, `xml/sports.dtd`, `xml/sports.css` |

### Question 14-specific requirements

- Sports categories with photographs — six photo cards on the home page.
- Team profile cards using Flexbox — 18 cards, filterable by sport and searchable by college/captain.
- Player details (name, jersey, position, team) — grouped player directory.
- Fixtures table with `rowspan` and `colspan` — sport groups span match rows; group headers span all columns.
- Player registration and team registration forms — both with JavaScript validation.
- Sports category and team selection using dropdown lists — dependent sport → team dropdowns.
- Tournament eligibility from predefined conditions — age 16–25, jersey 1–99 and unique in team, sport/team match, roster limit.
- Team fee based on number of players — live calculator (base sport fee + ₹100 per player).
- Match results and team rankings dynamically — 3 points for a win, 1 for a draw; sorted by points, wins, score difference.
- Mouseover effects on player and team cards — CSS hover + JavaScript spotlight text.
- XML documents with DTD and CSS — three XML files sharing one DTD and one stylesheet.

---

## 5. Demo data

The portal ships with:

- 6 sports: Cricket, Football, Basketball, Badminton, Volleyball, Athletics
- 18 teams (3 per sport)
- 26 registered players
- 18 league fixtures (13 completed, 5 scheduled)
- 13 published results
- 5 venues

Registrations made in the browser are held in memory for the current page session (a deliberate front-end-only demo). Refreshing the page restores the seed data in `js/data.js`.

---

## 6. Validation notes

- All three XML documents are well-formed and valid against `xml/sports.dtd`.
- `xhtml/live-score.xhtml` is a well-formed XHTML 1.0 Strict document; GitHub Pages serves it as `application/xhtml+xml`.
- The XML feeds are served as `application/xml`.
- All JavaScript files pass `node --check`.
- Tested in Chrome and Microsoft Edge, desktop and mobile viewport, with no console errors.

---

## 7. Report

The written report is included in this folder:

- `25AIM363_Report_1NH25AI126-T.docx` — editable Word document
- `25AIM363_Report_1NH25AI126-T.pdf` — final 34-page PDF

It follows the department template and covers: cover page, certificate, abstract, contents, list of tables, list of figures, five chapters (Introduction, Problem Identification, Proposed Solution, Implementation, Conclusion) and ten IEEE-style references.

---

## 8. Hosting

The site is published with **GitHub Pages** (free, permanent):

- Live: https://usman01789.github.io/spardha-2027/
- Repository: https://github.com/Usman01789/spardha-2027

To update the live site, replace the changed file in the repository (or push a commit); GitHub republishes automatically within a minute.

---

## 9. Credits

Sport photographs are sourced from Unsplash and are used here for educational, non-commercial purposes.
