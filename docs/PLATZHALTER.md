# Platzhalter-Übersicht

Automatisch erzeugt mit `node scripts/placeholder-report.mjs` am 2026-12-10.

Alle offenen Angaben stehen im Theme als `[[PLATZHALTER: …]]`. Im Shop werden sie gelb markiert, solange unter *Theme-Einstellungen → Platzhalter* „Platzhalter im Frontend markieren“ aktiv ist. Vor dem Livegang die Markierung ausschalten und mit diesem Skript prüfen, dass nichts mehr offen ist.

**29 verschiedene Platzhalter** in 35 Fundstellen.

Zusätzlich zu prüfen (kein Platzhalter-Text, aber zeitabhängig):

- Die Seiten von padelvillage.de enthalten Formulierungen aus der Vor-Eröffnungsphase (z. B. „entsteht“, „Zur Eröffnung“, „ab Ende 2026“). Nach der Eröffnung umformulieren.
- Die Seite „Buchen“ (/pages/buchen) ist nur ein Hinweis, solange keine Buchungs-URL eingetragen ist.

## Einrichtung im Admin (3)

| Platzhalter | Fundorte |
|---|---|
| Buchungs-URL in den Theme-Einstellungen eintragen | snippets/button.liquid |
| Gutschein-Produkt anlegen (siehe docs/ADMIN-SETUP.md) | Theme-Editor → Kollektion-Vorlage „gutscheine“ |
| Produkte in dieser Kollektion anlegen | Standardwert in Section featured-collection.liquid (greift, wenn das Feld leer bleibt) |

## Marke & Texte (1)

| Platzhalter | Fundorte |
|---|---|
| wofür einlösbar | Theme-Einstellungen (Zahnrad im Theme-Editor) |

## Preise (1)

| Platzhalter | Fundorte |
|---|---|
| Preis | snippets/price.liquid |

## Standort & Anfahrt (1)

| Platzhalter | Fundorte |
|---|---|
| Anfahrt | Standardwert in Section location.liquid (greift, wenn das Feld leer bleibt) |

## Technik & Abläufe (3)

| Platzhalter | Fundorte |
|---|---|
| Einbettungscode | Standardwert in Section embed.liquid (greift, wenn das Feld leer bleibt) |
| Einlöseweg – z. B. Gutscheincode im Buchungssystem einlösen | Theme-Editor → Kollektion-Vorlage „gutscheine“ (2×)<br>Theme-Editor → Produkt-Vorlage „gift-card“<br>Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) |
| Einlöseweg – z. B. Gutscheincode im Buchungssystem hinterlegen / Code per E-Mail einreichen und Guthaben im Buchungssystem bekommen / anderer Weg | Theme-Einstellungen (Zahnrad im Theme-Editor) |

## Recht & Regeln (5)

| Platzhalter | Fundorte |
|---|---|
| Gültigkeit | Theme-Editor → Kollektion-Vorlage „gutscheine“ |
| Gültigkeit und Teileinlösung | Theme-Editor → Produkt-Vorlage „gift-card“<br>Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin) |
| Gültigkeit, z. B. 3 Jahre gesetzlich | Theme-Einstellungen (Zahnrad im Theme-Editor) |
| HRB-Nummer | Theme-Editor → Seite „impressum“ (Vorlage page.impressum) |
| Teileinlösung möglich ja/nein | Theme-Einstellungen (Zahnrad im Theme-Editor) |

## Academy & Events (3)

| Platzhalter | Fundorte |
|---|---|
| Courts | Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt) |
| Dauer | Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt) |
| Personen | Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt) |

## Fotos (12)

| Platzhalter | Fundorte |
|---|---|
| Foto | snippets/media.liquid |
| Foto – ' \| append: collection.title \| append: ' | Standardwert in Section main-list-collections.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Doppel-Court in der Halle Soest | Theme-Editor → Startseite |
| Foto – Doppel-Court mit vier Spielern | snippets/media.liquid |
| Foto – Eingang der Halle mit Code-Zugang | Theme-Editor → Startseite |
| Foto – Gutschein-Motiv | Theme-Editor → Footer |
| Foto – Gutschein-Motiv Classic Hellblau | Standardwert in Section promo-banner.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Halle am Abend, beleuchteter Court | Theme-Editor → Startseite |
| Foto – Hallenübersicht mit allen 4 Courts | Theme-Editor → Startseite |
| Foto – Motiv | Standardwert in Section image-with-text.liquid (greift, wenn das Feld leer bleibt)<br>Standardwert in Section multicolumn.liquid (greift, wenn das Feld leer bleibt) |
| Foto – Single-Court, Duell 1 gegen 1 | Theme-Editor → Startseite |
| Produktbild – ' \| append: product.title \| append: ' | Standardwert in Section main-product.liquid (greift, wenn das Feld leer bleibt)<br>snippets/product-card.liquid |

