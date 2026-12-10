# Farben, Schriften und Animationen

Alle Werte lassen sich im Theme-Editor unter *Theme-Einstellungen → Farben*, *→ Typografie* und *→ Animationen* ändern. Die Voreinstellungen stehen in `config/settings_data.json`.

## Markenfarben

| Einstellung | Hex | Einsatz |
|---|---|---|
| `pv_blue` | `#144F86` | Hauptfarbe: Buttons, Links, Akzente, Hero, Seitenkopf, Laufband |
| `pv_blue_dark` | `#0F3A5F` | Überschriften, Hover, Footer, Gutschein-Leiste |
| `pv_blue_light` | `#E3ECF4` | helle Flächen, Icon-Kreise, Bild-Akzente |
| `neutral_white` | `#FFFFFF` | Standard-Hintergrund, Karten |
| `neutral_offwhite` | `#F6F5F1` | Gutschein-Druckseite |
| `neutral_anthracite` | `#1B2430` | Fließtext |
| `placeholder_color` | `#FFE45C` | nur für die Markierung offener Platzhalter |

Die Punkte im Laufband und im Abschluss-Banner sind Padelball-Gelb (`#D7FF3A`). Sie sind reine Deko und tragen keine Schrift.

## Farbschemata

Jede Sektion hat die Einstellung „Farbschema“. Kontraste nach WCAG 2.1 (AA verlangt 4,5 : 1):

| Schema | Hintergrund | Text | Überschrift | Link | Button / Beschriftung | Kontrast Text | Kontrast Button | Einsatz |
|---|---|---|---|---|---|---|---|---|
| scheme-1 · Weiß | `#FFFFFF` | `#1B2430` | `#0F3A5F` | `#144F86` | `#144F86` / `#FFFFFF` | 15,7 : 1 | 8,4 : 1 | Standard |
| scheme-2 · Hellgrau | `#F5F7FA` | `#1B2430` | `#0F3A5F` | `#144F86` | `#144F86` / `#FFFFFF` | 14,6 : 1 | 8,4 : 1 | abwechselnde Sektionen, Querverweise |
| scheme-3 · Hellblau | `#E3ECF4` | `#1B2430` | `#0F3A5F` | `#0F3A5F` | `#144F86` / `#FFFFFF` | 13,1 : 1 | 8,4 : 1 | Schritte, Gutschein-Kachel |
| scheme-4 · Blau | `#144F86` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` / `#0F3A5F` | 8,4 : 1 | 11,7 : 1 | Seitenkopf, Laufband, Abschluss-Banner |
| scheme-5 · Dunkelblau | `#0F3A5F` | `#E3ECF4` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` / `#0F3A5F` | 9,8 : 1 | 11,7 : 1 | Footer, Gutschein-Leiste |

Alle Kombinationen erfüllen WCAG AAA (7 : 1). Die Akzentfarbe in scheme-5 (`#9EC0E0`) erreicht 6,2 : 1.

Auf Hero-Fotos liegt ein dunkler Verlauf (Voreinstellung 40 %), damit weiße Schrift lesbar bleibt. Bei sehr hellen Fotos den Wert in der Hero-Sektion erhöhen.

## Schriften

| Einstellung | Voreinstellung |
|---|---|
| Überschriften (`type_header_font`) | **Inter**, Stärke 800 (`heading_weight`: 600/700/800/900) |
| Schreibweise Überschriften (`heading_case`) | Großbuchstaben |
| Fließtext (`type_body_font`) | **Inter** |
| Überschriften- und Fließtext-Größe | 100 % |

Inter ist die Schrift von padelvillage.de. Sie kommt aus der Shopify-Schriftbibliothek, wird von Shopify gehostet und vorgeladen, Google Fonts werden nicht eingebunden (DSGVO). Gibt es den gewählten Schriftschnitt nicht, nimmt das Theme automatisch den nächstfetten bzw. den normalen Schnitt.

## Animationen

| Einstellung | Voreinstellung | Wirkung |
|---|---|---|
| Scroll-Animationen (`enable_animations`) | an | Inhalte gleiten beim Scrollen gestaffelt ein. Im Theme-Editor sind sie aus, damit alles sichtbar bleibt. |
| Bild-Zoom beim Hovern (`enable_image_zoom`) | an | Bilder in Karten und Bild-mit-Text-Sektionen zoomen leicht. |

Bei aktivierter Einstellung „Bewegung reduzieren“ im Betriebssystem laufen keine Animationen (Slideshow, Laufband, Scroll-Effekte).

## Weitere Layout-Einstellungen

| Einstellung | Voreinstellung |
|---|---|
| Eckenradius Buttons (`button_radius`) | 40 px (Pillenform) |
| Eckenradius Karten / Bilder | 14 px |
| Logo-Höhe Desktop / Mobil | 56 px / 44 px |
| Maximale Seitenbreite (`page_width`) | 1320 px |
