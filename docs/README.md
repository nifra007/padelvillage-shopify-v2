# Padel Village Soest – Shopify-Theme (v2)

Shopify-OS-2.0-Theme für padelvillage.de. Es ist komplett in Liquid und Vanilla-JS geschrieben, ohne jQuery und ohne Theme-Abhängigkeiten. Alle Texte lassen sich im Theme-Editor ändern.

**Inhalte:** ausschließlich von padelvillage.de übernommen. Kein Blog.

**Gestaltung nach Vorbildern:**

| Vorbild | Übernommenes Muster | Umsetzung im Theme |
|---|---|---|
| perlen-reich.de | Header mit Menü oben und zentriertem Logo; Mega-Menü öffnet beim Hovern | `sections/header.liquid` und `snippets/nav-item.liquid`. Das Menü öffnet mit kurzer Verzögerung, der Header wird dabei weiß, die Links bekommen eine Unterstreichungs-Animation und erscheinen gestaffelt. |
| perlen-reich.de | Hero mit animierter Leiste, die beim Hovern stoppt | `sections/hero.liquid` (Slideshow mit Fortschrittsbalken) und `snippets/marquee.liquid` (Laufband am unteren Rand) |
| perlen-reich.de | Scroll-Animationen | Inhalte gleiten beim Scrollen gestaffelt ein, Bilder zoomen leicht. Abschaltbar unter *Theme-Einstellungen → Animationen*. |
| padel-pulse.de | Gutschein ganz oben | `sections/gift-bar.liquid` über dem Header, dazu eine Gutschein-Kachel im Mega-Menü |
| padel-pulse.de | Übersichtliche Unterseiten | `sections/page-hero.liquid` (Brotkrumen, Kurzfakten, Button), `content-rows`, `link-tiles` |

Von beiden Vorbildern wurden weder Texte noch Fotos übernommen.

## Aufbau

```
assets/      base.css (Designsystem und Animationen), theme.js (Header, Mega-Menü, Mobilmenü,
             Slideshow, Laufband, Scroll-Animationen, Warenkorb, Produkt, Formulare, Einwilligung),
             logo.png, logo-white.png, og-image.png
config/      settings_schema.json (Fakten, Gutscheine, Farben, Typografie, Animationen, SEO, Platzhalter), settings_data.json
layout/      theme.liquid, password.liquid
locales/     de.default.json, en.json
sections/    37 Sektionen + header-group.json (Gutschein-Leiste, Header) / footer-group.json (Gutschein-Kachel, Footer)
snippets/    nav-item (Mega-Menü + Mobil-Ebenen), marquee, court-art (Linien-Grafik), button (/booking-Logik), icon, media …
templates/   Startseite, 16 Seitenvorlagen, Standardseite, Produkt (Standard, Geschenkkarte), Kollektion (Standard, Gutscheine),
             Suche, Warenkorb, 404, Passwort, Kundenkonto (7), gift_card.liquid (druckbarer Gutschein mit QR-Code)
content/     Seiten-, Produkt-, Menü- und Weiterleitungsdaten für die Einrichtung (wird nicht hochgeladen)
scripts/     admin-setup.mjs (ungetestet), placeholder-report.mjs
docs/        diese Dokumentation (wird nicht hochgeladen)
```

## Neue Sektionen

| Sektion | Name im Editor | Zweck |
|---|---|---|
| `gift-bar` | Gutschein-Leiste | Leiste über dem Header. Wegklickbar (der Browser merkt sich das), mit Ablaufdatum `JJJJ-MM-TT`; blendet sich auf Gutscheinseiten aus. |
| `header` | Header | Menü links, Logo mittig, Suche/Konto/Warenkorb/„Court buchen“ rechts. Auf der Startseite transparent über dem Hero. Smart-Sticky: verschwindet beim Runterscrollen und erscheint beim Hochscrollen. |
| `hero` | Hero (Slideshow) | Bis zu 4 Folien mit Autoplay, Ken-Burns-Zoom und Fortschrittsbalken. Das Laufband unten stoppt beim Hovern; ein Pause-Knopf stoppt alles. |
| `marquee` | Laufband | Eigenständiges Laufband, optional schräg gestellt |
| `page-hero` | Seitenkopf | Kopf jeder Unterseite: Brotkrumen, Kicker, Überschrift, Kurzfakten, Button |
| `content-rows` | Inhaltsblöcke | Textabschnitte als zweispaltige Reihen (Überschrift links, Text rechts) oder mit Bild |
| `link-tiles` | Querverweise | Kacheln zu verwandten Seiten |
| `cta-box` | Abschluss-Banner | Blauer Abschluss mit Fakten und zwei Buttons |

Weiterhin enthalten sind image-with-text, multicolumn, rich-text, faq, featured-collection, promo-banner, embed, location, contact-form, custom-liquid und alle Shop-Sektionen.

Entfernt wurden Blog, Artikel, Ankündigungsleiste, Termine, Ranking, Bewertungen, Team, Community, Newsletter, Preistabellen, Fakten-Leiste und Kollektions-Kacheln.

## Wichtige Konventionen

- **`/booking`:** Jeder Link auf `/booking` (Buttons, Menü) führt zur Buchungs-URL aus den Theme-Einstellungen. Solange keine eingetragen ist, führt er auf /pages/buchen. Dort steht der Hinweis „Online-Buchung noch in Arbeit“, wie auf padelvillage.de.
- **Platzhalter:** `[[PLATZHALTER: …]]` wird im Frontend gelb markiert, solange *Theme-Einstellungen → Platzhalter* aktiv ist.
- **Fotos:** Fehlt ein Bild, zeigt die Sektion eine animierte Court-Linien-Grafik in Blau. Die Motivbeschreibung erscheint nur, wenn die Platzhalter-Markierung aktiv ist.
- **Mega-Menü:** Hat ein Menüpunkt im Menü `main-menu` Unterpunkte, wird er zum Mega-Menü. Ohne Menü greift eine eingebaute Navigation (Padel spielen, Die Halle, Region, Gutscheine, Kontakt).
- **Barrierefreiheit:** Slideshow und Laufband sind pausierbar; inaktive Folien sind für Tastatur und Screenreader gesperrt. Mit „Bewegung reduzieren“ im Betriebssystem laufen keine Animationen.
- **Einwilligung:** Google Maps und der Instagram-Feed (Elfsight-Widget von padelvillage.de) laden erst nach Zustimmung.
- **Gutscheine:** Wertgutscheine sind Shopify-Geschenkkarten mit Code, E-Mail, Restguthaben und Empfängerfeldern.

## Prüfen

```bash
shopify theme check                     # 0 Fehler
shopify theme dev --store dein-shop     # lokale Vorschau
node scripts/placeholder-report.mjs     # offene Platzhalter
```
