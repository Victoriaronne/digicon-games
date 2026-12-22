# Touchpoints: Før · Under · Efter

**Hvad spillet lærer:** Du placerer touchpoints i den rigtige fase i gæstens rejse: før, under eller efter besøget. Når alle touchpoints er placeret, vises brugerrejsen med de tre faser.

**Sådan spiller du:**
1. Tryk på et touchpoint-kort i puljen.
2. Tryk på den fase, det hører til: Før besøget, Under besøget eller Efter besøget.
3. Alle touchpoints skal placeres i den rigtige kolonne.
4. Når alle er placeret, vises modellen.

**Modellen bag:**
- Touchpoint-tjek: Før · Under · Efter.
- Kortene er baseret på Tivoli-touchpoints fra bilagene (tivoli.dk, app, Tivolikort, Lux, forlystelsesfotos).
- Efter-fasen er den mest oversete ifølge briefen – i dag findes næsten intet efter besøget.

**Bygning & deployment:**
- Åbn touchpoint-phases.html direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx ghcr.io/Victoriaronne/digicon-games/touchpoint-phases:latest.

**Teori reference:**
Touchpoint-tjek (Før · Under · Efter), brugerrejsen (as-is) og indsigtsrapporten fra /shared/digicon/AI OG DESIGNPROCESSER.
