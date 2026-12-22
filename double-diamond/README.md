# Double Diamond – byg processen

**Hvad spillet lærer:** Du bygger Double Diamond trin for trin som et sekvenspuslespil. Først bygger du Discover, Define, Develop og Deliver i den rigtige rækkefølge – og ved hver faseovergang tager du stilling i en etisk pause om AI-laget. Når alle 12 trin og 4 pauser er gennemført, vises hele modellen med AI-laget og læringen fra Tivoli-casen.

**Sådan spiller du:**
1. Læs hvilken fase der er aktiv (Discover, Define, Develop eller Deliver).
2. Vælg det kort i puljen, der er det næste skridt i fasen. Kortet hører til den rigtige rækkefølge – ikke bare den rigtige fase.
3. Når fasens tre trin er bygget, kommer en etisk pause med et spørgsmål om AI-laget. Vælg det bedste svar.
4. Fortsæt til næste fase. Efter Deliver vises modellen med de fire faser, AI-laget og casens læring.

**Modellen bag:**
- **Discover (diverger):** Åbn problemrummet – deskresearch, interviews og feltobservation, touchpoint-tjek.
- **Define (konverger):** Afgræns problemet – indsigter/POV/HMW, målgruppe og persona, problemformulering.
- **Develop (diverger):** Åbn løsningsrummet – AI-idépipeline/Crazy 8s, Value Proposition Canvas, vælg koncept og lav prototype.
- **Deliver (konverger):** Luk løsningsrummet – prototype-test, målemodel og service blueprint, pitch og aflevering.
- **AI-laget gennem hele processen:**
  - *Train før Discover* (Stingray, Board of Innovation): smal start, hvor AI fodres med kontekst, data og viden, derefter bred divergens mod et valideret koncept.
  - *Bredere divergens* (Bouschery, Blazevic & Piller, 2023): AI tegner en ekstra ydre kontur om hver diamant og udvider problem- og løsningsrummet.
  - *Delegering:* Kun os · Delegeret (AI laver, vi kontrollerer) · Automatiseret – fordelt efter AI-taksonomien skabe, information og rådgivning.
  - *Etiske pauser:* Ved hver faseovergang tjekker man AI-output mod kilder, holder syntetiske data ude af rigtige indsigter og spørger, hvem konceptet påvirker.

**Læring fra Tivoli-casen:** AI åbnede Discover og Define på én gang og gav 48 bilag og 1.000 ingredienser uden en opskrift. Gruppen måtte lave en ekstra ”oprydnings”-diamant. Rigtige interviews og feltobservation var det, AI ikke kunne finde – mennesket skal stadig vælge, kontrollere og tage ansvar.

**Bygning & deployment:**
- Åbn `double-diamond.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/double-diamond:latest`.

**Teori reference:**
Double Diamond, AI-laget (Stingray, Bouschery m.fl., delegering, etiske pauser) og Tivoli-casens AI-refleksion fra `/shared/digicon/AI OG DESIGNPROCESSER/` – bl.a. `MASTER PROMPT - Modeller i Figma.md`, `OVERSIGT - Modeller paa FigJam-boardet.md`, `GENNEMGANG - bilag og modeller.md` og `PITCH OG AI-REFLEKSION - layout/ai-double-diamond.html`.
