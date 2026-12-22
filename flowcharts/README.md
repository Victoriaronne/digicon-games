# Flowcharts – symboler og proces

**Hvad spillet lærer:** Du træner alle flowchart-symboler og deres betydning – og bygger derefter et flowchart over et billetkøb i Tivoli fra start til slut.

**Sådan spiller du:**
1. I første del får du et symbol og skal vælge, hvad det betyder (eller omvendt).
2. I anden del bygger du billetkøbsprocessen trin for trin i den rigtige rækkefølge.
3. Få feedback undervejs – og se modellen til sidst.

**Modellen bag:**
- **Oval:** Start og slut.
- **Rektangel:** Proces – en handling, der udfører noget.
- **Rombe:** Beslutning – et ja/nej-spørgsmål, der deler flowet.
- **Pil:** Rækkefølgen – hvad der sker efter hvad.
- **Parallelogram:** Input og output – data ind eller ud.
- **Rektangel med sidebjaelker:** Foruddefineret proces – en handling, der allerede er defineret et andet sted.
- **Forskel til andre diagrammer:** Sitemap viser sidernes hierarki, wireframe viser indholdet på én skærm, og flowchart viser en proces fra start til slut.

**Bygning & deployment:**
- Åbn `flowcharts.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/flowcharts:latest`.

**Teori reference:**
Flowcharts og symboler fra `/shared/digicon/VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf` samt modeloversigten i `/shared/digicon/VICTORIA EKSAMEN /6. semester/1 Overblik.pdf`.
