# digicon-games

Små browser-spil til undervisning i digital konceptudvikling. Spillene tager udgangspunkt i modeller og teori fra studiematerialet i /shared/digicon (bl.a. Tivoli-casen) og i systemlandskabet.

Alle spil er selvstændige HTML-filer uden build step og virker på telefon (tap-baseret, ingen drag-and-drop). Forsiden `index.html` er delt i to sektioner: **Modeller & Teorier** og **Systemlandskaber** – med oversigter, der viser hvilket spil der dækker hvilken model, og hvilke spil der indeholder hvilke systemer.

## Modeller & Teorier

| Spil | Folder | Model / teori | Genre |
|---|---|---|---|
| Loyalitetsmatris | loyalty-matrix/ | Dick & Basu, positioneringskort, SWOT | Memory |
| Jobs to be done | jobs-flow/ | JTBD (funktionelle, emotionelle, sociale jobs) | Sortering |
| Touchpoints | touchpoint-phases/ | Touchpoint-tjek (Før · Under · Efter) | Placering |
| CRO Lab | cro-lab/ | CRO, funnel, konverteringsrate, A/B-test | Scenarie-simulering |
| CRO Principper | cro-principles/ | Alle CRO-principper: 4 grundprincipper, TRUST, alle 9 Cialdini-principper, dark patterns | Quiz |
| Double Diamond | double-diamond/ | Double Diamond, divergens/konvergens, AI-lag | Sekvenspuslespil |
| AI-agenter | ai-agents/ | Agentisk AI: agentløkken (opfat·beslut·handl), workflow vs agent, agenter som brugere, design til agenter | Scenarie-simulering |
| BMC Builder | bmc-builder/ | Business Model Canvas (Osterwalder) | Canvas-tap |
| Model Builder – Skriv | model-builder-write/ | Alle 19 modeller – skriv feltnavnene selv med live kontrol | Skrivning |
| Model Quiz | model-quiz/ | Alle modeller (45) – vælg én model eller alle (BMC først) | Multiple choice-quiz |
| Value Proposition | value-proposition/ | Value Proposition Canvas (jobs, pains, gains, fit) | Sortering |
| SMUK | smuk/ | SMUK, STP, segmenteringskriterier, RFM, DISC/OCEAN | Quiz + sortering |
| 4 Basics | four-basics/ | 4 Basics (IT, trafik, salg, service), KPI'er | Sortering |
| Benchmark Lab | benchmark/ | Benchmark (1–5 skala, best in class) | Quiz |
| Service Blueprint | service-blueprint/ | Service blueprint, frontstage/backstage, as-is/to-be | Placering |
| Flowcharts | flowcharts/ | Alle 24 flowchart-symboler og procesopbygning | Placering |
| Brand Lab | brand-lab/ | Golden Circle, Værditrappen, Imagetrekanten, Aaker, StoryBrand, tegnlære | Quiz |
| Trust Lab | trust-lab/ | TRUST, Cialdini, dark patterns, etisk CRO | Quiz |
| Growth Lab | growth-lab/ | Pirate Funnel (AAARRR), experiment card, KPI'er | Quiz |
| Strategy Lab | strategy-lab/ | PESTEL, DVF, interessentmatrix, positionering, ECO, købemotiver | Quiz |
| Communication Lab | communication-lab/ | Lasswell, Shannon & Weaver, PESO, SEO/GEO, NPS, e-mailautomation | Quiz |
| Agile Lab | agile-lab/ | Vandfald vs. agilt, Scrum, user story mapping, INVEST | Quiz |

## Systemlandskaber

| Spil | Folder | Systemer / tema | Genre |
|---|---|---|---|
| Data Model Lab | data-model/ | API, HTTP(S), request/response, JSON/XML, SQL/NoSQL, ER-model, N:M | Quiz |
| Systemlandskab | system-landscape/ | Alle 10 systemer: DAM, ERP, CRM, PIM, OMS, CMS, ESP, CDP, HR, CEP – eksamensspørgsmål | Quiz |
| Systemkæden | system-chain/ | Alle 10 systemer – integrationsscenarier og API-sammenhænge | Scenarie-tap |

## Start

Åbn `index.html` i browseren (eller GitHub Pages-roden). Hvert spil ligger i sin egen folder med en `README.md` – og selve spilfilen har samme navn som folderen (fx `smuk/smuk.html`).

## GitHub Pages

Sæt GitHub Pages til branch `main` og `/` (root). Forsiden er top-level `index.html`, som linker til spillene i underfolderne.

## PWA / installer som app (virker offline)

Siden er en progressiv webapp: `manifest.json` + `service-worker.js` i rodmappen. Alle spil precaches ved første besøg, så de virker offline bagefter. Sider hentes altid frisk fra netværket, når der er forbindelse (network-first), og ikoner opdateres i baggrunden (stale-while-revalidate) – så man behøver ikke geninstallere for at få nye versioner.

- **Android (Chrome, fx Google Pixel):** menu (⋮) → **Installér app** / **Føj til startskærm**.
- **iPhone (Safari):** Del-knappen → **Føj til startskærm**.

Alle stier i `manifest.json`, `service-worker.js` og `index.html` er relative, så appen virker under GitHub Pages-stien (`/digicon-games/`), på et custom domæne og lokalt.

## ghcr

Siderne er statiske. De kan pakkes i et lille nginx-image og pushes til fx `ghcr.io/Victoriaronne/digicon-games/<spil>:latest`, eller hostes direkte fra GitHub Pages.

## Teori reference

Materialet ligger i `/shared/digicon/` – bl.a.:

- `VICTORIA EKSAMEN /6. semester/1 Overblik.pdf` – samlet model- og teorioversigt
- `VICTORIA EKSAMEN /6. semester/2 Digital Værdiskabelse.pdf` – VPC, SMUK, STP, PESTEL, SWOT, Benchmark, branding, ECO, PESO, SEO/GEO, NPS, marketing automation
- `VICTORIA EKSAMEN /6. semester/3 CRO & Growth Hacking.pdf` – CRO, 4 Basics, KPI'er, TRUST, Cialdini, dark patterns, Pirate Funnel, experiment card
- `VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf` – systemlandskab, API, client/server, ER-model, servicedesign, service blueprint, flowcharts, Scrum, user story mapping
- `Eksamensspørgsmål til Systemlandskabet.pdf` – eksamensspørgsmål til de 10 systemer
- `AI OG DESIGNPROCESSER/` og `WEBSIDE OPGAVE/UNDERVISNING/` – Tivoli-casen, indsigtsrapporter, Double Diamond og AI-lag
