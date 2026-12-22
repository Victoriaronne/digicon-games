# Systemkæden – hvilket system mangler?

**Hvad spillet lærer:** Du er systemarkitekt for en voksende webshop. Du læser et scenarie og skal tap det system, der mangler – og dermed træne, hvordan de 10 systemer taler sammen via API'er.

**Sådan spiller du:**
1. Læs scenariet.
2. Tap det system, du mener mangler, blandt de 10 systemer.
3. Du kan prøve igen, hvis du rammer ved siden af – men point gives kun ved første forsøg.
4. Gå videre til næste scenarie, indtil alle 10 er gennemført.
5. Til sidst vises systemkæden med de vigtigste integrationer og en oversigt over alle 10 systemer.

**Systemerne og integrationerne:**
- **DAM → CMS:** Billeder og video hentes direkte fra DAM, så en opdatering straks slår igennem på hjemmesiden.
- **PIM → webshop/CMS:** Produktdata – tekst, billede og video – samles i PIM og fordeles til webshoppen og eksterne forhandlere via feeds og portaler.
- **Webshop → OMS → ERP:** Ordren går fra webshoppen til OMS, som samler ordrer, lager og levering. ERP samler økonomi, indkøb og lager.
- **CRM ↔ ESP:** ESP henter kundedata fra CRM eller shoppen og sender data tilbage om åbning, klik og køb. ESP udfører kommunikationen – den gemmer ikke kundedata.
- **CDP → CEP:** CDP samler data fra mange kilder til ét kundebillede; CEP bruger det til segmentering, kampagner og automatiserede flows.
- **De 10 systemer:** DAM, ERP, CRM, PIM, OMS, CMS, ESP, CDP, HR og CEP.

**Bygning & deployment:**
- Åbn `system-chain.html` direkte i browseren – ingen build eller installation.
- Virker på telefon (tap-baseret, ingen drag-and-drop).
- Til ghcr: pak filen i et lille nginx-image og push til fx `ghcr.io/Victoriaronne/digicon-games/system-chain:latest`.

**Teori reference:**
`/shared/digicon/Eksamensspørgsmål til Systemlandskabet.pdf` samt systemlandskabet i `/shared/digicon/VICTORIA EKSAMEN /6. semester/4 Digital Integration.pdf`.
