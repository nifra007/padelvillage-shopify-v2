#!/usr/bin/env node
/**
 * Padel Village – Shop-Grundeinrichtung über die Shopify Admin GraphQL API
 * ------------------------------------------------------------------------
 * UNGETESTET: gegen keinen echten Shop ausgeführt. Erst mit einem Entwicklungsshop
 * ausprobieren. Ohne --apply läuft das Skript nur als Probelauf und ändert nichts.
 *
 * Legt an, was noch fehlt (vorhandene Einträge werden nicht überschrieben):
 *   1. Seiten aus content/pages.json (Handle, Titel, Vorlage, SEO-Titel/-Beschreibung)
 *   2. Blog „blog“ und die 8 Artikel aus content/blog/articles.json
 *   3. Menüs aus content/menus.json (bestehende Menüs nur mit --replace-menus)
 *   4. URL-Weiterleitungen aus content/redirects.csv
 *   5. Produktvorlagen: gift-card / gutschein / event für die Produkte aus content/products.csv
 *      (die Produkte selbst per CSV-Import im Admin anlegen, siehe docs/ADMIN-SETUP.md)
 *
 * Voraussetzungen:
 *   - Node.js 18+ (fetch)
 *   - Eigene App im Shopify-Admin mit Admin-API-Token und den Berechtigungen
 *     write_online_store_pages, write_content, write_online_store_navigation, write_products
 *
 * Aufruf:
 *   SHOPIFY_STORE=dein-shop.myshopify.com SHOPIFY_ADMIN_TOKEN=shpat_… node scripts/admin-setup.mjs
 *   … --apply                 wirklich schreiben
 *   … --only=pages,redirects  nur bestimmte Schritte (pages, blog, menus, redirects, templates)
 *   … --replace-menus         bestehende Menüs mit gleichem Handle ersetzen
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const REPLACE_MENUS = args.includes('--replace-menus');
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const STORE = process.env.SHOPIFY_STORE;
const TOKEN = process.env.SHOPIFY_ADMIN_TOKEN;
const VERSION = process.env.SHOPIFY_API_VERSION || '2025-10';

if (!STORE || !TOKEN) {
  console.error('Bitte SHOPIFY_STORE und SHOPIFY_ADMIN_TOKEN setzen (siehe Kopfkommentar).');
  process.exit(1);
}
const step = (name) => ONLY.length === 0 || ONLY.includes(name);
const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const log = (...a) => console.log(APPLY ? '' : '[Probelauf]', ...a);

async function gql(query, variables = {}) {
  const res = await fetch(`https://${STORE}/admin/api/${VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  if (data.errors) throw new Error(JSON.stringify(data.errors, null, 2));
  return data.data;
}

function checkErrors(result, what) {
  const key = Object.keys(result)[0];
  const errs = result[key]?.userErrors || [];
  if (errs.length) console.warn(`  ! ${what}:`, errs.map((e) => `${(e.field || []).join('.')}: ${e.message}`).join('; '));
  else console.log(`  ✓ ${what}`);
}

const seoMetafields = (title, description) => [
  title && { namespace: 'global', key: 'title_tag', type: 'single_line_text_field', value: title },
  description && { namespace: 'global', key: 'description_tag', type: 'multi_line_text_field', value: description },
].filter(Boolean);

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.length > 1 || r[0]);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.replace(/^﻿/, ''), r[i] ?? ''])));
}

// 1. Seiten ---------------------------------------------------------------------
async function pages() {
  console.log('\n1. Seiten');
  const existing = new Set((await gql('{ pages(first: 250) { nodes { handle } } }')).pages.nodes.map((n) => n.handle));
  for (const [handle, meta] of Object.entries(json('content/pages.json'))) {
    if (existing.has(handle)) { console.log(`  – ${handle} existiert bereits`); continue; }
    log(`  + /pages/${handle} (Vorlage page.${meta.template_suffix})`);
    if (!APPLY) continue;
    const r = await gql(
      `mutation($page: PageCreateInput!) { pageCreate(page: $page) { page { id } userErrors { field message } } }`,
      { page: { title: meta.title, handle, body: '', isPublished: true, templateSuffix: meta.template_suffix, metafields: seoMetafields(meta.seo_title, meta.seo_description) } },
    );
    checkErrors(r, handle);
  }
}

// 2. Blog & Artikel ------------------------------------------------------------------
async function blog() {
  console.log('\n2. Blog & Artikel');
  let blog = (await gql('{ blogs(first: 50) { nodes { id handle } } }')).blogs.nodes.find((b) => b.handle === 'blog');
  if (!blog) {
    log('  + Blog „blog“');
    if (!APPLY) blog = { id: null };
    else {
      const r = await gql(`mutation($blog: BlogCreateInput!) { blogCreate(blog: $blog) { blog { id handle } userErrors { field message } } }`, { blog: { title: 'Padel Blog', handle: 'blog' } });
      checkErrors(r, 'Blog');
      blog = r.blogCreate.blog;
    }
  }
  const existing = new Set();
  if (blog?.id) {
    const r = await gql(`query($id: ID!) { blog(id: $id) { articles(first: 250) { nodes { handle } } } }`, { id: blog.id });
    r.blog.articles.nodes.forEach((a) => existing.add(a.handle));
  }
  for (const a of json('content/blog/articles.json')) {
    if (existing.has(a.handle)) { console.log(`  – ${a.handle} existiert bereits`); continue; }
    log(`  + ${a.handle} (${a.author}, ${a.published_at})`);
    if (!APPLY) continue;
    const body = readFileSync(join(ROOT, 'content', 'blog', a.body_file), 'utf8');
    const r = await gql(
      `mutation($article: ArticleCreateInput!) { articleCreate(article: $article) { article { id } userErrors { field message } } }`,
      { article: {
        blogId: blog.id, title: a.title, handle: a.handle, body, summary: `<p>${a.excerpt}</p>`, author: { name: a.author },
        tags: a.tags || [], isPublished: true, publishDate: new Date(a.published_at).toISOString(), metafields: seoMetafields(a.seo_title, a.seo_description),
      } },
    );
    checkErrors(r, a.handle);
  }
}

// 3. Menüs ------------------------------------------------------------------------------
const toItem = (it) => ({ title: it.title, type: 'HTTP', url: it.url, items: (it.items || []).map(toItem) });

async function menus() {
  console.log('\n3. Menüs');
  const existing = Object.fromEntries((await gql('{ menus(first: 50) { nodes { id handle } } }')).menus.nodes.map((m) => [m.handle, m.id]));
  for (const [handle, menu] of Object.entries(json('content/menus.json'))) {
    const items = menu.items.map(toItem);
    if (existing[handle]) {
      if (!REPLACE_MENUS) { console.log(`  – ${handle} existiert bereits (mit --replace-menus ersetzen)`); continue; }
      log(`  ~ ${handle} ersetzen`);
      if (!APPLY) continue;
      checkErrors(await gql(
        `mutation($id: ID!, $title: String!, $handle: String!, $items: [MenuItemUpdateInput!]!) { menuUpdate(id: $id, title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message } } }`,
        { id: existing[handle], title: menu.title, handle, items },
      ), handle);
    } else {
      log(`  + ${handle}`);
      if (!APPLY) continue;
      checkErrors(await gql(
        `mutation($title: String!, $handle: String!, $items: [MenuItemCreateInput!]!) { menuCreate(title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message } } }`,
        { title: menu.title, handle, items },
      ), handle);
    }
  }
}

// 4. Weiterleitungen -------------------------------------------------------------------------
async function redirects() {
  console.log('\n4. URL-Weiterleitungen');
  const existing = new Set((await gql('{ urlRedirects(first: 250) { nodes { path } } }')).urlRedirects.nodes.map((n) => n.path));
  for (const r of parseCsv(readFileSync(join(ROOT, 'content', 'redirects.csv'), 'utf8'))) {
    const path = r['Redirect from'], target = r['Redirect to'];
    if (existing.has(path)) { console.log(`  – ${path} existiert bereits`); continue; }
    log(`  + ${path} → ${target}`);
    if (!APPLY) continue;
    checkErrors(await gql(
      `mutation($r: UrlRedirectInput!) { urlRedirectCreate(urlRedirect: $r) { urlRedirect { id } userErrors { field message } } }`,
      { r: { path, target } },
    ), path);
  }
}

// 5. Produktvorlagen ------------------------------------------------------------------------------
async function templates() {
  console.log('\n5. Produktvorlagen');
  const rows = parseCsv(readFileSync(join(ROOT, 'content', 'products.csv'), 'utf8')).filter((r) => r.Title);
  for (const r of rows) {
    const suffix = r['Gift Card'] === 'TRUE' ? 'gift-card' : r.Type === 'Event' ? 'event' : r.Type === 'Erlebnis-Gutschein' ? 'gutschein' : '';
    if (!suffix) continue;
    const found = (await gql(`query($h: String!) { productByIdentifier(identifier: { handle: $h }) { id templateSuffix } }`, { h: r.Handle })).productByIdentifier;
    if (!found) { console.log(`  – ${r.Handle} nicht gefunden (erst CSV importieren)`); continue; }
    if (found.templateSuffix === suffix) { console.log(`  – ${r.Handle} hat bereits product.${suffix}`); continue; }
    log(`  ~ ${r.Handle} → product.${suffix}`);
    if (!APPLY) continue;
    checkErrors(await gql(
      `mutation($p: ProductUpdateInput!) { productUpdate(product: $p) { product { id } userErrors { field message } } }`,
      { p: { id: found.id, templateSuffix: suffix } },
    ), r.Handle);
  }
}

try {
  console.log(`Shop: ${STORE} · API ${VERSION} · ${APPLY ? 'SCHREIBT ÄNDERUNGEN' : 'Probelauf (nichts wird geändert, mit --apply ausführen)'}`);
  if (step('pages')) await pages();
  if (step('blog')) await blog();
  if (step('menus')) await menus();
  if (step('redirects')) await redirects();
  if (step('templates')) await templates();
  console.log('\nFertig.');
} catch (e) {
  console.error('\nAbbruch:', e.message);
  process.exit(1);
}
