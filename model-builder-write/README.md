# Model Builder – skriv felterne selv

**Hvad spillet lærer:** Samme modeller og skeletter som Model Builder, men her får du ingen brikker med navne på. Du skal selv skrive hvert feltnavn i det rigtige felt i modellen – fx »Størrelse & vækst« i SMUKs S-felt – så du lærer at gengive modellernes opbygning udenad, ikke bare at genkende den.

**Sådan spiller du:**
1. Vælg model i menuen – eller kør alle modellerne (BMC først), i rækkefølge eller tilfældigt.
2. Skriv feltnavnet direkte i feltet. Svaret kontrolleres **live**: feltet bliver grønt i samme øjeblik, navnet er rigtigt.
3. Når alle felter er skrevet rigtigt, får du modellens definition og formål, felt for felt.
4. Sidder du fast, viser knappen **»Vis alle navne«** alle svar på én gang – både dem du allerede har skrevet rigtigt, og dem der mangler. Tryk »Skjul svar« for at skrive videre selv; dine egne indtastninger bevares.

**Point:** Et felt giver point, når du skriver det rigtigt selv. Felter, der først bliver rigtige via »Vis alle navne«, giver ingen point – pointtavlen viser kun felter, du selv har skrevet rigtigt.

**Match-regler (live kontrol):**
- Store og små bogstaver er lige meget.
- Ekstra mellemrum, punktummer, bindestreger og parenteser ignoreres – og »&« svarer til »og«.
- Æ, ø og å kan skrives enten med tegnene (æøå) eller som ae/oe/aa; øvrige accenter (fx é) ignoreres.
- Ved felter med forkortelse i parentes – fx »Funktionelle fordele (USP)« – accepteres både hele navnet og navnet uden parentesen.
- Få ekstra accepted former følger materialets ordvalg: »Initialfase« for Initial, »Miljø« for Miljømæssigt og »Lovgivning«/»Legal« for Juridisk.

**Modellerne (19):** De samme som i Model Builder: Business Model Canvas, Value Proposition Canvas, Double Diamond, SMUK, 4 Basics, SWOT, Loyalitetsmatrix (Dick & Basu), Golden Circle, Værditrappen, Imagetrekanten, SEO-pyramiden, Pirate Funnel, Service Blueprint, User story map, ECO-modellen, PESO, PESTEL, Interessentmatrix og Scrum-forløbet.

**Bygning & deployment:**
- Åbn `model-builder-write.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (skriv i felterne, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/model-builder-write:latest`.

**Teori reference:**
Alle modellerne bygger på `/shared/digicon/VICTORIA EKSAMEN /6. semester/1 Overblik.pdf`, `2 Digital Værdiskabelse.pdf`, `3 CRO & Growth Hacking.pdf` og `4 Digital Integration.pdf` samt modeller fra Tivoli-casen i `/shared/digicon/AI OG DESIGNPROCESSER/`. Feltnavnene følger materialets egne betegnelser – fx Dick & Basu med Ægte, Pseudo, Skjult og Ingen loyalitet.
