# Prompt: Shopify-Store für Padel Village Soest (padelvillage.de)

## 1. Auftrag

Baue für **Padel Village Soest** einen kompletten **Shopify-Store als Website** (Online Store 2.0 Theme in Liquid). Der Store ersetzt die bisherige Website padelvillage.de und ist gleichzeitig der zentrale Verkaufskanal für Gutscheine.

Vorlagen und wofür sie dienen:

| Vorlage | URL | Was übernommen wird |
|---|---|---|
| Perlenreich (Shopify-Store) | https://www.perlen-reich.de/ | Shop-Aufbau, Header mit Dropdown-Menüs und Icons, Sektionstypen der Startseite, Gutschein-Kollektion, Event-Produkte mit Personen-Varianten, Produktseiten mit Akkordeons, Standortseite mit Öffnungszeiten, Footer, Newsletter |
| Padel Pulse | https://padel-pulse.de/ | Padel-spezifische Seiten und Inhalte: Angebot, So funktioniert's, Preise, Academy/Training, Events & Turniere, Termine, Ranking, Business, Firmenfitness, Community, Hallenordnung, Gutscheine mit Motiven |
| Padel Village | https://www.padelvillage.de/ | **Alle Inhalte und Fakten** (Abschnitt 3), bestehende Blogartikel, Single-Court-Seite, SEO-Regionalseiten |

Regeln:
- Keine Inhalte, Namen, Preise, Adressen oder Fotos von Perlenreich übernehmen. Von Perlenreich nur Struktur und Funktionsweise.
- Keine Inhalte, Preise, Personen oder Rechtstexte von Padel Pulse übernehmen. Von Padel Pulse Struktur und Seitenlogik.
- Fehlende Informationen nie erfinden. Immer als `[[PLATZHALTER: Beschreibung]]` einsetzen. In Sektionen als Standardtext der Theme-Einstellung hinterlegen und im Frontend gelb markieren (CSS-Klasse `.placeholder`), damit sie vor dem Livegang auffallen.
- Sprache: Deutsch, Du-Ansprache, locker-sportlich. Englisch als zweite Sprache vorbereiten (Shopify Translate & Adapt), Inhalte: `[[PLATZHALTER: EN-Übersetzung gewünscht?]]`.

---

## 2. Design

### 2.1 Layout
- Gesamteindruck und Komponenten wie perlen-reich.de: Ankündigungsleiste, Header mit Dropdowns und Icons (Suche, Konto, Warenkorb), Hero mit zwei Buttons, Bild-mit-Text-Blöcke, Slider/Karussells mit Produktkarten („ab“-Preise), Kollektions-Kacheln, Newsletter-Block, Warenkorb als Seitenpanel (Drawer), Footer mit Spalten, Zahlungsicons, Sprach- und Länderauswahl.
- Padel-spezifische Komponenten wie padel-pulse.de: Kurzfakten-Liste im Hero, Termin-Liste mit Belegungsbalken, Ranking-Tabelle, Abschluss-CTA-Box („4 Courts · 24/7 · ab … €/h · Parken kostenlos“), Community-Block, Kontakt-Block mit drei Karten.

### 2.2 Farben
- Alle Farbrollen wie bei Perlenreich aufbauen, aber die Primär-/Akzentfarbe ist das **Padel-Village-Hellblau**: `[[PLATZHALTER: exakter HEX-Wert aus dem Logo https://www.padelvillage.de/logo.png]]`.
- In den Theme-Einstellungen (`settings_schema.json`, Farbschemata) anlegen:
  - `pv-blue` – Buttons, Links, Akzente, Ankündigungsleiste
  - `pv-blue-dark` – Hover/aktiv (ca. 15–20 % dunkler)
  - `pv-blue-light` – Sektionshintergründe (ca. 85–90 % heller)
  - Neutrale Töne (Weiß, Off-White, Anthrazit) für Text und Flächen
- Kontrast WCAG AA. Falls weiße Schrift auf Hellblau zu schwach ist: dunkle Schrift auf hellblauen Buttons.

### 2.3 Typografie
- Schriften wie perlen-reich.de: `[[PLATZHALTER: Headline-Font Perlenreich]]`, `[[PLATZHALTER: Body-Font Perlenreich]]` (aus dem Theme-CSS auslesen; alternativ die Fonts von padel-pulse.de – Entscheidung: `[[PLATZHALTER]]`).
- Fonts über die Shopify-Font-Bibliothek oder lokal im Theme einbinden, nicht über externe CDNs.

### 2.4 Bilder
- Logo: https://www.padelvillage.de/logo.png
- OG-/Social-Bild: https://www.padelvillage.de/og/padel-village-soest-og.png
- Alle übrigen Bilder als Bild-Einstellung der jeweiligen Sektion mit Motivbeschreibung: `[[PLATZHALTER: Foto – Motiv]]`. Vorerst dürfen Fotos von padel-pulse.de eingesetzt werden; jedes davon in der Platzhalterliste als „TEMP Padel Pulse“ führen. Keine Perlenreich-Fotos.

---

## 3. Fakten Padel Village (verbindlich)

| Punkt | Inhalt |
|---|---|
| Name | Padel Village Soest |
| Firma | Padel Village GmbH |
| Adresse | Overweg 27, 59494 Soest |
| Telefon | +49 1577 2939680 |
| E-Mail | info@padelvillage.de |
| Instagram | https://www.instagram.com/padelvillagesoest/ (@padelvillagesoest) |
| Öffnungszeiten | 24/7, Mo–So 0–24 Uhr |
| Courts | 4 Indoor-Courts, vollverglast, professioneller Belag: 2 Doppel-Courts (2 gegen 2) + 2 Single-Courts (1 gegen 1) |
| Single-Court | ca. 6 × 20 m (Standard 10 × 20 m), gleiche Regeln wie Doppel, kein 4. Spieler nötig, intensiver |
| Halle | klimatisiert, LED-Beleuchtung |
| Ausstattung | Umkleiden und Duschen, Leihschläger und Bälle vor Ort, kostenlose Parkplätze direkt an der Halle |
| Zugang | Online buchen → Zugangscode → mit Code rein, kein Personal vor Ort |
| Buchung | externe Buchungs-App: `[[PLATZHALTER: Name und URL des Buchungssystems]]` |
| Abrechnung | pro Court und Zeitfenster, nicht pro Person (Doppel ÷ 4, Single ÷ 2); Nebenzeiten (vormittags, früher Nachmittag) günstiger als Abend/Wochenende |
| Preise | `[[PLATZHALTER: Preisliste Doppel- und Single-Court nach Zeitfenstern]]` |
| Mitgliedschaft | aktuell keine nötig, kein Jahresbeitrag |
| Angebote (angekündigt) | Probestunden/Schnupperkurs, Kinder- und Jugendtraining, Firmenevents, Turniere, Open Matches |
| Zielgruppe | Einsteiger bis Fortgeschrittene im Kreis Soest; kein Verein, keine Vorkenntnisse, keine eigene Ausrüstung nötig; Sportkleidung und saubere Hallenschuhe |
| Status | `[[PLATZHALTER: eröffnet am … / Eröffnung am …]]` |
| Geschäftsführer | Adriano Hüwel, Hannes Terholsen, Andre Michael Herbert |
| Registergericht | Amtsgericht Arnsberg, HRB `[[PLATZHALTER]]`, USt-IdNr. `[[PLATZHALTER]]` |

USPs: flexible Court-Wahl (Single oder Doppel), 24/7 spielen, einfacher Einstieg, aktiv & sozial, Teamgeist, flexibel online planbar.

---

## 4. Globale Elemente

1. **Ankündigungsleiste** (wie Perlenreich, rotierend): z. B. „Gutscheine online kaufen – sofort per E-Mail“, „24/7 geöffnet“, `[[PLATZHALTER: aktuelle Aktion]]`.
2. **Header:** Logo links, Hauptmenü mit Dropdowns (Abschnitt 5), rechts Icons Suche, Konto, Warenkorb und ein hervorgehobener Button **„Court buchen“** → Buchungssystem-URL (Platzhalter). Mobile: Burger-Menü, Buchen-Button und Warenkorb sichtbar.
3. **Warenkorb-Drawer** wie Perlenreich, Leerzustand „Dein Warenkorb ist noch leer“ + Button „Gutscheine entdecken“.
4. **Community-Block:** `[[PLATZHALTER: WhatsApp-Community-Link]]`, sonst Instagram.
5. **Abschluss-CTA-Box:** „4 Courts · 24/7 · ab `[[PLATZHALTER]]` €/h · Parken kostenlos“ + „Court buchen“.
6. **Newsletter-Block** (Shopify-Kundenformular) wie Perlenreich, Text auf Padel Village angepasst.
7. **Footer** (Spalten wie Perlenreich):
   - **Padel Village:** Über uns, Standort & Anfahrt, Jobs `[[PLATZHALTER: Stellen?]]`, Blog
   - **Hilfe:** FAQ, So funktioniert's, Preise, Gutscheine einlösen, Kontakt (+ Telefon, E-Mail)
   - **Padel rund um Soest:** Padel in Soest, Padel im Kreis Soest, Padel in Lippstadt, Padel in Werl
   - **Rechtliches:** Impressum, AGB, Datenschutz, Widerrufsbelehrung, Cookie-Einstellungen, Hallenordnung
   - darunter Zahlungsicons (automatisch aus den aktiven Zahlungsarten), Sprach-/Länderauswahl, „© 2026 Padel Village“, Instagram-Icon
8. **Cookie-Banner:** Shopify Customer Privacy; Google Maps, Instagram und externe Embeds erst nach Einwilligung laden.

---

## 5. Navigation und Seitenstruktur

Hauptmenü (Dropdown-Logik wie Perlenreich, Inhalte wie Padel Pulse):

| Menüpunkt | Unterpunkte | Shopify-URL |
|---|---|---|
| **Padel spielen** | Court buchen (extern) · So funktioniert's · Preise · Single-Court · Padel ausprobieren | /pages/so-funktionierts · /pages/preise · /pages/single-court · /pages/padel-ausprobieren |
| **Besuche uns** | Öffnungszeiten & Anfahrt · Die Halle · Hallenordnung | /pages/padel-village-soest · /pages/die-halle · /pages/hallenordnung |
| **Academy** | Kurse & Coaches · Training anfragen · Kids & Jugend | /pages/academy · /pages/training · /pages/academy#kids |
| **Events** | Termine · Turniere · Ranking · Geburtstag · Firmenevent · Gruppenevent / JGA | /pages/termine · /pages/events-turniere · /pages/ranking · /collections/events |
| **Business** | Partner werden · Firmenfitness (Wellpass, Epassi) | /pages/business · /pages/firmenfitness · /pages/wellpass · /pages/epassi |
| **Gutscheine** | – | /collections/gutscheine |
| **Kontakt** | – | /pages/kontakt |

Weitere Seiten: /pages/ueber-uns, /pages/mitgliedschaft (nur wenn es Mitgliedschaften gibt, sonst weglassen), /pages/faq, /pages/padel-soest, /pages/padel-kreis-soest, /pages/padel-lippstadt, /pages/padel-werl, /pages/impressum, Shopify-Richtlinien (AGB, Datenschutz, Widerruf), Blog /blogs/blog.

**Weiterleitungen (Shopify → Online Store → Navigation → URL-Weiterleitungen)** für alle bisherigen padelvillage.de-URLs, damit das Google-Ranking erhalten bleibt:
- /single-court → /pages/single-court
- /preise → /pages/preise
- /kontakt → /pages/kontakt
- /booking → `[[PLATZHALTER: Buchungs-URL]]` bzw. /pages/so-funktionierts
- /padel-soest, /padelhalle-soest, /indoor-padel-soest, /padel-spielen-soest, /padel-kreis-soest, /padel-lippstadt, /padel-werl → jeweilige /pages/…
- /blog → /blogs/blog, /blog/[artikel] → /blogs/blog/[artikel] (alle 8 Artikel)
- /impressum, /datenschutz → neue Rechtsseiten

---

## 6. Gutscheine (Kernfunktion)

Kombination aus Perlenreich (Gutschein-Kollektion mit Festbeträgen + Erlebnis-Gutscheinen, digitaler Versand per E-Mail) und Padel Pulse (Wunschbetrag ab 10 €, mehrere Motive, prominente Bewerbung).

### 6.1 Kollektion /collections/gutscheine
Aufbau wie Perlenreichs Gutschein-Kollektion:
1. H1 „Verschenke Padel“ (oder `[[PLATZHALTER: Headline]]`) + zwei kurze Einleitungstexte: digital, sofort per E-Mail, einlösbar für `[[PLATZHALTER: wofür einlösbar]]`.
2. Filter und Sortierung (Preis, Verfügbarkeit).
3. Abschnitt **„Wertgutscheine“**
4. Abschnitt **„Erlebnis-Gutscheine“**
5. Block „So funktioniert's“: kaufen → E-Mail mit Code → einlösen (3 Schritte)
6. Kurz-FAQ (Gültigkeit, Einlösung, Teileinlösung, Ausdrucken)

### 6.2 Wertgutscheine
- **Shopify-eigene Geschenkkarten** verwenden (Produkttyp Geschenkkarte), damit Shopify Codes automatisch erzeugt, per E-Mail verschickt und Restguthaben führt.
- Option „Motiv“ (wie Padel Pulse): Classic Hellblau · Geburtstag · Weihnachten · `[[PLATZHALTER: weitere Motive]]`. Je Motiv ein eigenes Produktbild.
- Option „Betrag“: `[[PLATZHALTER: Stückelungen, Vorschlag 10 / 20 / 25 / 30 / 50 / 75 / 100 €]]`.
- Wunschbetrag (frei wählbar ab 10 € wie bei Padel Pulse) ist mit Shopify-Bordmitteln nicht möglich → `[[PLATZHALTER: Gutschein-App für Wunschbetrag ja/nein]]`.
- Auf der Produktseite: Felder für Empfänger-E-Mail, Name, persönliche Nachricht und Versanddatum (Shopify-Standardfunktion für Geschenkkarten, im Theme aktivieren).
- Druckbare Gutscheinseite (`templates/gift_card.liquid`) im Padel-Village-Design gestalten: Logo, Motiv, Betrag, Code, QR-Code, Einlösehinweis.

### 6.3 Erlebnis-Gutscheine
Als normale Produkte angelegt (wie Perlenreichs „Permanent Jewelry – Gutscheine“), mit Tag `Gutschein`:
- „1 Stunde Doppel-Court“ – `[[PLATZHALTER: Preis]]`
- „1 Stunde Single-Court“ – `[[PLATZHALTER: Preis]]`
- „Schnupperkurs für 1 Person / für 2 Personen“ – `[[PLATZHALTER: Preis]]`
- `[[PLATZHALTER: weitere, z. B. 10er-Karte, Kids-Training]]`
- Versand des Codes per E-Mail: `[[PLATZHALTER: automatisiert per App/Flow oder manuell]]`.

### 6.4 Einlösung (zwingend klären)
Shopify-Gutscheincodes funktionieren nur im Shopify-Checkout. Court-Buchungen laufen aber über das externe Buchungssystem, und vor Ort gibt es kein Personal. Deshalb:
- Einlöseweg: `[[PLATZHALTER: z. B. Gutscheincode im Buchungssystem hinterlegen / Code per E-Mail einreichen und Guthaben im Buchungssystem bekommen / anderer Weg]]`.
- Diesen Ablauf in jeder Gutschein-Produktbeschreibung, auf /pages/faq und auf der Gutschein-Druckseite erklären.
- Gültigkeit: `[[PLATZHALTER: z. B. 3 Jahre gesetzlich]]`; Teileinlösung: `[[PLATZHALTER]]`.

### 6.5 Produktbeschreibung Gutschein (Struktur wie Perlenreich)
1. Einleitende Frage („Du suchst ein Geschenk für Sportfans?“)
2. Wofür der Gutschein gilt
3. Versand: Code kommt per E-Mail, kann ausgedruckt werden
4. Einlösung (aus 6.4)
5. Gültigkeit
6. Abschluss „Viel Spaß beim Verschenken!“

### 6.6 Bewerbung
Wie bei Perlenreich an drei Stellen: Hauptmenü, Startseitenblock „Das perfekte Geschenk“ mit Produktkarten und Link „Alle Gutscheine“, Gutschein-Kachel vor dem Footer. Zusätzlich saisonal in der Ankündigungsleiste (wie Padel Pulse).

---

## 7. Events als Produkte (Logik von Perlenreich)

Kollektion /collections/events mit Produkten (Kartenraster mit „ab“-Preis, Karussell „Erlebe unvergessliche Momente“ auf der Startseite):
- Geburtstag · Firmenevent / Teambuilding · Gruppenevent / JGA · Kindergeburtstag · `[[PLATZHALTER: weitere Formate]]`
- Variante „Wie viele Personen nehmen teil?“ mit Staffelpreisen: `[[PLATZHALTER: Grundpreis bis X Personen, Preis je weitere Person, max. Personen]]`
- Produktseite: Bildergalerie, Titel, Kurzinfo (Dauer, Courts, Personen), Preis, Variantenwahl, „In den Warenkorb“ und zweiter Button „Event anfragen“ (→ Anfrageformular).
- Akkordeons: „Das erwartet euch“ · „So läuft euer Event ab“ · „Euer Weg zur Buchung“ · „Stornierung & Verschiebung“ · „Absage einzelner Personen“ – Inhalte jeweils `[[PLATZHALTER]]`.
- Terminwahl: `[[PLATZHALTER: Buchungskalender-App oder Terminabstimmung per E-Mail]]`.
- Wenn Events nicht direkt online verkauft werden sollen: gleiche Produktseite, aber nur mit Button „Event anfragen“.

---

## 8. Seiteninhalte

Jede Seite als JSON-Template mit Sektionen, damit alle Texte im Theme-Editor ohne Code änderbar sind.

### 8.1 Startseite (`templates/index.json`)
1. Ankündigungsleiste, Header
2. **Hero** (wie Perlenreich, Inhalt Padel Village): Claim `[[PLATZHALTER: Claim]]`, Subline „Indoor-Padel in Soest – 2 Doppel- + 2 Single-Courts, 24/7“, Buttons „Court buchen“ + „Gutschein verschenken“
3. **Kurzfakten-Leiste:** 4 Courts · 24/7 · Parken kostenlos · Leihschläger vor Ort
4. **Bild-mit-Text „Spontan spielen“** (analog Perlenreichs „Ohne Reservierung“): online buchen, Code, los; Buttons „So funktioniert's“ + „Öffnungszeiten & Anfahrt“
5. **Single-Court-Feature** (analog Perlenreichs Permanent-Jewelry-Block): 1 gegen 1, kein 4. Spieler nötig; Button „Mehr zum Single-Court“
6. **Termine:** die nächsten 4 Termine (Padel-Pulse-Stil) → `[[PLATZHALTER: Datenquelle]]`, Link „Alle Termine“
7. **Academy-Block** (analog Perlenreichs Anfängerworkshops): Schnupperkurs, Kids-Training; Button „Kurs finden“
8. **Events-Karussell** „Erlebe unvergessliche Momente“ (Produkte aus /collections/events)
9. **Gutschein-Block „Das perfekte Geschenk“** mit 3–4 Gutschein-Produktkarten + „Alle Gutscheine“
10. **Vorteile (6 Kacheln):** Flexible Court-Wahl, Gruppendynamik, Zusammenhalt, Einfacher Einstieg, Aktiv & sozial, Flexibel planbar
11. **Ranking-Teaser:** Top 5 → `[[PLATZHALTER: Ranking-Daten]]`
12. **Bewertungen** → `[[PLATZHALTER: echte Google-Bewertungen]]` (keine erfundenen Bewertungen)
13. **Business-Teaser:** Firmenevents, Partner werden
14. **Newsletter**, **Community-Block**
15. **Kollektions-Kacheln** (wie Perlenreich am Seitenende): Gutscheine · Events · `[[PLATZHALTER: Merch/Bälle, falls Shop-Artikel geplant]]`
16. Footer

### 8.2 Standortseite /pages/padel-village-soest (Vorlage: Perlenreichs „Dein Perlenreich in Düsseldorf“)
Hero „Dein Padel Village in Soest“ → Einleitung (Halle, Courts, Ausstattung) → Events-Block → Bild-mit-Text zur Halle → Single- vs. Doppel-Court (2 Kacheln mit „ab“-Preis) → Karussell Events/Kurse → **Öffnungszeiten-Block** (Overweg 27, 59494 Soest; 24/7; Hinweis „Buchung vorab online“) → Anfahrt: Auto `[[PLATZHALTER]]`, Bahn/Bus `[[PLATZHALTER]]`, Fahrrad `[[PLATZHALTER]]`, kostenlos parken → Google Maps nach Einwilligung → Newsletter.

### 8.3 Weitere Seiten (Inhalte wie padel-pulse.de, Fakten von Padel Village)
- **So funktioniert's:** Hero mit 3 Stichpunkten → Court buchen → Ankommen → Rein mit dem Code `[[PLATZHALTER: Ablauf Tür]]` → Umziehen (Umkleiden, Duschen) → Kein Schläger dabei? `[[PLATZHALTER: Leihpreise, Automat?]]` → Auf den Court (Licht `[[PLATZHALTER]]`) → Danach `[[PLATZHALTER: Lounge/Getränke?]]` → FAQ (4 Fragen) → Abschluss-CTA.
- **Preise:** Erklärung „pro Court, nicht pro Person“ → Preislisten Mo–Fr / Sa–So je Doppel- und Single-Court `[[PLATZHALTER]]` → Rechenbeispiel pro Person → Leihpreise → Preisstand-Datum → FAQ (3) → CTA.
- **Single-Court:** bestehende Inhalte von padelvillage.de/single-court (Definition, Maße, Regeln, Zielgruppen, Vorteile).
- **Padel ausprobieren:** Ihr seid zu viert (Doppel) · Ihr seid zu zweit (Single) · Du kommst allein (Open Matches, Community) · Du willst es lernen (Schnupperkurs) · So läuft dein erstes Mal · FAQ · Links zu Blogartikeln „Was ist Padel?“ und „Padel Regeln einfach erklärt“.
- **Academy:** Hero „Village Academy · Soest“ → Die Idee `[[PLATZHALTER]]` → So läuft's (Buchung über Buchungssystem) → Coaches-Raster `[[PLATZHALTER: Coaches]]` → Welcher Kurs passt? → „Lieber direkt spielen?“.
- **Training anfragen:** Formular (8.4) mit Auswahl Schnupperkurs, Einstieg, Fortgeschrittene, Kids/Jugend, Single-Court-Training, Weiß ich noch nicht.
- **Termine:** Filter-Tabs (Alle, Events, Academy, Noch frei), Liste nach Monat, je Termin Datum, Titel, Typ, Uhrzeit, Belegungsbalken, Status, Button „Anmelden“. Daten per JavaScript aus `[[PLATZHALTER: API/Embed des Buchungssystems]]`; Leerzustand „Neue Termine folgen“.
- **Ranking:** Zeitraum-Tabs, Tabelle (Platz, Name Vorname + Initial, Aktivitäten, Punkte), Punktesystem und Badges `[[PLATZHALTER: eigenes System]]`, Datenschutz-Hinweis mit Opt-out. Ohne Datenquelle: Seite vorerst nicht verlinken.
- **Events & Turniere:** Intro → Turniere (GPS, DPV-Portal), Karte „Nächstes Turnier“ `[[PLATZHALTER]]` → Event-Anlässe mit Link auf /collections/events → Anfrageformular.
- **Business:** „Your Business @ Padel Village“ (Teambuilding, Für alle etwas, Networking) → Partner `[[PLATZHALTER]]` → Partner werden + Formular.
- **Firmenfitness / Wellpass / Epassi:** Aufbau wie Padel Pulse, Konditionen `[[PLATZHALTER: Kooperationen bestätigt?]]`.
- **Über uns:** Gründer Adriano Hüwel, Hannes Terholsen, Andre Michael Herbert, Geschichte `[[PLATZHALTER]]`, Philosophie, Gründerfoto `[[PLATZHALTER]]`.
- **Hallenordnung:** Gliederung wie Padel Pulse (Zutritt & Spielzeit, Schuhe/Glas/Schläger, eigene Gefahr, Jugendschutz, Ordnung, Videoüberwachung, Notfälle, Hausrecht), Inhalte `[[PLATZHALTER: von Padel Village freigeben]]`.
- **FAQ:** Akkordeon-Sektion mit Kategorien Buchung, Vor Ort, Preise, Gutscheine, Events.
- **Regionalseiten** (Soest, Kreis Soest, Lippstadt, Werl): bestehende Texte von padelvillage.de übernehmen.
- **Blog** /blogs/blog: alle 8 bestehenden Artikel mit Kategorie, Datum, Lesezeit und Teaser übernehmen.
- **Rechtliches:** Impressum (Fakten aus Abschnitt 3) als Seite; AGB, Datenschutz, Widerruf über Shopify-Richtlinien – Inhalte `[[PLATZHALTER: rechtlich geprüfte Texte, inkl. Gutschein- und Event-Bedingungen]]`.

### 8.4 Formulare
- Basis: Shopify-Kontaktformular (`{% form 'contact' %}`) mit Zusatzfeldern `contact[Feldname]`, Versand an info@padelvillage.de.
- Kontakt: Name*, E-Mail*, Telefon, Betreff* (Allgemeine Frage, Buchungsanfrage, Gutschein, Event, Sonstiges), Nachricht*, Datenschutz-Checkbox*.
- Event-Anfrage: Vorname*, Nachname*, E-Mail*, Telefon, Anlass*, Personenzahl*, Wunschtermin 1 und 2, Nachricht, „Wie hast du von uns erfahren?“, Datenschutz*.
- Business: Name*, E-Mail*, Telefon, Unternehmen*, Art der Zusammenarbeit* (Firmenevent, Sponsoring, Partnerschaft, Sonstiges), Nachricht*, Datenschutz*.
- Pflichtfelder clientseitig prüfen, Fehlermeldungen und Erfolgsmeldung auf Deutsch.

---

## 9. Technik

- **Theme:** Online Store 2.0, Basis `[[PLATZHALTER: aktuelles Shopify-Standardtheme oder Custom-Theme]]`; Standard-Ordnerstruktur (`layout/`, `templates/`, `sections/`, `snippets/`, `assets/`, `config/`, `locales/`).
- Jede Sektion mit `{% schema %}`, Einstellungen für Texte, Bilder, Links, Farben und Blöcke; Presets, damit Sektionen im Theme-Editor hinzufügbar sind.
- **Workflow:** Entwicklung lokal in VS Code mit Shopify CLI (`shopify theme dev`), Versionierung auf GitHub, Store über die Shopify-GitHub-Integration mit dem `main`-Branch verbunden. Vorschau zunächst im Entwicklungsstore (passwortgeschützt).
- **Apps** (nur wenn nötig, jeweils als Platzhalter): Wunschbetrag-Gutscheine, Event-Terminbuchung, Instagram-Feed, Bewertungen.
- **Zahlungen:** `[[PLATZHALTER: Shopify Payments, PayPal, Klarna …]]`.
- **SEO:** Title und Meta-Description pro Seite (Keywords „Padel Soest“, „Padelhalle Soest“, „Indoor Padel Soest“, „Padel Gutschein Soest“), strukturierte Daten LocalBusiness/SportsActivityLocation (Adresse, Öffnungszeiten 24/7) und Product für Gutscheine, OG-Bild, Weiterleitungen aus Abschnitt 5.
- **Barrierefreiheit:** Skip-Link, Alt-Texte, Fokuszustände, Tastaturbedienung von Dropdowns, Akkordeons und Drawer.
- **Performance:** Bilder über `image_url`/`image_tag` mit `srcset` und Lazy Loading; kein jQuery.

---

## 10. Ausgabe

1. Vollständiges Theme in Shopify-Ordnerstruktur
2. Liste aller Seiten, Kollektionen und Produkte, die im Shopify-Admin angelegt werden müssen (mit Handle, Template und Inhalt)
3. Liste der URL-Weiterleitungen
4. Liste der Farb- und Schrift-Einstellungen
5. **Platzhalterliste:** Tabelle aller `[[PLATZHALTER: …]]` mit Seite/Sektion und benötigter Information
6. Liste aller temporär eingesetzten Padel-Pulse-Fotos
