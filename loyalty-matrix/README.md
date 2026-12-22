# Loyalitetsmatris – hukommelsesspil

**Hvad spillet lærer:** Du matcher de fire felter i en 2×2-model via memory. Spillet indeholder tre modeller: Dick & Basus loyalitetsmatrix, positioneringskortet og SWOT. Når alle par er fundet, vises selve modellen med akser og kvadranter.

**Sådan spiller du:**
1. Vælg en matrice i menuen, eller tryk "Bland og start forfra" for at få en tilfældig matrice.
2. Tryk to kort ad gangen for at vende dem.
3. Find de fire par.
4. Når alle par er matchet, vises modellen på skærmen.

**Modellerne bag:**
- **Dick & Basu (1994):** X-akse = holdning (svag → stærk), Y-akse = adfærd (sjælden → hyppig). Sand, falsk, latent og ingen loyalitet.
- **Positioneringskort:** X-akse = loyalitet (transaktionel → emotionel), Y-akse = digital relation (svag → stærk).
- **SWOT:** interne/eksterne og positive/negative faktorer.

**Bygning & deployment:**
- Åbn loyalty-matrix.html direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx ghcr.io/Victoriaronne/digicon-games/loyalty-matrix:latest.

**Teori reference:**
Dick & Basu (1994) loyalitetsmatrix, positioneringskort og SWOT fra studiematerialet i /shared/digicon/AI OG DESIGNPROCESSER.
