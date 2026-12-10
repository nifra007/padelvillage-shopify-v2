# Padel Village – Einrichtung im Shopify-Admin

Diese Anleitung führt Schritt für Schritt vom leeren Shop zum fertigen Shop. Alle Daten dafür liegen im Ordner `content/`:

| Datei | Inhalt |
|---|---|
| `content/pages.json` | alle Seiten mit Handle, Titel, Vorlage und SEO-Texten |
| `content/blog/articles.json`, `content/blog/*.html` | die 8 Blogartikel von padelvillage.de (Text, Autor, Datum, SEO) |
| `content/products.csv` | Gutscheine und Events zum CSV-Import (Status: Entwurf) |
| `content/menus.json` | Hauptmenü und 4 Footer-Menüs |
| `content/redirects.csv` | 31 Weiterleitungen von den alten padelvillage.de-URLs (CSV-Import) |

Offene Angaben sind im ganzen Theme als `[[PLATZHALTER: …]]` markiert und erscheinen im Shop gelb hinterlegt. Die vollständige Liste steht in [PLATZHALTER.md](PLATZHALTER.md).

---

## Reihenfolge

1. Theme hochladen
2. Shop-Grundeinstellungen
3. Theme-Einstellungen ausfüllen
4. Seiten anlegen
5. Blog und Artikel anlegen
6. Produkte importieren, Vorlagen zuweisen, Metafelder anlegen
7. Kollektionen anlegen
8. Menüs anlegen
9. Weiterleitungen importieren
10. Livegang-Checkliste abarbeiten

Die Schritte 4, 5, 8, 9 und die Vorlagen-Zuweisung aus 6 kann das Skript `scripts/admin-setup.mjs` übernehmen (siehe [Automatische Einrichtung](#automatische-einrichtung-optional)). **Das Skript ist ungetestet.** Bitte zuerst in einem Entwicklungsshop ausprobieren.

---

## 1. Theme hochladen

Shopify CLI im Theme-Ordner:

```bash
shopify theme check            # muss ohne Fehler durchlaufen
shopify theme push --unpublished --store dein-shop.myshopify.com
```

Die Ordner `docs/`, `content/` und `scripts/` werden über `.shopifyignore` nicht hochgeladen.

Alternativ den Ordner ohne `docs/`, `content/` und `scripts/` als ZIP packen und unter *Onlineshop → Themes → Theme hinzufügen → ZIP-Datei hochladen* hochladen.

## 2. Shop-Grundeinstellungen

| Bereich (Einstellungen →) | Was | Wert |
|---|---|---|
| Allgemein | Shopname, Kontakt | Padel Village · info@padelvillage.de · +49 1577 2939680 |
| Allgemein → Shop-Adresse | Firmenadresse | Padel Village GmbH, Overweg 27, 59494 Soest |
| Benachrichtigungen | Absender-E-Mail | info@padelvillage.de. Alle Formulare (Kontakt, Event, Business, Training) landen hier. |
| Benachrichtigungen → Geschenkkarte | E-Mail-Vorlagen „Geschenkkarte erstellt“ / „an Empfänger“ | Text prüfen, Einlöseweg ergänzen: `[[PLATZHALTER: Einlöseweg]]` |
| Geschenkkarten | Ablaufdatum | `[[PLATZHALTER: Gültigkeit, z. B. 3 Jahre gesetzlich]]` |
| Kundendatenschutz | Cookie-Banner | aktivieren (Region: EU/EWR). Das Theme lädt Google Maps und Instagram erst nach Einwilligung. |
| Richtlinien | AGB, Datenschutzerklärung, Widerrufsbelehrung, Impressum | `[[PLATZHALTER: rechtlich geprüfte Texte]]`. Keine Texte von anderen Shops übernehmen. |
| Märkte → Sprachen | Deutsch (Standard), Englisch | Englisch erst veröffentlichen, wenn übersetzt (App *Translate & Adapt*). Die Theme-Texte liegen in `locales/en.json`. |
| Kundenkonten | Konten | optional; das Theme hat Vorlagen für die klassischen Kundenkonten |
| Zahlungen | Zahlungsarten | nach Wahl. Die Icons im Footer kommen automatisch aus den aktiven Zahlungsarten. |
| Versand | Gutscheine und Events | kein Versand nötig („Versand erforderlich“ ist im CSV aus) |

## 3. Theme-Einstellungen

*Onlineshop → Themes → Anpassen → Theme-Einstellungen (Zahnrad)*

| Gruppe | Einstellung | Wert |
|---|---|---|
| Padel Village – Fakten | **Buchungs-URL** | `[[PLATZHALTER: Buchungs-URL]]`. Leer lassen, solange das Buchungssystem fehlt. Bis dahin führen alle „Court buchen“-Buttons auf /pages/so-funktionierts. |
| | Name des Buchungssystems | `[[PLATZHALTER]]` |
| | Status / Eröffnung | z. B. „Eröffnet am …“. Steht im Standort-Block. Leer lassen = ausgeblendet. |
| | „ab“-Preis pro Stunde | Zahl, z. B. `30`. Erscheint im Abschluss-Banner („ab … €/h“). |
| | Breiten-/Längengrad | für die strukturierten Daten (LocalBusiness) |
| | WhatsApp-Link | optional. Ist er gesetzt, verlinkt der Community-Block auf WhatsApp statt Instagram. |
| Gutscheine | Einlöseweg, Gültigkeit, Teileinlösung, „einlösbar für“ | erscheinen auf der druckbaren Gutscheinseite |
| Logo & Favicon | Logo | ist im Theme hinterlegt (`assets/logo.png`). Eigenes Logo optional. |
| Farben / Typografie | | siehe [FARBEN-SCHRIFTEN.md](FARBEN-SCHRIFTEN.md) |
| SEO | Teilen-Bild | ist im Theme hinterlegt (`assets/og-image.png`). Eigenes Bild optional. |
| Platzhalter | Platzhalter im Frontend markieren | **vor dem Livegang ausschalten** |

**Sonderfall `/booking`:** Jeder Button oder Menüpunkt mit dem Link `/booking` führt automatisch zur Buchungs-URL aus den Theme-Einstellungen. Ist sie eine externe Adresse, öffnet sie sich in einem neuen Tab. So muss die URL nur an einer Stelle gepflegt werden.

## 4. Seiten

*Onlineshop → Seiten → Seite hinzufügen.* Pro Seite: Titel, Handle (unter „Suchmaschineneintrag bearbeiten“), Vorlage (rechts unten) sowie SEO-Titel und -Beschreibung. Der Seiteninhalt bleibt leer, denn alle Texte stehen in der Vorlage und sind im Theme-Editor änderbar.

| Handle | Titel | Vorlage | SEO-Titel | SEO-Beschreibung |
|---|---|---|---|---|
| `padel-soest` | Padel in Soest | page.padel-soest | Padel Soest – Courts online buchen \| Padel Village | Padel in Soest spielen: moderne Indoor-Halle mit 4 Courts, Schlägerverleih & kostenlosen Parkplätzen. Einfach online buchen und loslegen – bei jedem Wetter. |
| `padelhalle-soest` | Die Padelhalle in Soest | page.padelhalle-soest | Padelhalle Soest – Deine Indoor-Anlage \| Padel Village | Die moderne Padelhalle in Soest: 2 Doppel- & 2 Single-Courts, klimatisiert, LED-Licht, Umkleiden & Duschen. Ganzjährig Padel spielen – online reservieren. |
| `indoor-padel-soest` | Indoor Padel in Soest | page.indoor-padel-soest | Indoor Padel Soest – Spielen bei jedem Wetter | Indoor Padel in Soest: klimatisierte Halle, perfekter Belag & Flutlicht – Regen, Kälte oder Hitze egal. Padel Village bringt dich das ganze Jahr auf den Court. |
| `padel-spielen-soest` | Padel spielen in Soest | page.padel-spielen-soest | Padel spielen in Soest – so einfach geht's | Padel spielen in Soest ohne Vorkenntnisse: Court buchen, Schläger leihen, loslegen. Für Einsteiger & Fortgeschrittene im Kreis Soest. Jetzt Termin sichern. |
| `padel-kreis-soest` | Padel im Kreis Soest | page.padel-kreis-soest | Padel Kreis Soest – Indoor Padelhalle für die Region | Padel im Kreis Soest: die zentrale Indoor-Halle in Soest für Lippstadt, Werl, Möhnesee, Warstein & Co. 4 Courts, Verleih & Parkplätze. Jetzt online buchen. |
| `padel-lippstadt` | Padel in Lippstadt & Umgebung | page.padel-lippstadt | Padel Lippstadt – Indoor-Halle in der Nähe (Soest) | Padel für Lippstadt: die nächste moderne Indoor-Halle in Soest – nur ~20 Min. entfernt. 4 Courts, Verleih & Parkplätze. Ganzjährig spielen bei Padel Village. |
| `padel-werl` | Padel in Werl | page.padel-werl | Padel Werl – Indoor Padel in der Nähe (Soest) | Padel für Werl: die moderne Indoor-Halle in Soest liegt nur wenige Minuten entfernt. 4 Courts, Schlägerverleih & kostenlose Parkplätze. Jetzt online buchen. |
| `padel-bad-sassendorf` | Padel in Bad Sassendorf & Umgebung | page.padel-bad-sassendorf | Padel Bad Sassendorf – Indoor Padel nahe Soest | Padel für Bad Sassendorf: die Indoor-Halle in Soest ist nur wenige Minuten entfernt. 4 Courts, Verleih & Parkplätze. Ganzjährig spielen bei Padel Village Soest. |
| `padel-moehnesee` | Padel am Möhnesee | page.padel-moehnesee | Padel Möhnesee – Indoor-Halle in der Nähe (Soest) | Padel für Möhnesee: die nächste Indoor-Halle steht in Soest – schnell erreichbar, ganzjährig bespielbar. 4 Courts, Verleih & Lounge bei Padel Village Soest. |
| `padel-erwitte` | Padel in Erwitte | page.padel-erwitte | Padel Erwitte – Indoor Padel in der Nähe (Soest) | Padel für Erwitte: moderne Indoor-Halle in Soest, schnell erreichbar. 4 Courts, Schlägerverleih & kostenlose Parkplätze. Online buchen bei Padel Village Soest. |
| `padel-anroechte` | Padel in Anröchte | page.padel-anroechte | Padel Anröchte – Indoor Padel in der Nähe (Soest) | Padel für Anröchte: die nächste Indoor-Padelhalle findest du in Soest. 4 Courts, klimatisiert, mit Verleih & Parkplätzen. Ganzjährig spielen bei Padel Village. |
| `padel-warstein` | Padel in Warstein | page.padel-warstein | Padel Warstein – Indoor Padel in der Nähe (Soest) | Padel für Warstein: moderne Indoor-Halle in Soest, gut erreichbar aus dem gesamten Kreis Soest. 4 Courts, Schlägerverleih & Parkplätze. Jetzt Court sichern. |
| `single-court` | Single-Court | page.single-court | Single-Court Soest – Padel 1 gegen 1 \| Padel Village | Padel 1 gegen 1 in Soest: 2 Single-Courts für ein intensives Duell zu zweit, ganz ohne vier Personen. Schmaleres Feld, mehr Laufarbeit – jetzt Court buchen. |
| `so-funktionierts` | So funktioniert's | page.so-funktionierts | So funktioniert's – Padel spielen in Soest \| Padel Village | Online buchen, Zugangscode erhalten, spielen: So einfach kommst du bei Padel Village in Soest auf den Court – 24/7 und ohne Personal vor Ort. |
| `preise` | Preise | page.preise | Padel Preise Soest – Court-Preise & Angebote | Alle Padel-Preise in Soest auf einen Blick: transparente Court-Preise pro Stunde, Off-Peak-Tarife, Schlägerverleih & Angebote für Vielspieler. Jetzt informieren. |
| `padel-ausprobieren` | Padel ausprobieren | page.padel-ausprobieren | Padel ausprobieren in Soest – dein Einstieg \| Padel Village | Zum ersten Mal Padel spielen in Soest: zu viert, zu zweit, allein oder im Schnupperkurs. Ohne Vorkenntnisse, ohne eigene Ausrüstung. |
| `padel-village-soest` | Öffnungszeiten & Anfahrt | page.padel-village-soest | Padel Village Soest – Öffnungszeiten & Anfahrt | Padel Village, Overweg 27, 59494 Soest: 24/7 geöffnet, 2 Doppel- und 2 Single-Courts, kostenlose Parkplätze. Öffnungszeiten, Anfahrt und Karte. |
| `die-halle` | Die Halle | page.die-halle | Die Halle – Ausstattung \| Padel Village Soest | 4 vollverglaste Courts, klimatisiert, LED-Licht, Umkleiden & Duschen, Leihschläger und kostenlose Parkplätze: die Halle von Padel Village in Soest. |
| `hallenordnung` | Hallenordnung | page.hallenordnung | Hallenordnung \| Padel Village Soest | Die Hallenordnung von Padel Village in Soest: Zutritt, Spielzeit, Schuhe, Ordnung, Notfälle und Hausrecht. |
| `academy` | Academy | page.academy | Village Academy – Padel lernen in Soest \| Padel Village | Padel-Kurse in Soest: Schnupperkurs, Einstieg, Fortgeschrittene, Kids & Jugend und Single-Court-Training in der Village Academy. |
| `training` | Training anfragen | page.training | Training anfragen \| Padel Village Soest | Padel-Training in Soest anfragen: Schnupperkurs, Einstieg, Fortgeschrittene, Kids/Jugend oder Single-Court-Training. |
| `termine` | Termine | page.termine | Termine – Open Matches, Kurse & Events \| Padel Village Soest | Alle Termine im Padel Village Soest: Open Matches, Kurse, Events und Turniere mit freien Plätzen – direkt anmelden. |
| `events-turniere` | Events & Turniere | page.events-turniere | Events & Turniere \| Padel Village Soest | Padel-Events in Soest: Geburtstag, Firmenevent, Gruppenevent / JGA, Kindergeburtstag und Turniere. Jetzt unverbindlich anfragen. |
| `ranking` | Ranking | page.ranking | Ranking \| Padel Village Soest | Das Ranking im Padel Village Soest: Punkte, Badges und die aktivsten Spieler:innen. |
| `business` | Business | page.business | Business – Firmenevents & Partnerschaften \| Padel Village Soest | Padel fürs Business in Soest: Teambuilding, Firmenevents, Sponsoring, Partnerschaften und Firmenfitness bei Padel Village. |
| `firmenfitness` | Firmenfitness | page.firmenfitness | Firmenfitness – Wellpass & Epassi \| Padel Village Soest | Padel mit Firmenfitness in Soest: Wellpass, Epassi und Konditionen bei Padel Village. |
| `wellpass` | Wellpass | page.wellpass | Padel mit Wellpass in Soest \| Padel Village | Padel spielen mit Wellpass bei Padel Village in Soest: Ablauf, Check-in und Konditionen. |
| `epassi` | Epassi | page.epassi | Padel mit Epassi in Soest \| Padel Village | Padel spielen mit Epassi bei Padel Village in Soest: Ablauf, Check-in und Konditionen. |
| `kontakt` | Kontakt | page.kontakt | Kontakt & Anfahrt – Padel Village Soest | Kontakt & Anfahrt zu Padel Village Soest, Overweg 27, 59494 Soest. Öffnungszeiten, Telefon, E-Mail & Route – melde dich für dein nächstes Padel-Match. |
| `ueber-uns` | Über uns | page.ueber-uns | Über uns – die Gründer \| Padel Village Soest | Wer hinter Padel Village steckt: Adriano Hüwel, Hannes Terholsen und Andre Michael Herbert bringen Indoor-Padel nach Soest. |
| `faq` | FAQ | page.faq | FAQ – Häufige Fragen \| Padel Village Soest | Antworten zu Buchung, Halle, Preisen, Gutscheinen und Events bei Padel Village in Soest. |
| `impressum` | Impressum | page.impressum | Impressum – Padel Village Soest | Impressum der Padel Village GmbH in Soest: Anbieterkennzeichnung, Anschrift, Kontakt und Vertretungsberechtigte. |

Hinweise:

- **Ranking** (`/pages/ranking`) ist angelegt, aber bewusst in keinem Menü verlinkt. Erst verlinken, wenn eine Datenquelle steht.
- **Mitgliedschaft** gibt es aktuell nicht, deshalb wurde keine Seite angelegt.
- **Datenschutz, AGB, Widerruf** sind Shopify-Richtlinien (`/policies/…`), keine Seiten.
- Die Regionalseiten (`padel-…`) wurden mit ihren Texten von padelvillage.de übernommen. Einige Formulierungen stammen aus der Vor-Eröffnungsphase und müssen nach der Eröffnung angepasst werden (siehe PLATZHALTER.md).

## 5. Blog und Artikel

*Onlineshop → Blogbeiträge → Blogs verwalten:* Blog **„Padel Blog“** mit Handle `blog` anlegen. Danach die Artikel anlegen: Inhalt per HTML-Ansicht aus `content/blog/<handle>.html` einfügen, dazu Auszug, Tags und SEO-Texte aus `articles.json`.

| Handle | Titel | Autor | Datum |
|---|---|---|---|
| `padel-firmenevent-ideen` | Padel als Firmenevent: Ideen fürs Team | Adriano Hüwel | 2026-12-03 |
| `padelschlaeger-kaufen` | Padelschläger kaufen: Worauf du achten musst | Hannes Terholsen | 2026-11-19 |
| `padel-vs-tennis` | Padel vs. Tennis: Die 7 wichtigsten Unterschiede | Andre Michael Herbert | 2026-11-05 |
| `was-ist-padel` | Was ist Padel? Der Trendsport einfach erklärt | Andre Michael Herbert | 2026-10-22 |
| `padel-regeln-einfach-erklaert` | Padel Regeln einfach erklärt (Anfänger-Guide) | Hannes Terholsen | 2026-10-08 |
| `padel-1-gegen-1-single-court` | Padel 1 gegen 1: Regeln, Taktik und der Single-Court erklärt | Hannes Terholsen | 2026-09-24 |
| `padel-soest-eroeffnung` | Neue Padelhalle in Soest: Das erwartet dich | Padel Village Team | 2026-09-15 |
| `warum-padel-in-soest` | Warum Padel in Soest gerade durchstartet | Padel Village Team | 2026-09-15 |

Die Autor:innen-Box unter den Artikeln kommt aus der Artikel-Vorlage (*Theme-Editor → Blogbeiträge*). Dort sind Hannes Terholsen, Adriano Hüwel, Andre Michael Herbert und „Padel Village Team“ mit Kurzbio hinterlegt. Zugeordnet wird über den Autorennamen.

Der Autorenname muss genau so geschrieben sein wie in der Vorlage. Ein Artikel erscheint unter dem Namen des Shopify-Mitarbeiterkontos, das ihn anlegt. Das Skript setzt den Namen direkt.

## 6. Produkte

### 6.1 Import

*Produkte → Importieren → `content/products.csv`*

Alle Produkte kommen als **Entwurf** an und haben noch keine Bilder.

| Produkt | Handle | Art | Optionen | Vorlage |
|---|---|---|---|---|
| Padel Village Wertgutschein | `padel-gutschein` | **Shopify-Geschenkkarte** | Motiv (Classic Hellblau, Geburtstag, Weihnachten) × Betrag (10, 20, 25, 30, 50, 75, 100 €) | `product.gift-card` |
| Gutschein: 1 Stunde Doppel-Court | `gutschein-1-stunde-doppel-court` | Erlebnis-Gutschein | – | `product.gutschein` |
| Gutschein: 1 Stunde Single-Court | `gutschein-1-stunde-single-court` | Erlebnis-Gutschein | – | `product.gutschein` |
| Gutschein: Schnupperkurs | `gutschein-schnupperkurs` | Erlebnis-Gutschein | Für 1 Person / Für 2 Personen | `product.gutschein` |
| Geburtstag | `event-geburtstag` | Event | Wie viele Personen nehmen teil? | `product.event` |
| Firmenevent / Teambuilding | `event-firmenevent` | Event | dto. | `product.event` |
| Gruppenevent / JGA | `event-gruppenevent-jga` | Event | dto. | `product.event` |
| Kindergeburtstag | `event-kindergeburtstag` | Event | dto. | `product.event` |

### 6.2 Nach dem Import je Produkt

1. **Vorlage** zuweisen (rechte Spalte „Theme-Vorlage“, siehe Tabelle). Das kann auch das Skript übernehmen.
2. **Preise** eintragen. Erlebnis-Gutscheine und Events stehen auf 0 €, und der Shop zeigt dort den Platzhalter „Preis“. Die Event-Staffel („bis X Personen“ usw.) als Variantenwerte anlegen: `[[PLATZHALTER: Grundpreis bis X Personen, Preis je weitere Person, max. Personen]]`.
3. **Bilder** hochladen. Beim Wertgutschein je Motiv ein Bild hochladen und der passenden Variante zuordnen (Galerie und Gutscheinseite zeigen das Motivbild).
4. Texte prüfen (Platzhalter ersetzen), dann den Status auf **Aktiv** setzen und im Vertriebskanal *Onlineshop* veröffentlichen.

Einstellungen in der Produkt-Vorlage:

- **Empfängerfelder** beim Wertgutschein (Empfänger-E-Mail, Name, Nachricht, Versanddatum) sind in der Vorlage `product.gift-card` aktiv. Sie nutzen die Shopify-Standardfunktion für Geschenkkarten.
- **Wunschbetrag ab 10 €** ist mit Shopify-Bordmitteln nicht möglich: `[[PLATZHALTER: Gutschein-App für Wunschbetrag ja/nein]]`.
- **Nur anfragen statt kaufen:** Ein Event mit dem Tag `nur-anfrage` zeigt statt Preis und Warenkorb nur den Button „Event anfragen“.
- **„Event anfragen“** öffnet /pages/events-turniere#anfrage und wählt dort den Anlass vor. Grundlage ist der Produkttitel oder, falls gesetzt, das Metafeld `custom.inquiry_occasion`.

### 6.3 Metafelder für Events

*Einstellungen → Benutzerdefinierte Daten → Produkte → Definition hinzufügen.* Alle Felder sind optional. Ist ein Feld leer, zeigt die Seite den Text aus der Vorlage `product.event`; derzeit ist das ein Platzhalter.

| Name | Namespace und Schlüssel | Typ | Wo im Shop |
|---|---|---|---|
| Dauer | `custom.event_duration` | Einzeiliger Text | Kurzinfo unter dem Titel |
| Courts | `custom.event_courts` | Einzeiliger Text | Kurzinfo |
| Personen | `custom.event_persons` | Einzeiliger Text | Kurzinfo |
| Das erwartet euch | `custom.event_expect` | Rich Text | Akkordeon |
| So läuft euer Event ab | `custom.event_flow` | Rich Text | Akkordeon |
| Euer Weg zur Buchung | `custom.event_booking` | Rich Text | Akkordeon |
| Stornierung & Verschiebung | `custom.event_cancellation` | Rich Text | Akkordeon |
| Absage einzelner Personen | `custom.event_absence` | Rich Text | Akkordeon |
| Anlass für Anfrage | `custom.inquiry_occasion` | Einzeiliger Text | Vorauswahl im Anfrageformular |

### 6.4 Erlebnis-Gutscheine: Code-Versand

Erlebnis-Gutscheine sind normale Produkte. Shopify erzeugt für sie keinen Code. Versand: `[[PLATZHALTER: automatisiert per App/Flow oder manuell]]`.

## 7. Kollektionen

*Produkte → Kollektionen → Kollektion erstellen*

| Titel | Handle | Typ | Bedingung | Vorlage |
|---|---|---|---|---|
| Gutscheine | `gutscheine` | automatisiert | Produkt-Tag ist gleich `Gutschein` | `collection.gutscheine` |
| Events | `events` | automatisiert | Produkt-Tag ist gleich `Event` | `collection.events` |

SEO für die Gutschein-Kollektion, Vorschlag:

- Titel: „Padel Gutschein Soest – Gutscheine verschenken | Padel Village“
- Beschreibung: „Padel-Gutscheine für Soest: Wertgutscheine in drei Motiven und Erlebnis-Gutscheine für Court und Schnupperkurs. Digital per E-Mail, zum Ausdrucken.“

Die Kollektion `gutscheine` teilt sich automatisch in „Wertgutscheine“ (Shopify-Geschenkkarten) und „Erlebnis-Gutscheine“ (alle anderen).

Für die Filter in der Kollektion: *Apps → Search & Discovery → Filter* mit Preis und Verfügbarkeit aktivieren.

## 8. Menüs

*Onlineshop → Navigation.* Solange ein Menü fehlt, zeigt das Theme dieselbe Struktur als eingebaute Ersatznavigation. Der Shop funktioniert also schon vorher.

**Hauptmenü** (Handle `main-menu`, existiert in neuen Shops bereits):

| Menüpunkt | Unterpunkte |
|---|---|
| Padel spielen | Court buchen → `/booking` · So funktioniert's · Preise · Single-Court · Padel ausprobieren |
| Besuche uns | Öffnungszeiten & Anfahrt · Die Halle · Hallenordnung |
| Academy | Kurse & Coaches · Training anfragen · Kids & Jugend → `/pages/academy#kids` |
| Events | Termine · Turniere · Geburtstag · Firmenevent · Gruppenevent / JGA · Alle Events |
| Business | Partner werden · Firmenfitness · Wellpass · Epassi |
| Gutscheine | – |
| Kontakt | – |

Hat ein Menüpunkt Unterpunkte, wird er im Header zum Aufklappmenü; sein eigener Link wird dabei nicht angezeigt. Der Link „Court buchen“ muss genau `/booking` lauten, damit er zur Buchungs-URL führt.

**Footer-Menüs**, die im Theme-Editor im Footer je Spalte ausgewählt werden:

| Handle | Spalte | Links |
|---|---|---|
| `footer-padel-village` | Padel Village | Über uns · Standort & Anfahrt · Blog |
| `footer-hilfe` | Hilfe | FAQ · So funktioniert's · Preise · Gutscheine einlösen (`/pages/faq#gutscheine`) · Kontakt |
| `footer-region` | Padel rund um Soest | Padel in Soest · Padel im Kreis Soest · Padel in Lippstadt · Padel in Werl |
| `footer-rechtliches` | Rechtliches | Impressum · AGB · Datenschutz · Widerrufsbelehrung · Hallenordnung |

Der Link „Cookie-Einstellungen“ wird in der Spalte „Rechtliches“ automatisch ergänzt. Er öffnet das Shopify-Cookie-Banner erneut.

Die Seiten zu den übrigen Orten (Bad Sassendorf, Möhnesee, Erwitte, Anröchte, Warstein, Padelhalle Soest, Indoor Padel Soest, Padel spielen Soest) sind über die Regionalseiten untereinander verlinkt. Bei Bedarf kann man sie in `footer-region` ergänzen.

## 9. URL-Weiterleitungen

*Onlineshop → Navigation → URL-Weiterleitungen → Importieren → `content/redirects.csv`*

| Alte URL (padelvillage.de) | Neue URL |
|---|---|
| `/single-court` | `/pages/single-court` |
| `/preise` | `/pages/preise` |
| `/kontakt` | `/pages/kontakt` |
| `/booking` | `/pages/so-funktionierts` |
| `/padel-soest` | `/pages/padel-soest` |
| `/padelhalle-soest` | `/pages/padelhalle-soest` |
| `/indoor-padel-soest` | `/pages/indoor-padel-soest` |
| `/padel-spielen-soest` | `/pages/padel-spielen-soest` |
| `/padel-kreis-soest` | `/pages/padel-kreis-soest` |
| `/padel-lippstadt` | `/pages/padel-lippstadt` |
| `/padel-werl` | `/pages/padel-werl` |
| `/padel-bad-sassendorf` | `/pages/padel-bad-sassendorf` |
| `/padel-moehnesee` | `/pages/padel-moehnesee` |
| `/padel-erwitte` | `/pages/padel-erwitte` |
| `/padel-anroechte` | `/pages/padel-anroechte` |
| `/padel-warstein` | `/pages/padel-warstein` |
| `/blog` | `/blogs/blog` |
| `/blog/padel-firmenevent-ideen` | `/blogs/blog/padel-firmenevent-ideen` |
| `/blog/padelschlaeger-kaufen` | `/blogs/blog/padelschlaeger-kaufen` |
| `/blog/padel-vs-tennis` | `/blogs/blog/padel-vs-tennis` |
| `/blog/was-ist-padel` | `/blogs/blog/was-ist-padel` |
| `/blog/padel-regeln-einfach-erklaert` | `/blogs/blog/padel-regeln-einfach-erklaert` |
| `/blog/padel-1-gegen-1-single-court` | `/blogs/blog/padel-1-gegen-1-single-court` |
| `/blog/padel-soest-eroeffnung` | `/blogs/blog/padel-soest-eroeffnung` |
| `/blog/warum-padel-in-soest` | `/blogs/blog/warum-padel-in-soest` |
| `/autoren` | `/pages/ueber-uns` |
| `/autoren/hannes-terholsen` | `/pages/ueber-uns` |
| `/autoren/adriano-huewel` | `/pages/ueber-uns` |
| `/autoren/andre-michael-herbert` | `/pages/ueber-uns` |
| `/impressum` | `/pages/impressum` |
| `/datenschutz` | `/policies/privacy-policy` |

Sobald das Buchungssystem steht, das Ziel von `/booking` auf die Buchungs-URL ändern. Shopify erlaubt dabei auch externe Adressen.

Die Startseite `/` bleibt gleich. Die Weiterleitungen greifen erst, wenn die Domain padelvillage.de auf Shopify zeigt.

## 10. Livegang-Checkliste

- [ ] `node scripts/placeholder-report.mjs` meldet keine offenen Platzhalter mehr (bzw. nur bewusst offene). Danach in den Theme-Einstellungen „Platzhalter im Frontend markieren“ ausschalten.
- [ ] Inhalte, die im Theme-Editor geändert wurden, sind dabei nicht erfasst. Deshalb jede Seite einmal mit eingeschalteter Markierung durchklicken.
- [ ] Buchungs-URL eingetragen; `/booking`-Weiterleitung angepasst.
- [ ] Rechtstexte (Impressum: HRB und USt-IdNr., AGB, Datenschutz, Widerruf) rechtlich geprüft eingetragen.
- [ ] Cookie-Banner aktiv; Google Maps und Instagram laden erst nach Zustimmung.
- [ ] Testkauf Wertgutschein mit Empfänger-E-Mail und Versanddatum. Gutscheinseite öffnen, drucken und den QR-Code prüfen.
- [ ] Testanfrage über jedes Formular (Kontakt, Event, Business, Training) kommt bei info@padelvillage.de an.
- [ ] Alle Produkte aktiv, mit Bildern und Preisen.
- [ ] Vor-Eröffnungs-Formulierungen auf Regionalseiten und im Blog aktualisiert.
- [ ] Domain verbunden, Weiterleitungen stichprobenartig getestet (z. B. `/single-court`, `/blog/was-ist-padel`).
- [ ] Google Search Console: neue Sitemap (`/sitemap.xml`) einreichen.

---

## Automatische Einrichtung (optional)

> **Ungetestet.** Das Skript wurde gegen keinen echten Shop ausgeführt. Zuerst in einem Entwicklungsshop testen.

`scripts/admin-setup.mjs` legt über die Admin-GraphQL-API Seiten, Blog und Artikel, Menüs und Weiterleitungen an und weist den Produkten ihre Vorlagen zu. Bereits Vorhandenes überspringt es.

1. *Einstellungen → Apps → Apps entwickeln → App erstellen*. Admin-API-Berechtigungen: `write_online_store_pages`, `write_content`, `write_online_store_navigation`, `write_products`. App installieren und den Admin-API-Token kopieren.
2. Probelauf, der nichts ändert:
   ```bash
   SHOPIFY_STORE=dein-shop.myshopify.com SHOPIFY_ADMIN_TOKEN=shpat_xxx node scripts/admin-setup.mjs
   ```
3. Ausführen: `… node scripts/admin-setup.mjs --apply`. Optional mit `--only=pages,blog,menus,redirects,templates` und `--replace-menus` (überschreibt das vorhandene `main-menu`).
4. Den Schritt `templates` erst nach dem CSV-Import der Produkte ausführen.
5. Danach die App wieder löschen oder den Token entziehen.
