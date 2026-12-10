# Padel Village Soest – Shopify-Theme

Shopify-OS-2.0-Theme für padelvillage.de. Es ist komplett in Liquid und Vanilla-JS geschrieben, ohne jQuery und ohne Theme-Abhängigkeiten. Alle Texte sind im Theme-Editor änderbar.

## Ergebnisse

| # | Ergebnis | Wo |
|---|---|---|
| 1 | Vollständiges Theme | Theme-Ordner (`assets/`, `config/`, `layout/`, `locales/`, `sections/`, `snippets/`, `templates/`) |
| 2 | Seiten, Kollektionen, Produkte mit Handle, Vorlage und Inhalt | [ADMIN-SETUP.md](ADMIN-SETUP.md) Abschnitte 4–7, Daten in `content/` |
| 3 | URL-Weiterleitungen | [ADMIN-SETUP.md](ADMIN-SETUP.md) Abschnitt 9, Import-Datei `content/redirects.csv` |
| 4 | Farb- und Schrift-Einstellungen | [FARBEN-SCHRIFTEN.md](FARBEN-SCHRIFTEN.md) |
| 5 | Platzhalterliste | [PLATZHALTER.md](PLATZHALTER.md), neu erzeugen mit `node scripts/placeholder-report.mjs` |
| 6 | Temporär eingesetzte Padel-Pulse-Fotos | [FOTOS-PADEL-PULSE.md](FOTOS-PADEL-PULSE.md): keine |

## Aufbau

```
assets/      base.css (Designsystem), theme.js (Navigation, Warenkorb-Drawer, Produkt, Formulare, Einwilligung),
             logo.png, logo-white.png, og-image.png (QR-Code der Gutscheinseite: Shopify-eigenes vendor/qrcode.js)
config/      settings_schema.json (Fakten, Gutscheine, Farben, Typografie, SEO, Platzhalter), settings_data.json
layout/      theme.liquid, password.liquid
locales/     de.default.json, en.json
sections/    43 Sektionen + header-group.json / footer-group.json
snippets/    Button (/booking-Logik), Icons, Bild/Platzhalter, Preis, Produktkarte, Formularfelder, Consent-Embed …
templates/   56 Vorlagen: Startseite, Standardseite + 32 Seitenvorlagen, Produkt (Standard, Geschenkkarte, Erlebnis-Gutschein, Event),
             Kollektion (Standard, Gutscheine, Events), Blog, Artikel, Suche, Warenkorb, 404, Passwort,
             Kundenkonto (7), gift_card.liquid (druckbarer Gutschein mit QR-Code)
content/     Seiten-, Blog-, Produkt-, Menü- und Weiterleitungsdaten für die Einrichtung (wird nicht hochgeladen)
scripts/     placeholder-report.mjs, admin-setup.mjs (ungetestet)
docs/        diese Dokumentation (wird nicht hochgeladen)
```

## Wichtige Konventionen

- **`/booking`:** Jeder Link `/booking` (Buttons, Menü) führt zur Buchungs-URL aus den Theme-Einstellungen. Solange sie leer ist, führt er auf /pages/so-funktionierts, und der Button wird als Platzhalter markiert.
- **Platzhalter:** `[[PLATZHALTER: …]]` wird im Frontend gelb markiert, solange *Theme-Einstellungen → Platzhalter* aktiv ist.
- **Fotos:** Fehlt ein Bild, zeigt die Sektion eine gestreifte Fläche mit Motivbeschreibung.
- **Einwilligung:** Google Maps und Instagram-Embeds laden erst nach Zustimmung. Grundlage ist das Shopify-Cookie-Banner (Customer Privacy API) oder ein Klick auf „Inhalt laden“.
- **Formulare:** Kontakt, Event, Business und Training laufen über das Shopify-Kontaktformular und gehen an die Absender-E-Mail des Shops. `?anlass=`, `?kurs=` und `?betreff=` in der URL wählen die passende Option vor.
- **Gutscheine:** Wertgutscheine sind Shopify-Geschenkkarten (Code, E-Mail, Restguthaben, Empfängerfelder). Erlebnis-Gutscheine sind normale Produkte mit dem Tag `Gutschein`.
- **Events:** Produkte mit dem Tag `Event` und Personen-Varianten. Der Tag `nur-anfrage` blendet den Warenkorb aus.
- **Ranking und Termine:** Die Sektionen sind fertig und können JSON aus einer Datenquelle-URL lesen. Ohne Datenquelle zeigen sie einen Hinweis. Ranking ist nicht im Menü verlinkt.
- **Bewertungen:** Keine erfundenen Bewertungen. Die Sektion zeigt einen Platzhalter, bis echte Google-Bewertungen eingetragen sind.

## Prüfen

```bash
shopify theme check                     # 0 Fehler
shopify theme dev --store dein-shop     # lokale Vorschau
node scripts/placeholder-report.mjs     # offene Platzhalter
```
