# Padel Village – Einrichtung im Shopify-Admin

Diese Anleitung führt Schritt für Schritt vom leeren Shop zum fertigen Shop. Alle Daten dafür liegen im Ordner `content/`:

| Datei | Inhalt |
|---|---|
| `content/pages.json` | 17 Seiten mit Handle, Titel, Vorlage und SEO-Texten |
| `content/products.csv` | der Gutschein (Shopify-Geschenkkarte) zum CSV-Import, Status: Entwurf |
| `content/menus.json` | Hauptmenü und 4 Footer-Menüs |
| `content/redirects.csv` | 31 Weiterleitungen von den alten padelvillage.de-URLs (CSV-Import) |

Offene Angaben sind im ganzen Theme als `[[PLATZHALTER: …]]` markiert und erscheinen im Shop gelb hinterlegt. Die vollständige Liste steht in [PLATZHALTER.md](PLATZHALTER.md).

---

## Reihenfolge

1. Theme hochladen
2. Shop-Grundeinstellungen
3. Theme-Einstellungen ausfüllen
4. Seiten anlegen
5. Gutschein importieren und Vorlage zuweisen
6. Kollektion „Gutscheine“ anlegen
7. Menüs anlegen
8. Weiterleitungen importieren
9. Livegang-Checkliste abarbeiten

Die Schritte 4 bis 8 (außer dem CSV-Import) kann das Skript `scripts/admin-setup.mjs` übernehmen (siehe [Automatische Einrichtung](#automatische-einrichtung-optional)). **Das Skript ist ungetestet.** Bitte zuerst in einem Entwicklungsshop ausprobieren.

**Blog:** Das Theme hat keinen Blog. Neue Shops bringen einen Blog „News“ mit; ihn unter *Onlineshop → Blogbeiträge → Blogs verwalten* löschen oder leer lassen und nirgends verlinken. Die alten Blog-URLs von padelvillage.de leiten auf passende Seiten weiter (Abschnitt 8).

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
| Benachrichtigungen | Absender-E-Mail | info@padelvillage.de. Das Kontaktformular landet hier. |
| Benachrichtigungen → Geschenkkarte | E-Mail-Vorlagen „Geschenkkarte erstellt“ / „an Empfänger“ | Text prüfen, Einlöseweg ergänzen: `[[PLATZHALTER: Einlöseweg]]` |
| Geschenkkarten | Ablaufdatum | `[[PLATZHALTER: Gültigkeit]]` |
| Kundendatenschutz | Cookie-Banner | aktivieren (Region: EU/EWR). Das Theme lädt Google Maps und Instagram erst nach Einwilligung. |
| Richtlinien | AGB, Datenschutzerklärung, Widerrufsbelehrung | rechtlich geprüfte Texte eintragen. Keine Texte von anderen Shops übernehmen. |
| Märkte → Sprachen | Deutsch (Standard), Englisch | Englisch erst veröffentlichen, wenn übersetzt (App *Translate & Adapt*). Die Theme-Texte liegen in `locales/en.json`. |
| Zahlungen | Zahlungsarten | nach Wahl. Die Icons im Footer kommen automatisch aus den aktiven Zahlungsarten. |
| Versand | Gutschein | kein Versand nötig („Versand erforderlich“ ist im CSV aus) |

## 3. Theme-Einstellungen

*Onlineshop → Themes → Anpassen → Theme-Einstellungen (Zahnrad)*

| Gruppe | Einstellung | Wert |
|---|---|---|
| Padel Village – Fakten | **Buchungs-URL** | `[[PLATZHALTER: Buchungs-URL]]`. Leer lassen, solange das Buchungssystem fehlt. Bis dahin führen alle „Court buchen“-Buttons auf /pages/buchen („Online-Buchung noch in Arbeit“). |
| | Name des Buchungssystems | optional |
| | Status | z. B. „Eröffnet“. Erscheint als Hinweis im Standort-Block. Leer = ausgeblendet. |
| | Adresse, Telefon, E-Mail, Öffnungszeiten | sind mit den Angaben von padelvillage.de vorbelegt |
| | Breiten-/Längengrad | für die strukturierten Daten (LocalBusiness) |
| Gutscheine | Einlöseweg, Gültigkeit, Teileinlösung, „einlösbar für“ | erscheinen auf der druckbaren Gutscheinseite |
| Logo & Favicon | Logo / Logo hell | sind im Theme hinterlegt (`assets/logo.png`, `assets/logo-white.png`). Das helle Logo erscheint im transparenten Header auf der Startseite. |
| Farben / Typografie / Animationen | | siehe [FARBEN-SCHRIFTEN.md](FARBEN-SCHRIFTEN.md) |
| Suche & SEO | Teilen-Bild | ist im Theme hinterlegt (`assets/og-image.png`). Eigenes Bild optional. |
| Platzhalter | Platzhalter im Frontend markieren | **vor dem Livegang ausschalten** |

**Sonderfall `/booking`:** Jeder Button oder Menüpunkt mit dem Link `/booking` führt automatisch zur Buchungs-URL aus den Theme-Einstellungen. Ist sie eine externe Adresse, öffnet sie sich in einem neuen Tab. So muss die URL nur an einer Stelle gepflegt werden.

**Header-Gruppe im Theme-Editor:**

- **Gutschein-Leiste:** Text, Button und Link änderbar. Unter „Ausblenden nach“ ein Datum (`JJJJ-MM-TT`) eintragen, wenn die Leiste z. B. nach Weihnachten verschwinden soll.
- **Header:** „Transparent über dem Hero (Startseite)“ setzt voraus, dass die Slideshow die erste Sektion der Startseite ist. Die Gutschein-Kachel im Mega-Menü lässt sich mit eigenem Bild belegen.

## 4. Seiten

*Onlineshop → Seiten → Seite hinzufügen.* Pro Seite: Titel, Handle (unter „Suchmaschineneintrag bearbeiten“), Vorlage (rechts unten) sowie SEO-Titel und -Beschreibung. Der Seiteninhalt bleibt leer, denn alle Texte stehen in der Vorlage und sind im Theme-Editor änderbar.

| Handle | Titel | Vorlage | SEO-Titel | SEO-Beschreibung |
|---|---|---|---|---|
| `padel-soest` | Padel in Soest | page.padel-soest | Padel Soest – Courts online buchen \| Padel Village | Padel in Soest spielen: moderne Indoor-Halle mit 4 Courts, Schlägerverleih & kostenlosen Parkplätzen. Einfach online buchen und loslegen – bei jedem Wetter. |
| `padelhalle-soest` | Padelhalle Soest | page.padelhalle-soest | Padelhalle Soest – Deine Indoor-Anlage \| Padel Village | Die moderne Padelhalle in Soest: 2 Doppel- & 2 Single-Courts, klimatisiert, LED-Licht, Umkleiden & Duschen. Ganzjährig Padel spielen – online reservieren. |
| `indoor-padel-soest` | Indoor Padel Soest | page.indoor-padel-soest | Indoor Padel Soest – Spielen bei jedem Wetter | Indoor Padel in Soest: klimatisierte Halle, perfekter Belag & Flutlicht – Regen, Kälte oder Hitze egal. Padel Village bringt dich das ganze Jahr auf den Court. |
| `padel-spielen-soest` | Padel spielen in Soest | page.padel-spielen-soest | Padel spielen in Soest – so einfach geht's | Padel spielen in Soest ohne Vorkenntnisse: Court buchen, Schläger leihen, loslegen. Für Einsteiger & Fortgeschrittene im Kreis Soest. Jetzt Termin sichern. |
| `single-court` | Single-Court | page.single-court | Single-Court Soest – Padel 1 gegen 1 \| Padel Village | Padel 1 gegen 1 in Soest: 2 Single-Courts für ein intensives Duell zu zweit, ganz ohne vier Personen. Schmaleres Feld, mehr Laufarbeit – jetzt Court buchen. |
| `preise` | Preise | page.preise | Padel Preise Soest – Court-Preise & Angebote | Alle Padel-Preise in Soest auf einen Blick: transparente Court-Preise pro Stunde, Off-Peak-Tarife, Schlägerverleih & Angebote für Vielspieler. Jetzt informieren. |
| `padel-kreis-soest` | Padel im Kreis Soest | page.padel-kreis-soest | Padel Kreis Soest – Indoor Padelhalle für die Region | Padel im Kreis Soest: die zentrale Indoor-Halle in Soest für Lippstadt, Werl, Möhnesee, Warstein & Co. 4 Courts, Verleih & Parkplätze. Jetzt online buchen. |
| `padel-lippstadt` | Padel in Lippstadt & Umgebung | page.padel-lippstadt | Padel Lippstadt – Indoor-Halle in der Nähe (Soest) | Padel für Lippstadt: die nächste moderne Indoor-Halle in Soest – nur ~20 Min. entfernt. 4 Courts, Verleih & Parkplätze. Ganzjährig spielen bei Padel Village. |
| `padel-werl` | Padel in Werl | page.padel-werl | Padel Werl – Indoor Padel in der Nähe (Soest) | Padel für Werl: die moderne Indoor-Halle in Soest liegt nur wenige Minuten entfernt. 4 Courts, Schlägerverleih & kostenlose Parkplätze. Jetzt online buchen. |
| `padel-bad-sassendorf` | Padel in Bad Sassendorf & Umgebung | page.padel-bad-sassendorf | Padel Bad Sassendorf – Indoor Padel nahe Soest | Padel für Bad Sassendorf: die Indoor-Halle in Soest ist nur wenige Minuten entfernt. 4 Courts, Verleih & Parkplätze. Ganzjährig spielen bei Padel Village Soest. |
| `padel-moehnesee` | Padel am Möhnesee | page.padel-moehnesee | Padel Möhnesee – Indoor-Halle in der Nähe (Soest) | Padel für Möhnesee: die nächste Indoor-Halle steht in Soest – schnell erreichbar, ganzjährig bespielbar. 4 Courts, Verleih & Lounge bei Padel Village Soest. |
| `padel-erwitte` | Padel in Erwitte | page.padel-erwitte | Padel Erwitte – Indoor Padel in der Nähe (Soest) | Padel für Erwitte: moderne Indoor-Halle in Soest, schnell erreichbar. 4 Courts, Schlägerverleih & kostenlose Parkplätze. Online buchen bei Padel Village Soest. |
| `padel-anroechte` | Padel in Anröchte | page.padel-anroechte | Padel Anröchte – Indoor Padel in der Nähe (Soest) | Padel für Anröchte: die nächste Indoor-Padelhalle findest du in Soest. 4 Courts, klimatisiert, mit Verleih & Parkplätzen. Ganzjährig spielen bei Padel Village. |
| `padel-warstein` | Padel in Warstein | page.padel-warstein | Padel Warstein – Indoor Padel in der Nähe (Soest) | Padel für Warstein: moderne Indoor-Halle in Soest, gut erreichbar aus dem gesamten Kreis Soest. 4 Courts, Schlägerverleih & Parkplätze. Jetzt Court sichern. |
| `kontakt` | Kontakt | page.kontakt | Kontakt & Anfahrt – Padel Village Soest | Kontakt & Anfahrt zu Padel Village Soest, Overweg 27, 59494 Soest. Öffnungszeiten, Telefon, E-Mail & Route – melde dich für dein nächstes Padel-Match. |
| `buchen` | Buchen | page.buchen | Online-Buchung in Kürze verfügbar \| Padel Village Soest | Das Online-Buchungssystem für Padel Village in Soest ist in Kürze verfügbar. Sichere dir bald deine Spielzeiten online – Standort & Kontakt findest du hier schon jetzt. |
| `impressum` | Impressum | page.impressum | Impressum – Padel Village Soest | Impressum der Padel Village GmbH in Soest: Anbieterkennzeichnung, Anschrift, Kontakt und Vertretungsberechtigte. |

Hinweise:

- Alle Texte stammen von padelvillage.de. Einige Formulierungen stammen aus der Vor-Eröffnungsphase („entsteht“, „ab Ende 2026“) und müssen nach der Eröffnung angepasst werden.
- **Buchen** (`/pages/buchen`) ist die Hinweisseite, solange keine Buchungs-URL eingetragen ist.
- **Datenschutz, AGB, Widerruf** sind Shopify-Richtlinien (`/policies/…`), keine Seiten.
- Jede Unterseite beginnt mit der Sektion „Seitenkopf“ (Brotkrumen, Kurzfakten, Button). Die Ortsseiten (Lippstadt, Werl …) zeigen in den Brotkrumen „Kreis Soest“ als übergeordnete Seite.

## 5. Gutschein

*Produkte → Importieren → `content/products.csv`*

| Produkt | Handle | Art | Optionen | Vorlage |
|---|---|---|---|---|
| Padel Village Gutschein | `padel-gutschein` | **Shopify-Geschenkkarte** | Motiv (Classic Hellblau, Geburtstag, Weihnachten) × Betrag (10, 20, 25, 30, 50, 75, 100 €) | `product.gift-card` |

Nach dem Import:

1. **Vorlage** `product.gift-card` zuweisen (rechte Spalte „Theme-Vorlage“). Das kann auch das Skript übernehmen.
2. **Bilder** hochladen: je Motiv ein Bild, der passenden Variante zuordnen (Galerie und druckbare Gutscheinseite zeigen das Motivbild).
3. Beschreibung prüfen (Platzhalter für Einlösung und Gültigkeit ersetzen), Status auf **Aktiv** setzen und im Vertriebskanal *Onlineshop* veröffentlichen.

Die **Empfängerfelder** (Empfänger-E-Mail, Name, Nachricht, Versanddatum) sind in der Vorlage `product.gift-card` aktiv und nutzen die Shopify-Standardfunktion für Geschenkkarten.

## 6. Kollektion „Gutscheine“

*Produkte → Kollektionen → Kollektion erstellen*

| Titel | Handle | Typ | Bedingung | Vorlage |
|---|---|---|---|---|
| Gutscheine | `gutscheine` | manuell oder automatisiert | Produkt-Tag ist gleich `Gutschein` | `collection.gutscheine` |

Auf diese Kollektion verweisen Gutschein-Leiste, Mega-Menü, Footer und die Buttons „Gutschein verschenken“.

## 7. Menüs

*Onlineshop → Navigation.* Solange ein Menü fehlt, zeigt das Theme dieselbe Struktur als eingebaute Ersatznavigation. Der Shop funktioniert also schon vorher.

**Hauptmenü** (Handle `main-menu`, existiert in neuen Shops bereits):

| Menüpunkt | Unterpunkte (erscheinen im Mega-Menü) |
|---|---|
| Padel spielen | Padel spielen in Soest · Padel in Soest · Single-Court · Preise · Court buchen → `/booking` |
| Die Halle | Unsere Padelhalle · Indoor Padel · Kontakt & Anfahrt |
| Region | Kreis Soest · Lippstadt · Werl · Bad Sassendorf · Möhnesee · Erwitte · Anröchte · Warstein |
| Gutscheine | – (bekommt automatisch ein Geschenk-Icon) |
| Kontakt | – |

Hat ein Menüpunkt Unterpunkte, öffnet er im Header ein Mega-Menü. Dessen Überschrift verlinkt auf die Seite des Menüpunkts. Der Link „Court buchen“ muss genau `/booking` lauten.

**Footer-Menüs**, die im Theme-Editor im Footer je Spalte ausgewählt werden:

| Handle | Spalte | Links |
|---|---|---|
| `footer-padel-spielen` | Padel spielen | Padel in Soest · Padel spielen in Soest · Single-Court · Preise · Court buchen |
| `footer-halle` | Die Halle | Unsere Padelhalle · Indoor Padel · Gutscheine · Kontakt & Anfahrt |
| `footer-region` | Region | Padel im Kreis Soest · Lippstadt · Werl · Bad Sassendorf · Möhnesee · Erwitte · Anröchte · Warstein |
| `footer-rechtliches` | Rechtliches | Impressum · Datenschutz · AGB · Widerrufsbelehrung |

Der Link „Cookie-Einstellungen“ wird in der Spalte „Rechtliches“ automatisch ergänzt. Er öffnet das Shopify-Cookie-Banner erneut.

## 8. URL-Weiterleitungen

*Onlineshop → Navigation → URL-Weiterleitungen → Importieren → `content/redirects.csv`*

| Alte URL (padelvillage.de) | Neue URL |
|---|---|
| `/padel-soest` | `/pages/padel-soest` |
| `/padelhalle-soest` | `/pages/padelhalle-soest` |
| `/indoor-padel-soest` | `/pages/indoor-padel-soest` |
| `/padel-spielen-soest` | `/pages/padel-spielen-soest` |
| `/single-court` | `/pages/single-court` |
| `/preise` | `/pages/preise` |
| `/padel-kreis-soest` | `/pages/padel-kreis-soest` |
| `/padel-lippstadt` | `/pages/padel-lippstadt` |
| `/padel-werl` | `/pages/padel-werl` |
| `/padel-bad-sassendorf` | `/pages/padel-bad-sassendorf` |
| `/padel-moehnesee` | `/pages/padel-moehnesee` |
| `/padel-erwitte` | `/pages/padel-erwitte` |
| `/padel-anroechte` | `/pages/padel-anroechte` |
| `/padel-warstein` | `/pages/padel-warstein` |
| `/kontakt` | `/pages/kontakt` |
| `/impressum` | `/pages/impressum` |
| `/booking` | `/pages/buchen` |
| `/datenschutz` | `/policies/privacy-policy` |
| `/blog` | `/` |
| `/blog/padel-1-gegen-1-single-court` | `/pages/single-court` |
| `/blog/padel-firmenevent-ideen` | `/pages/padelhalle-soest` |
| `/blog/padel-regeln-einfach-erklaert` | `/pages/padel-spielen-soest` |
| `/blog/padel-soest-eroeffnung` | `/pages/padel-soest` |
| `/blog/padel-vs-tennis` | `/pages/padel-spielen-soest` |
| `/blog/padelschlaeger-kaufen` | `/pages/padel-spielen-soest` |
| `/blog/warum-padel-in-soest` | `/pages/padel-soest` |
| `/blog/was-ist-padel` | `/pages/padel-spielen-soest` |
| `/autoren` | `/` |
| `/autoren/hannes-terholsen` | `/` |
| `/autoren/adriano-huewel` | `/` |
| `/autoren/andre-michael-herbert` | `/` |

Die Blogartikel von padelvillage.de werden nicht übernommen; ihre URLs führen auf die thematisch passende Seite. Sobald das Buchungssystem steht, das Ziel von `/booking` auf die Buchungs-URL ändern (Shopify erlaubt auch externe Adressen).

Die Weiterleitungen greifen erst, wenn die Domain padelvillage.de auf Shopify zeigt.

## 9. Livegang-Checkliste

- [ ] `node scripts/placeholder-report.mjs` meldet keine offenen Platzhalter mehr (bzw. nur bewusst offene). Danach in den Theme-Einstellungen „Platzhalter im Frontend markieren“ ausschalten.
- [ ] Inhalte, die im Theme-Editor geändert wurden, erfasst das Skript nicht. Deshalb jede Seite einmal mit eingeschalteter Markierung durchklicken.
- [ ] Fotos in Slideshow, Bild-mit-Text-Sektionen und Gutschein-Kachel eingesetzt.
- [ ] Buchungs-URL eingetragen; `/booking`-Weiterleitung angepasst.
- [ ] Rechtstexte (Impressum mit HRB-Nummer, AGB, Datenschutz, Widerruf) rechtlich geprüft eingetragen.
- [ ] Cookie-Banner aktiv; Google Maps und Instagram laden erst nach Zustimmung.
- [ ] Testkauf Gutschein mit Empfänger-E-Mail und Versanddatum. Gutscheinseite öffnen, drucken und den QR-Code prüfen.
- [ ] Testanfrage über das Kontaktformular kommt bei info@padelvillage.de an.
- [ ] Vor-Eröffnungs-Formulierungen aktualisiert.
- [ ] Domain verbunden, Weiterleitungen stichprobenartig getestet (z. B. `/single-court`, `/blog/was-ist-padel`).
- [ ] Google Search Console: neue Sitemap (`/sitemap.xml`) einreichen.

---

## Automatische Einrichtung (optional)

> **Ungetestet.** Das Skript wurde gegen keinen echten Shop ausgeführt. Zuerst in einem Entwicklungsshop testen.

`scripts/admin-setup.mjs` legt über die Admin-GraphQL-API Seiten, Menüs, Weiterleitungen und die Kollektion „Gutscheine“ an, weist dem Gutschein seine Vorlage zu und nimmt ihn in die Kollektion auf. Bereits Vorhandenes überspringt es.

1. *Einstellungen → Apps → Apps entwickeln → App erstellen*. Admin-API-Berechtigungen: `write_online_store_pages`, `write_online_store_navigation`, `write_products`. App installieren und den Admin-API-Token kopieren.
2. Probelauf, der nichts ändert:
   ```bash
   SHOPIFY_STORE=dein-shop.myshopify.com SHOPIFY_ADMIN_TOKEN=shpat_xxx node scripts/admin-setup.mjs
   ```
3. Ausführen: `… node scripts/admin-setup.mjs --apply`. Optional mit `--only=pages,menus,redirects,collection,templates` und `--replace-menus` (überschreibt das vorhandene `main-menu`).
4. Den Schritt `templates` erst nach dem CSV-Import des Gutscheins ausführen.
5. Danach die App wieder löschen oder den Token entziehen.
