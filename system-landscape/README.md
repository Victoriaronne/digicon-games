# Systemlandskab – de 10 systemer og eksamensspørgsmålene

**Hvad spillet lærer:** Du træner de 10 systemer bag en digital virksomhed – DAM, ERP, CRM, PIM, OMS, CMS, ESP, CDP, HR og CEP – med spørgsmål og svar fra eksamensmaterialet.

**Sådan spiller du:**
1. Vælg runde i menuen: hurtig runde (1 spørgsmål pr. system), alle 30 eksamensspørgsmål eller ét system ad gangen.
2. Læs spørgsmålet og vælg det rigtige svar blandt tre muligheder.
3. Få feedback med den faglige forklaring – og se, hvad det rigtige svar var, hvis du ramte ved siden af.
4. Gå videre til næste runde.
5. Til sidst vises oversigten over alle 10 systemer med brugere og integrationsnøglen.

**Systemerne bag:**
- **DAM (Digital Asset Management):** Centralt digitalt bibliotek til billeder, video, logoer og dokumenter med faste regler for navngivning og metadata. Kan kobles til CMS, så billeder opdateres direkte.
- **ERP (Enterprise Resource Planning):** Interne ressourcer og processer – økonomi, indkøb og lager. Fordele: effektivisering og overblik; ulemper: dyrt, komplekst og kræver oplæring.
- **CRM (Customer Relationship Management):** Kundedata, relationer, salg og service. Målret tilbud, følg leads op, segmentér fx efter alder, geografi, købshistorik og kundeværdi.
- **PIM (Product Information Management):** Al produktdata ét sted – tekst, lyd, billede og video. Deles med eksterne via portaler, feeds og adgangsrettigheder. Leverandører: Kontainer, Akeneo, Inriver, Pimcore og Agility.
- **OMS (Order Management System):** Ordrer, lager og levering på tværs af kanaler – især ved mange ordrer. Ikke nødvendigt for små virksomheder med få og simple ordrer.
- **CMS (Content Management System):** Byg og administrér hjemmesider – brugervenligt, sjældent kode, flere administratorer. Begrænsede muligheder ved store projekter.
- **ESP (E-mail Service Platform):** Sender, styrer og måler e-mails. Henter kundedata fra shop/CRM og sender åbnings-, klik- og købsdata tilbage. GDPR, spamfiltre og Apple Mails automatiske åbninger er vigtige begrænsninger.
- **CDP (Customer Data Platform):** Samler data fra mange kilder til ét kundebillede på tværs af kanaler. Styrker databeskyttelse – nej til sporing og sletning slår igennem overalt.
- **HR (Human Resources):** Tre typer – HR operative, HRM og HCM. Fordele: effektivisering og overblik. Udfordringer: integration, fleksibilitet, legacy, GDPR og kultur.
- **CEP (Customer Engagement Platform):** Kommunikation og engagement – segmentering, kampagner, automatiserede flows og A/B-tests på tværs af kanaler. Pas på notification fatigue.

**Bygning & deployment:**
- Åbn `system-landscape.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/system-landscape:latest`.

**Teori reference:**
`/shared/digicon/Eksamensspørgsmål til Systemlandskabet.pdf` samt systemlandskabet i `/shared/digicon/VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf`.
