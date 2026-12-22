# digicon-games

Små browser-spil til undervisning i digital konceptudvikling. Spillene tager udgangspunkt i modeller og teori fra studiematerialet i /shared/digicon (bl.a. Tivoli-casen).

Alle spil er selvstændige HTML-filer uden build step og virker på telefon (tap-baseret, ingen drag-and-drop).

## Spil

| Spil | Folder | Model / teori | Genre |
|---|---|---|---|
| Loyalitetsmatris | loyalty-matrix/ | Dick & Basu, positioneringskort, SWOT | Memory |
| Jobs to be done | jobs-flow/ | JTBD (funktionelle, emotionelle, sociale jobs) | Sortering |
| Touchpoints | touchpoint-phases/ | Touchpoint-tjek (Før · Under · Efter) | Placering |
| CRO Lab | cro-lab/ | CRO, 4 Basics (IT, salg, trafik, service), A/B-test | Scenarie-simulering |
| Double Diamond | double-diamond/ | Double Diamond, divergens/konvergens, AI-lag | Sekvenspuslespil |
| BMC Builder | bmc-builder/ | Business Model Canvas (Osterwalder) | Canvas-tap |

## Start

Åbn index.html i browseren (eller GitHub Pages-roden). Hvert spil ligger i sin egen folder med en README.md.

## GitHub Pages

Sæt GitHub Pages til branch main og / (root). Forsiden er top-level index.html, som linker til spillene i underfolderne.

## ghcr

Siderne er statiske. De kan pakkes i et lille nginx-image og pushes til fx ghcr.io/Victoriaronne/digicon-games/<spil>:latest, eller hostes direkte fra GitHub Pages.
