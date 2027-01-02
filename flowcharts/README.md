# Flowcharts – symboler og proces

**Hvad spillet lærer:** Du træner alle 24 flowchart-symboler og deres betydning – og bygger derefter et flowchart over et billetkøb i Tivoli fra start til slut.

**Sådan spiller du:**
1. I første del får du et symbol og skal vælge, hvad det betyder (eller omvendt).
2. I anden del bygger du billetkøbsprocessen trin for trin i den rigtige rækkefølge.
3. Få feedback undervejs – og se modellen til sidst.

**Pensum-symboler:** Undervisningsmaterialets PENSUM-tabel fremhæver seks symboler: start/stop, proces, beslutning, pil, input/output og foruddefineret proces. De er markeret med **«Pensum»** i både symboltræningen, byggeflowet og oversigten.

**Modellen bag – alle symboler:**
- **Start/stop:** Oval – hvor processen begynder og slutter.
- **Proces:** Rektangel – en handling.
- **Beslutning:** Rombe – et ja/nej-spørgsmål, der deler flowet.
- **Input/output:** Parallelogram – data ind eller ud.
- **Foruddefineret proces:** Rektangel med streger i siderne – henviser til et andet flowchart.
- **Pil:** Linje med pil – rækkefølgen.
- **Dokument:** Rektangel med bølget bund – input eller output af et dokument, fx en rapport, mail eller memo.
- **Flere dokumenter:** Flere dokumenter eller rapporter.
- **Database:** Cylinder – data gemt i en database, som brugerne kan søge i og filtrere.
- **Lagret data:** Hvor data gemmes i en proces.
- **Intern lagring:** Rektangel med linjer – data gemt i intern hukommelse, bruges ofte i softwaredesign.
- **Harddisk:** Vandret cylinder – data på en harddisk eller direkte lageradgang.
- **Manuel input:** Trapezoid med skrå top – data indført manuelt, fx via tastatur.
- **Manuel proces:** Omvendt trapezoid – en handling, der udføres manuelt i stedet for automatisk.
- **Forberedelse:** Sekskant – en opsætning, der forbereder næste trin.
- **Connector:** Lille cirkel – forbinder dele af et flowchart på samme side.
- **Off-page connector:** Femkant – forbinder dele af et flowchart på tværs af sider.
- **Kommentar / note:** Bracket – tilføjer en forklaring eller note til flowet.
- **Merge:** Omvendt trekant – samler flere veje til én vej.
- **Or:** Cirkel med plus (kors) – flowet fortsætter ad to eller flere veje.
- **Summeringspunkt:** Cirkel med X – summerer flere indgående værdier.
- **Display:** Form med spids til venstre og afrundet side – hvor information vises.
- **Forsinkelse:** D-form – en forsinkelse et sted i processen.
- **Papirbånd:** Bølgeformet bånd – input/output på papirbånd, bruges kun til meget gamle computere og CNC-maskiner.

**Forskel til andre diagrammer:** Sitemap viser sidernes hierarki, wireframe viser indholdet på én skærm, og flowchart viser en proces fra start til slut.

**Bygning & deployment:**
- Åbn `flowcharts.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/flowcharts:latest`.

**Teori reference:**
Flowcharts og symboler fra `/shared/digicon/VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf` samt den citerede Lucidchart-symboloversigt (`lucid.co/diagram/flowchart/symbols`) og modeloversigten i `/shared/digicon/VICTORIA EKSAMEN /6. semester/1 Overblik.pdf`.
