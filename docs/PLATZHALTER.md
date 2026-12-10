# Platzhalter-Übersicht

Automatisch erzeugt mit `node scripts/placeholder-report.mjs` am 2026-12-09.

Alle offenen Angaben stehen im Theme als `[[PLATZHALTER: …]]`. Im Shop werden sie gelb markiert, solange unter *Theme-Einstellungen → Platzhalter* „Platzhalter im Frontend markieren“ aktiv ist. Vor dem Livegang die Markierung ausschalten und mit diesem Skript prüfen, dass nichts mehr offen ist.

**157 verschiedene Platzhalter** in 257 Fundstellen.

Zusätzlich zu prüfen (kein Platzhalter-Text, aber zeitabhängig):

- Regionalseiten und Blogartikel enthalten Formulierungen aus der Vor-Eröffnungsphase (z. B. „entsteht“, „Zur Eröffnung“, „sobald wir eröffnen“). Nach der Eröffnung umformulieren.
- Der Artikel „Padel in Soest: Eröffnung“ und der Call-to-Action unter Blogartikeln („Ein festes Eröffnungsdatum geben wir bekannt …“) gehören nach der Eröffnung aktualisiert.

## Einrichtung im Admin (8)

| Platzhalter | Fundorte |
|---|---|
| Blogartikel importieren – siehe content/blog | Standardwert in Section blog-posts.liquid (greift, wenn das Feld leer bleibt) |
| Buchungs-URL in den Theme-Einstellungen eintragen | snippets/button.liquid |
| Event-Produkte anlegen | Theme-Editor → Seite „events-turniere“ (Vorlage page.events-turniere)<br>Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) |
| Event-Produkte anlegen (siehe docs/ADMIN-SETUP.md) | Theme-Editor → Kollektion-Vorlage „events“ |
| Event-Produkte in der Kollektion „events“ anlegen | Theme-Editor → Startseite |
| Gutschein-Produkte anlegen (siehe docs/ADMIN-SETUP.md) | Theme-Editor → Kollektion-Vorlage „gutscheine“ |
| Gutschein-Produkte in der Kollektion „gutscheine“ anlegen | Theme-Editor → Startseite |
| Produkte in dieser Kollektion anlegen | Standardwert in Section featured-collection.liquid (greift, wenn das Feld leer bleibt) |

## Marke & Texte (11)

| Platzhalter | Fundorte |
|---|---|
| aktuelle Aktion | Theme-Editor → Header (Ankündigungsleiste) |
| Claim | Theme-Editor → Startseite<br>Standardwert in Section hero.liquid (greift, wenn das Feld leer bleibt) |
| echte Google-Bewertungen | Theme-Editor → Startseite<br>Standardwert in Section reviews.liquid (greift, wenn das Feld leer bleibt) |
| Entscheidung Schriften | Theme-Einstellungen (Zahnrad im Theme-Editor) |
| eröffnet am … / Eröffnung am … | Theme-Einstellungen (Zahnrad im Theme-Editor) |
| Eröffnungsdatum – bisher „Ende 2026“ | Theme-Editor → Seite „indoor-padel-soest“ (Vorlage page.indoor-padel-soest)<br>Theme-Editor → Seite „padel-anroechte“ (Vorlage page.padel-anroechte)<br>Theme-Editor → Seite „padel-bad-sassendorf“ (Vorlage page.padel-bad-sassendorf)<br>Theme-Editor → Seite „padel-erwitte“ (Vorlage page.padel-erwitte)<br>Theme-Editor → Seite „padel-kreis-soest“ (Vorlage page.padel-kreis-soest)<br>Theme-Editor → Seite „padel-lippstadt“ (Vorlage page.padel-lippstadt)<br>Theme-Editor → Seite „padel-moehnesee“ (Vorlage page.padel-moehnesee)<br>Theme-Editor → Seite „padel-soest“ (Vorlage page.padel-soest) (2×)<br>Theme-Editor → Seite „padel-warstein“ (Vorlage page.padel-warstein)<br>Theme-Editor → Seite „padel-werl“ (Vorlage page.padel-werl)<br>Theme-Editor → Seite „padelhalle-soest“ (Vorlage page.padelhalle-soest) |
| Geschichte von Padel Village | Theme-Editor → Seite „ueber-uns“ (Vorlage page.ueber-uns) |
| Merch/Bälle, falls Shop-Artikel geplant | Theme-Editor → Startseite |
| Philosophie von Padel Village | Theme-Editor → Seite „ueber-uns“ (Vorlage page.ueber-uns) |
| Stellen? | Theme-Editor → Footer |
| wofür einlösbar | Theme-Editor → Kollektion-Vorlage „gutscheine“<br>Theme-Einstellungen (Zahnrad im Theme-Editor)<br>Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) |

## Preise (22)

| Platzhalter | Fundorte |
|---|---|
| ab-Preis €/h | Theme-Einstellungen (Zahnrad im Theme-Editor) |
| Abend | Theme-Editor → Seite „preise“ (Vorlage page.preise) (2×) |
| Altersgruppen, Zeiten, Preis | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Betrag | Theme-Editor → Seite „preise“ (Vorlage page.preise) (2×) |
| Dauer, Preis | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Dauer, Teilnehmer, Preis | Theme-Editor → Seite „academy“ (Vorlage page.academy) (3×) |
| Foto – Kolleg:innen beim Padel nach Feierabend | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| früher Nachmittag | Theme-Editor → Seite „preise“ (Vorlage page.preise) (2×) |
| Grundpreis bis X Personen, Preis je weitere Person, max. Personen | Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) (4×) |
| Gutschein-App für Wunschbetrag ab 10 € ja/nein | Theme-Editor → Kollektion-Vorlage „gutscheine“ |
| Leihpreise | Theme-Editor → Seite „faq“ (Vorlage page.faq) |
| Leihpreise, Automat? | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| Nebenzeit, z. B. vormittags | Theme-Editor → Seite „preise“ (Vorlage page.preise) (2×) |
| Preis | Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) (2×)<br>Theme-Editor → Seite „preise“ (Vorlage page.preise) (4×)<br>Standardwert in Section price-table.liquid (greift, wenn das Feld leer bleibt) (2×)<br>snippets/price.liquid |
| Preis Doppel | Theme-Editor → Seite „preise“ (Vorlage page.preise) (6×) |
| Preis Single | Theme-Editor → Seite „preise“ (Vorlage page.preise) (6×) |
| Preisliste Doppel- und Single-Court nach Zeitfenstern | Theme-Editor → Seite „preise“ (Vorlage page.preise) |
| weitere Staffel | Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) (4×) |
| X | Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) (4×) |
| Zeitfenster | Standardwert in Section price-table.liquid (greift, wenn das Feld leer bleibt) |
| Zeitfenster für Epassi | Theme-Editor → Seite „epassi“ (Vorlage page.epassi) |
| Zeitfenster für Wellpass | Theme-Editor → Seite „wellpass“ (Vorlage page.wellpass) |

## Standort & Anfahrt (4)

| Platzhalter | Fundorte |
|---|---|
| Anfahrt | Standardwert in Section location.liquid (greift, wenn das Feld leer bleibt) |
| Anfahrt mit Bahn/Bus, nächste Haltestelle | Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) |
| Anfahrt mit dem Auto, z. B. über A44 / B1 | Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) |
| Anfahrt mit dem Fahrrad, Fahrradstellplätze? | Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) |

## Technik & Abläufe (14)

| Platzhalter | Fundorte |
|---|---|
| Ablauf Kursbuchung im Buchungssystem | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Ablauf Tür – wann kommt der Code, wie öffnet die Tür, ab wann vor Spielbeginn? | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| API/Embed des Buchungssystems | Standardwert in Section events-list.liquid (greift, wenn das Feld leer bleibt) |
| Buchungskalender-App oder Terminabstimmung per E-Mail | Theme-Editor → Kollektion-Vorlage „events“<br>Theme-Editor → Produkt-Vorlage „event“ |
| Datenquelle Termine – API/Embed des Buchungssystems | Theme-Editor → Startseite<br>Theme-Editor → Seite „termine“ (Vorlage page.termine) |
| Einbettungscode | Standardwert in Section embed.liquid (greift, wenn das Feld leer bleibt) |
| Einlöseweg – z. B. Gutscheincode im Buchungssystem hinterlegen / Code per E-Mail einreichen und Guthaben im Buchungssystem bekommen / anderer Weg | Theme-Editor → Kollektion-Vorlage „gutscheine“ (2×)<br>Theme-Editor → Seite „faq“ (Vorlage page.faq)<br>Theme-Editor → Produkt-Vorlage „gift-card“ (2×)<br>Theme-Editor → Produkt-Vorlage „gutschein“<br>Theme-Einstellungen (Zahnrad im Theme-Editor)<br>Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) (4×) |
| Licht – startet automatisch mit der Buchung? | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| Name des Buchungssystems | Theme-Editor → Seite „faq“ (Vorlage page.faq)<br>Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts)<br>Theme-Einstellungen (Zahnrad im Theme-Editor) |
| Name und URL des Buchungssystems | Theme-Einstellungen (Zahnrad im Theme-Editor) |
| Ranking-Daten | Theme-Editor → Startseite<br>Theme-Editor → Seite „ranking“ (Vorlage page.ranking)<br>Standardwert in Section ranking.liquid (greift, wenn das Feld leer bleibt) (2×) |
| Versand des Codes – automatisiert per App/Flow oder manuell | Theme-Editor → Produkt-Vorlage „gutschein“ |
| Vorgehen bei Problemen mit dem Zugangscode / Notfallkontakt | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| WhatsApp-Community-Link | Standardwert in Section community.liquid (greift, wenn das Feld leer bleibt)<br>Theme-Einstellungen (Zahnrad im Theme-Editor) |

## Recht & Regeln (17)

| Platzhalter | Fundorte |
|---|---|
| Absage einzelner Personen | Theme-Editor → Produkt-Vorlage „event“ |
| Buchungs- und Stornobedingungen | Theme-Editor → Seite „faq“ (Vorlage page.faq) |
| Gültigkeit, z. B. 3 Jahre gesetzlich | Theme-Editor → Kollektion-Vorlage „gutscheine“<br>Theme-Editor → Seite „faq“ (Vorlage page.faq)<br>Theme-Editor → Produkt-Vorlage „gift-card“<br>Theme-Editor → Produkt-Vorlage „gutschein“<br>Theme-Einstellungen (Zahnrad im Theme-Editor)<br>Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) (4×) |
| Hallenordnung von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| Hausrecht – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| HRB-Nummer | Theme-Editor → Seite „impressum“ (Vorlage page.impressum) |
| Jugendschutz – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| Notfälle – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| Nutzung auf eigene Gefahr – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| Ordnung & Sauberkeit – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| rechtlich geprüfte Ergänzungen, z. B. Verantwortlich nach § 18 Abs. 2 MStV, Verbraucherstreitbeilegung | Theme-Editor → Seite „impressum“ (Vorlage page.impressum) |
| Regelung Absage einzelner Personen | Theme-Editor → Seite „faq“ (Vorlage page.faq) |
| Schuhe, Glas & Schläger – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| Teileinlösung möglich ja/nein | Theme-Editor → Kollektion-Vorlage „gutscheine“<br>Theme-Editor → Seite „faq“ (Vorlage page.faq)<br>Theme-Editor → Produkt-Vorlage „gift-card“<br>Theme-Einstellungen (Zahnrad im Theme-Editor)<br>Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) |
| USt-IdNr. | Theme-Editor → Seite „impressum“ (Vorlage page.impressum) |
| Videoüberwachung – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |
| Zutritt & Spielzeit – von Padel Village freigeben | Theme-Editor → Seite „hallenordnung“ (Vorlage page.hallenordnung) |

## Academy & Events (20)

| Platzhalter | Fundorte |
|---|---|
| Ablauf des Events | Theme-Editor → Produkt-Vorlage „event“ |
| Altersempfehlung, Betreuung | Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) |
| Badges – eigenes System | Theme-Editor → Seite „ranking“ (Vorlage page.ranking) |
| Coaches | Standardwert in Section team-grid.liquid (greift, wenn das Feld leer bleibt) |
| Courts | Theme-Editor → Produkt-Vorlage „event“<br>Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt) |
| Das erwartet euch | Theme-Editor → Produkt-Vorlage „event“ |
| Datum | Theme-Editor → Seite „events-turniere“ (Vorlage page.events-turniere)<br>Theme-Editor → Seite „preise“ (Vorlage page.preise)<br>Standardwert in Section price-table.liquid (greift, wenn das Feld leer bleibt) |
| Dauer | Theme-Editor → Produkt-Vorlage „event“<br>Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt) |
| Dauer, Teilnehmer | Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) |
| Idee und Philosophie der Village Academy | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Kinder- und Jugendtraining – Altersgruppen, Zeiten, Trainer:innen | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Kursangebot und Start der Academy | Theme-Editor → Startseite |
| Lounge/Getränke? | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| Nächstes Turnier – Name, Format, Anmeldung | Theme-Editor → Seite „events-turniere“ (Vorlage page.events-turniere) |
| Open-Match-Termine / Community-Kanal | Theme-Editor → Seite „padel-ausprobieren“ (Vorlage page.padel-ausprobieren) |
| Personen | Theme-Editor → Produkt-Vorlage „event“<br>Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt) |
| Punktesystem – eigenes System | Theme-Editor → Seite „ranking“ (Vorlage page.ranking) |
| Stornierung & Verschiebung | Theme-Editor → Produkt-Vorlage „event“ |
| Turnierformate – GPS, DPV-Portal | Theme-Editor → Seite „events-turniere“ (Vorlage page.events-turniere) |
| Weg zur Buchung | Theme-Editor → Produkt-Vorlage „event“ |

## Business (14)

| Platzhalter | Fundorte |
|---|---|
| Ablauf Epassi | Theme-Editor → Seite „epassi“ (Vorlage page.epassi) |
| Ablauf Wellpass | Theme-Editor → Seite „wellpass“ (Vorlage page.wellpass) |
| Check-in mit Epassi | Theme-Editor → Seite „epassi“ (Vorlage page.epassi) |
| Check-in mit Wellpass | Theme-Editor → Seite „wellpass“ (Vorlage page.wellpass) |
| Check-in-Ablauf mit Firmenfitness | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| Firmenfitness – Single-Court inklusive? | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| Konditionen Epassi | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| Konditionen Epassi – Kooperation bestätigt? | Theme-Editor → Seite „business“ (Vorlage page.business)<br>Theme-Editor → Seite „epassi“ (Vorlage page.epassi) |
| Konditionen Wellpass | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| Konditionen Wellpass – Kooperation bestätigt? | Theme-Editor → Seite „business“ (Vorlage page.business)<br>Theme-Editor → Seite „wellpass“ (Vorlage page.wellpass) |
| Kooperationen bestätigt? | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| Leistungsumfang Epassi | Theme-Editor → Seite „epassi“ (Vorlage page.epassi) |
| Leistungsumfang Firmenfitness | Theme-Editor → Seite „firmenfitness“ (Vorlage page.firmenfitness) |
| Leistungsumfang Wellpass | Theme-Editor → Seite „wellpass“ (Vorlage page.wellpass) |

## Fotos (47)

| Platzhalter | Fundorte |
|---|---|
| Coaches – Name, Foto, Lizenz, Schwerpunkt | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Foto | snippets/media.liquid |
| Foto – ' \| append: collection.title \| append: ' | Standardwert in Section main-list-collections.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Blick über Doppel- und Single-Court | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| Foto – Coach erklärt Gruppe den Aufschlag | Theme-Editor → Startseite |
| Foto – Coach mit Gruppe auf dem Court | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Foto – Doppel-Court | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Foto – Doppel-Court in der Halle Soest | Theme-Editor → Seite „padel-soest“ (Vorlage page.padel-soest) |
| Foto – Doppel-Court mit vier Spieler:innen in der Halle Soest | Theme-Editor → Startseite |
| Foto – Doppel-Court mit vier Spielern | snippets/media.liquid |
| Foto – Eingang der Halle mit Code-Tastenfeld | Theme-Editor → Startseite |
| Foto – Eingang mit Code-Zugang | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Foto – Einsteiger:innen beim ersten Match | Theme-Editor → Seite „padel-spielen-soest“ (Vorlage page.padel-spielen-soest) |
| Foto – Gründer Adriano Hüwel, Hannes Terholsen und Andre Michael Herbert | Theme-Editor → Seite „ueber-uns“ (Vorlage page.ueber-uns) |
| Foto – Gruppe beim Event | Theme-Editor → Startseite |
| Foto – Gruppe teilt sich einen Doppel-Court | Theme-Editor → Seite „preise“ (Vorlage page.preise) |
| Foto – Gutschein-Motiv Classic Hellblau | Theme-Editor → Footer<br>Standardwert in Section promo-banner.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Gutschein-Motive | Theme-Editor → Startseite |
| Foto – Halle Padel Village Soest | Theme-Editor → Seite „padel-anroechte“ (Vorlage page.padel-anroechte)<br>Theme-Editor → Seite „padel-bad-sassendorf“ (Vorlage page.padel-bad-sassendorf)<br>Theme-Editor → Seite „padel-erwitte“ (Vorlage page.padel-erwitte)<br>Theme-Editor → Seite „padel-lippstadt“ (Vorlage page.padel-lippstadt)<br>Theme-Editor → Seite „padel-moehnesee“ (Vorlage page.padel-moehnesee)<br>Theme-Editor → Seite „padel-warstein“ (Vorlage page.padel-warstein)<br>Theme-Editor → Seite „padel-werl“ (Vorlage page.padel-werl) |
| Foto – Halle von außen | Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) |
| Foto – Halle von außen mit Parkplatz | Theme-Editor → Seite „padel-kreis-soest“ (Vorlage page.padel-kreis-soest) |
| Foto – Hallenübersicht | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Foto – Hallenübersicht mit allen 4 Courts | Theme-Editor → Seite „padelhalle-soest“ (Vorlage page.padelhalle-soest) |
| Foto – Indoor-Court bei LED-Licht | Theme-Editor → Seite „indoor-padel-soest“ (Vorlage page.indoor-padel-soest) |
| Foto – Innenansicht Halle | Theme-Editor → Seite „padel-village-soest“ (Vorlage page.padel-village-soest) |
| Foto – Kinder beim Padeltraining | Theme-Editor → Seite „academy“ (Vorlage page.academy) |
| Foto – Lachende Einsteiger:innen auf dem Court | Theme-Editor → Seite „padel-ausprobieren“ (Vorlage page.padel-ausprobieren) |
| Foto – Leihschläger | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Foto – Merch / Bälle | Theme-Editor → Startseite |
| Foto – Motiv | Standardwert in Section collection-tiles.liquid (greift, wenn das Feld leer bleibt)<br>Standardwert in Section hero.liquid (greift, wenn das Feld leer bleibt)<br>Standardwert in Section image-with-text.liquid (greift, wenn das Feld leer bleibt)<br>Standardwert in Section multicolumn.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Padel mit Epassi | Theme-Editor → Seite „epassi“ (Vorlage page.epassi) |
| Foto – Padel mit Wellpass | Theme-Editor → Seite „wellpass“ (Vorlage page.wellpass) |
| Foto – Parkplatz | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Foto – Porträt | Standardwert in Section team-grid.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Porträt Adriano Hüwel | Theme-Editor → Seite „ueber-uns“ (Vorlage page.ueber-uns) |
| Foto – Porträt Andre Michael Herbert | Theme-Editor → Seite „ueber-uns“ (Vorlage page.ueber-uns) |
| Foto – Porträt Hannes Terholsen | Theme-Editor → Seite „ueber-uns“ (Vorlage page.ueber-uns) |
| Foto – Siegerehrung bei einem Turnier | Theme-Editor → Seite „events-turniere“ (Vorlage page.events-turniere) |
| Foto – Single-Court | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Foto – Single-Court mit zwei Spieler:innen | Theme-Editor → Startseite |
| Foto – Single-Court, Duell 1 gegen 1 | Theme-Editor → Seite „single-court“ (Vorlage page.single-court) |
| Foto – Spieler:in tippt Zugangscode an der Hallentür | Theme-Editor → Seite „so-funktionierts“ (Vorlage page.so-funktionierts) |
| Foto – Team beim Firmenevent | Theme-Editor → Seite „business“ (Vorlage page.business) |
| Foto – Umkleiden | Theme-Editor → Seite „die-halle“ (Vorlage page.die-halle) |
| Partner – Logos und Namen | Theme-Editor → Seite „business“ (Vorlage page.business) |
| Partner-Logo | Theme-Editor → Seite „business“ (Vorlage page.business) (4×) |
| Produktbild – ' \| append: product.title \| append: ' | Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt)<br>snippets/product-card.liquid |

