# Farben und Schriften

Alle Werte sind im Theme-Editor unter *Theme-Einstellungen → Farben* und *→ Typografie* änderbar. Die Voreinstellungen stehen in `config/settings_data.json`.

## Markenfarben

Das Blau wurde aus dem Logo von padelvillage.de gemessen.

| Einstellung | Name | Hex | Einsatz |
|---|---|---|---|
| `pv_blue` | pv-blue | `#1960A0` | Hauptfarbe: Buttons, Links, Akzente, Hero-Overlay, Ankündigungsleiste |
| `pv_blue_dark` | pv-blue-dark | `#144F83` | Hover, Überschriften auf Hellblau, Button-Beschriftung auf Weiß |
| `pv_blue_light` | pv-blue-light | `#E3ECF4` | helle Flächen (Fakten-Leiste, Schritte, Gutschein-Kachel) |
| `neutral_white` | Weiß | `#FFFFFF` | Standard-Hintergrund, Karten |
| `neutral_offwhite` | Off-White | `#F6F5F1` | abwechselnde Sektionen |
| `neutral_anthracite` | Anthrazit | `#22272C` | Fließtext, Footer |
| `placeholder_color` | Platzhalter-Gelb | `#FFE45C` | nur für die Markierung offener Platzhalter |

## Farbschemata

Jede Sektion hat die Einstellung „Farbschema“. Kontraste nach WCAG 2.1 (AA verlangt 4,5:1 für Fließtext und 3:1 für große Schrift):

| Schema | Hintergrund | Text | Überschrift | Link | Button / Beschriftung | Kontrast Text | Kontrast Button | Einsatz |
|---|---|---|---|---|---|---|---|---|
| scheme-1 · Weiß | `#FFFFFF` | `#22272C` | `#22272C` | `#1960A0` | `#1960A0` / `#FFFFFF` | 15,1 : 1 | 6,5 : 1 | Standard |
| scheme-2 · Off-White | `#F6F5F1` | `#22272C` | `#22272C` | `#1960A0` | `#1960A0` / `#FFFFFF` | 13,8 : 1 (Link 6,0) | 6,5 : 1 | abwechselnde Sektionen |
| scheme-3 · Hellblau | `#E3ECF4` | `#22272C` | `#144F83` | `#144F83` | `#1960A0` / `#FFFFFF` | 12,6 : 1 (Überschrift 7,1) | 6,5 : 1 | Fakten, Schritte, Gutscheine |
| scheme-4 · Blau | `#1960A0` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` / `#144F83` | 6,5 : 1 | 8,5 : 1 | Hero, Ankündigungsleiste, Abschluss-CTA |
| scheme-5 · Anthrazit | `#22272C` | `#E9ECEF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` / `#22272C` | 12,7 : 1 | 15,1 : 1 | Footer |

Alle Kombinationen erfüllen WCAG AA, die meisten auch AAA (7:1). Platzhalter-Markierung: Anthrazit auf Gelb, 11,8 : 1.

Auf Fotos legt das Hero-Bild ein dunkles Overlay (Voreinstellung 40 %), damit weiße Schrift lesbar bleibt. Bei sehr hellen Fotos den Wert in der Hero-Sektion erhöhen.

## Schriften

| Einstellung | Voreinstellung | Alternative |
|---|---|---|
| Überschriften (`type_header_font`) | **Abril Fatface** – Aufbau wie perlen-reich.de | Barlow Condensed (wie padel-pulse.de) |
| Fließtext (`type_body_font`) | **Nunito Sans** | DM Sans |
| Überschriften-Größe | 100 % | |
| Schreibweise Überschriften (`heading_case`) | normal | bei Barlow Condensed auf Großbuchstaben stellen |
| Fließtext-Größe | 100 % | |

Entscheidung offen: `[[PLATZHALTER: Entscheidung Schriften]]`.

Alle Schriften kommen aus der Shopify-Schriftbibliothek. Sie werden von Shopify gehostet und vorgeladen; Google Fonts werden nicht eingebunden (DSGVO).

## Weitere Layout-Einstellungen

| Einstellung | Voreinstellung |
|---|---|
| Eckenradius Buttons (`button_radius`) | 40 px (Pillenform) |
| Eckenradius Karten (`card_radius`) | 16 px |
| Eckenradius Bilder (`media_radius`) | 16 px |
| Maximale Seitenbreite (`page_width`) | 1320 px |
