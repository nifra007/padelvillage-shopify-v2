#!/usr/bin/env node
/**
 * Sucht alle [[PLATZHALTER: …]] im Theme und in content/ und schreibt docs/PLATZHALTER.md.
 * Aufruf (im Theme-Ordner):  node scripts/placeholder-report.mjs
 * Hinweis: Erfasst nur Platzhalter in den Theme-Dateien. Inhalte, die nach dem Upload im
 * Theme-Editor oder im Shopify-Admin geändert wurden, sieht das Skript nicht.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const DIRS = ['templates', 'sections', 'snippets', 'layout', 'config', 'locales', 'content'];
const RX = /\[\[PLATZHALTER:\s*((?:[^\[\]]|\[(?!\[))*?)\]\]/g;

// Wer muss liefern? (erste passende Regel gewinnt)
const OWNER = [
  [/anlegen|importieren|eintragen/i, 'Einrichtung im Admin'],
  [/anfahrt|haltestelle|stellplätze/i, 'Standort & Anfahrt'],
  [/abend|nachmittag|nebenzeit|zeitfenster|staffel|^x$/i, 'Preise'],
  [/foto|logo|bild|motiv/i, 'Fotos'],
  [/preis|betrag|leih|€|kosten|ab-preis/i, 'Preise'],
  [/hrb|ust|rechtlich|hallenordnung|freigeben|storno|absage|gültigkeit|teileinlösung/i, 'Recht & Regeln'],
  [/buchungssystem|code|tür|licht|datenquelle|api|ranking|einlöse|versand|app|flow|automat/i, 'Technik & Abläufe'],
  [/wellpass|epassi|firmenfitness|partner|kooperation/i, 'Business'],
  [/teilnehmer|altersempfehlung|event|erwartet|stornierung|weg zur buchung|^dauer$|^courts$|^personen$|^datum$|punktesystem|badges|lounge|coach|kurs|academy|training|kinder|altersgruppen|turnier|open-match|community/i, 'Academy & Events'],
  [/eröffnung|status|claim|aktion|geschichte|philosophie|idee|stellen|merch|bewertung|schriften|einlösbar/i, 'Marke & Texte'],
];
const owner = (t) => (OWNER.find(([rx]) => rx.test(t)) || [null, 'Sonstiges'])[1];

function walk(dir, out = []) {
  let entries = [];
  try { entries = readdirSync(dir); } catch { return out; }
  for (const name of entries) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(json|liquid|html|js|css|csv)$/.test(name)) out.push(p);
  }
  return out;
}

/** Beschreibt, wo ein Fundort im Admin/Theme-Editor zu finden ist. */
function where(file) {
  const f = file.split(sep).join('/');
  let m;
  if ((m = f.match(/^templates\/page\.(.+)\.json$/))) return `Theme-Editor → Seite „${m[1]}“ (Vorlage page.${m[1]})`;
  if ((m = f.match(/^templates\/(product|collection)\.?(.*)\.json$/))) return `Theme-Editor → ${m[1] === 'product' ? 'Produkt' : 'Kollektion'}-Vorlage „${m[2] || 'Standard'}“`;
  if (f === 'templates/index.json') return 'Theme-Editor → Startseite';
  if (f.startsWith('templates/')) return `Vorlage ${f.slice(10)}`;
  if (f === 'sections/header-group.json') return 'Theme-Editor → Header (Ankündigungsleiste)';
  if (f === 'sections/footer-group.json') return 'Theme-Editor → Footer';
  if (f.startsWith('sections/')) return `Standardwert in Section ${f.slice(9)} (greift, wenn das Feld leer bleibt)`;
  if (f === 'config/settings_schema.json' || f === 'config/settings_data.json') return 'Theme-Einstellungen (Zahnrad im Theme-Editor)';
  if (f === 'content/products.csv') return 'Produktbeschreibungen/Varianten (content/products.csv → nach Import im Admin)';
  if (f === 'content/pages.json') return 'Seiten-SEO (content/pages.json)';
  if (f.startsWith('content/blog/')) return `Blogartikel ${f.slice(13)}`;
  if (f.startsWith('locales/')) return `Übersetzung ${f.slice(8)}`;
  return f;
}

const hits = new Map(); // text -> Map(where -> count)
for (const d of DIRS) {
  for (const file of walk(join(ROOT, d))) {
    const rel = relative(ROOT, file);
    const txt = readFileSync(file, 'utf8');
    for (const m of txt.matchAll(RX)) {
      const text = m[1].replace(/\\"/g, '"').replace(/\s+/g, ' ').trim();
      if (!text || text === '…' || /^\.\.\.$/.test(text)) continue;
      if (!hits.has(text)) hits.set(text, new Map());
      const w = where(rel);
      hits.get(text).set(w, (hits.get(text).get(w) || 0) + 1);
    }
  }
}

const groups = new Map();
for (const [text, places] of hits) {
  const g = owner(text);
  if (!groups.has(g)) groups.set(g, []);
  groups.get(g).push([text, places]);
}
const order = ['Einrichtung im Admin', 'Marke & Texte', 'Preise', 'Standort & Anfahrt', 'Technik & Abläufe', 'Recht & Regeln', 'Academy & Events', 'Business', 'Fotos', 'Sonstiges'];
const esc = (s) => s.replace(/\|/g, '\\|');

let md = `# Platzhalter-Übersicht\n\n`;
md += `Automatisch erzeugt mit \`node scripts/placeholder-report.mjs\` am ${new Date().toISOString().slice(0, 10)}.\n\n`;
md += `Alle offenen Angaben stehen im Theme als \`[[PLATZHALTER: …]]\`. Im Shop werden sie gelb markiert, solange unter *Theme-Einstellungen → Platzhalter* „Platzhalter im Frontend markieren“ aktiv ist. Vor dem Livegang die Markierung ausschalten und mit diesem Skript prüfen, dass nichts mehr offen ist.\n\n`;
md += `**${hits.size} verschiedene Platzhalter** in ${[...hits.values()].reduce((a, m) => a + [...m.values()].reduce((x, y) => x + y, 0), 0)} Fundstellen.\n\n`;
md += `Zusätzlich zu prüfen (kein Platzhalter-Text, aber zeitabhängig):\n\n`;
md += `- Regionalseiten und Blogartikel enthalten Formulierungen aus der Vor-Eröffnungsphase (z. B. „entsteht“, „Zur Eröffnung“, „sobald wir eröffnen“). Nach der Eröffnung umformulieren.\n`;
md += `- Der Artikel „Padel in Soest: Eröffnung“ und der Call-to-Action unter Blogartikeln („Ein festes Eröffnungsdatum geben wir bekannt …“) gehören nach der Eröffnung aktualisiert.\n\n`;
for (const g of order) {
  const rows = groups.get(g);
  if (!rows) continue;
  rows.sort((a, b) => a[0].localeCompare(b[0], 'de'));
  md += `## ${g} (${rows.length})\n\n| Platzhalter | Fundorte |\n|---|---|\n`;
  for (const [text, places] of rows) {
    const list = [...places].map(([w, n]) => (n > 1 ? `${w} (${n}×)` : w)).join('<br>');
    md += `| ${esc(text)} | ${esc(list)} |\n`;
  }
  md += '\n';
}

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs', 'PLATZHALTER.md'), md);
console.log(`docs/PLATZHALTER.md: ${hits.size} Platzhalter`);
