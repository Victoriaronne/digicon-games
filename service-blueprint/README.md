# Service Blueprint – Tivoli på tværs af scenen

**Hvad spillet lærer:** Du bygger et service blueprint for en Tivoli-gæsts besøg. Øverst er alt det, kunden ser; under overfladen ligger det, virksomheden gør for at få det til at virke. Du placerede hændelser i de rigtige baner og ser forskellen på as-is og to-be.

**Sådan spiller du:**
1. Tap et kort med en hændelse fra Tivoli-besøget.
2. Tap derefter den bane, det hører til i blueprintet.
3. Få feedback undervejs, hvis kortet placeres forkert.
4. Når alle kort er placeret, vises service blueprint-modellen med alle lag.

**Modellen bag:**
- **Lagene i et service blueprint:** Fysiske beviser → Kundens handlinger → Interaktionslinjen → Frontstage → Synlighedslinjen → Backstage → Intern interaktionslinje → Supportprocesser.
- **Fysiske beviser:** Det, kunden kan se og mærke – billetten, appen, skilte og indgangen.
- **Kundens handlinger:** Det, gæsten selv gør – køber billet, går ind, tager i forlystelsen.
- **Frontstage:** Medarbejderens synlige handlinger i mødet med kunden.
- **Backstage:** Det, medarbejderne gør bag kulissen, som kunden ikke ser.
- **Supportprocesser:** Systemer og aftaler, der gør det muligt – fx bookingsystem, vedligehold og leverandører.
- **As-is vs. to-be:** Kortlæg den nuværende oplevelse (as-is), find smertepunkter og tegn den ønskede fremtid (to-be). Smileys, tid og smertepunkter markeres undervejs.
- **Pilene:** Bevæger sig aldrig baglæns – processen læses fra venstre mod højre.

**Bygning & deployment:**
- Åbn `service-blueprint.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/service-blueprint:latest`.

**Teori reference:**
Service blueprint og servicedesign fra `/shared/digicon/VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf` samt modeloversigten i `/shared/digicon/VICTORIA EKSAMEN /6. semester/1 Overblik.pdf`.
