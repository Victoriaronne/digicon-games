# Data Model Lab – API, ER-model og datastykker

**Hvad spillet lærer:** Du træner de tekniske begreber bag en digital løsning: frontend og backend, API'er, request/response, SQL/NoSQL og ER-modeller – og hvad der egentlig sker, når kunden køber en stol.

**Sådan spiller du:**
1. Læs spørgsmålet og scenariet.
2. Vælg det rigtige svar blandt tre muligheder.
3. Få feedback med den faglige forklaring – og se, hvad det rigtige svar var, hvis du ramte ved siden af.
4. Gå videre til næste runde, indtil alle spørgsmål er gennemført.
5. Til sidst vises modellerne samlet.

**Modellerne bag:**
- **Frontend:** HTML (struktur), CSS (udseende) og JavaScript (adfærd) – det, brugeren ser.
- **Backend:** Server og database – fx PHP, Python og SQL.
- **API:** En fast »stikkontakt« mellem systemer, så ét system kan hente eller sende data til et andet.
- **HTTP(S) og request/response:** Browseren sender en request til serveren, som svarer med en response. S'et betyder krypteret.
- **JSON og XML:** To formater, data sendes i mellem systemer.
- **SQL vs. NoSQL:** SQL er tabeller med faste kolonner og relationer; NoSQL er mere frit og skalerer let.
- **Datatilstande:** In use (i programmet), in motion (sendes over nettet) og at rest (gemt).
- **ER-modellen:** Entitet (rektangel), attribut (egenskab), nøgleattribut (unik id), relation (rombe) og kardinalitet – 1:1, 1:N og N:M. N:M løses med en koblingstabel (fx Ordrelinje mellem Ordre og Produkt).
- **Dokumentation:** Sitemap = sidernes hierarki, wireframe = indholdet på én skærm, flowchart = en proces fra start til slut. Dekonstruktion = at skille løsningen ad for at forstå, hvad der sker bagved.

**Bygning & deployment:**
- Åbn `data-model.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/data-model:latest`.

**Teori reference:**
API, client/server, HTTP(S), databaser og ER-modeller fra `/shared/digicon/VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf` samt modeloversigten i `/shared/digicon/VICTORIA EKSAMEN /6. semester/1 Overblik.pdf`.
