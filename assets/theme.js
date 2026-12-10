/* Padel Village – Theme-JavaScript (ohne Abhängigkeiten) */
(() => {
  'use strict';

  const theme = window.theme || { routes: {}, strings: {} };
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const t = (key, vars = {}) => (theme.strings[key] || '').replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => vars[k] ?? '');

  /* ------------------------------------------------------------------
     Platzhalter [[PLATZHALTER: …]] gelb markieren
  ------------------------------------------------------------------ */
  function highlightPlaceholders(root = document.body) {
    if (!theme.highlightPlaceholders || !root) return;
    const re = /\[\[PLATZHALTER[^\]]*\]\]/g;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || node.nodeValue.indexOf('[[PLATZHALTER') === -1) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || p.closest('script, style, textarea, mark.placeholder, template, option')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      let last = 0;
      node.nodeValue.replace(re, (match, offset) => {
        if (offset > last) frag.appendChild(document.createTextNode(node.nodeValue.slice(last, offset)));
        const mark = document.createElement('mark');
        mark.className = 'placeholder';
        mark.textContent = match;
        frag.appendChild(mark);
        last = offset + match.length;
        return match;
      });
      if (last < node.nodeValue.length) frag.appendChild(document.createTextNode(node.nodeValue.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  /* ------------------------------------------------------------------
     Ankündigungsleiste: Rotation
  ------------------------------------------------------------------ */
  function initRotators() {
    $$('[data-rotator]').forEach((el) => {
      if (once(el)) return;
      const slides = $$('[data-rotator-slide]', el);
      if (slides.length < 2) return;
      let i = 0;
      let timer;
      const interval = parseInt(el.dataset.interval, 10) || 5000;
      const show = (n) => {
        slides[i].hidden = true;
        slides[i].classList.remove('is-active');
        i = (n + slides.length) % slides.length;
        slides[i].hidden = false;
        slides[i].classList.add('is-active');
      };
      const start = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        stop();
        timer = setInterval(() => show(i + 1), interval);
      };
      const stop = () => clearInterval(timer);
      $('[data-rotator-next]', el)?.addEventListener('click', () => { show(i + 1); start(); });
      $('[data-rotator-prev]', el)?.addEventListener('click', () => { show(i - 1); start(); });
      el.addEventListener('mouseenter', stop);
      el.addEventListener('mouseleave', start);
      el.addEventListener('focusin', stop);
      el.addEventListener('focusout', start);
      start();
    });
  }

  /* ------------------------------------------------------------------
     Dropdowns (details/summary): nur eines offen, Escape, Klick außerhalb,
     Hover auf Desktop
  ------------------------------------------------------------------ */
  function initDropdowns() {
    const dropdowns = $$('[data-dropdown]');
    const closeAll = (except) => dropdowns.forEach((d) => { if (d !== except) d.open = false; });
    const canHover = window.matchMedia('(hover: hover) and (min-width: 1100px)');

    dropdowns.forEach((d) => {
      d.addEventListener('toggle', () => { if (d.open) closeAll(d); });
      if (d.classList.contains('nav-dropdown')) {
        let leaveTimer;
        d.addEventListener('mouseenter', () => { if (!canHover.matches) return; clearTimeout(leaveTimer); d.open = true; });
        d.addEventListener('mouseleave', () => { if (!canHover.matches) return; leaveTimer = setTimeout(() => { d.open = false; }, 150); });
      }
      d.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && d.open) {
          d.open = false;
          $('summary', d)?.focus();
        }
      });
      d.addEventListener('focusout', (e) => {
        if (d.open && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false;
      });
    });
    document.addEventListener('click', (e) => {
      dropdowns.forEach((d) => { if (d.open && !d.contains(e.target)) d.open = false; });
    });
    // Suchfeld beim Öffnen fokussieren
    $$('.header-search').forEach((d) => d.addEventListener('toggle', () => { if (d.open) $('input[type="search"]', d)?.focus(); }));
  }

  /* ------------------------------------------------------------------
     Drawer (Mobilmenü, Warenkorb) mit Fokusfalle
  ------------------------------------------------------------------ */
  const Drawer = {
    active: null,
    trigger: null,
    open(id, trigger) {
      const drawer = document.getElementById(id);
      if (!drawer) return;
      if (this.active) this.close();
      this.active = drawer;
      this.trigger = trigger || document.activeElement;
      drawer.hidden = false;
      document.body.classList.add('has-drawer');
      $$(`[aria-controls="${id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'true'));
      const panel = $('.drawer__panel', drawer);
      requestAnimationFrame(() => (this.focusables()[0] || panel).focus());
    },
    close() {
      const drawer = this.active;
      if (!drawer) return;
      drawer.hidden = true;
      document.body.classList.remove('has-drawer');
      $$(`[aria-controls="${drawer.id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'false'));
      this.active = null;
      if (this.trigger && document.contains(this.trigger)) this.trigger.focus();
    },
    focusables() {
      if (!this.active) return [];
      return $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, summary, [tabindex]:not([tabindex="-1"])', this.active)
        .filter((el) => el.offsetParent !== null);
    }
  };

  function initDrawers() {
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-drawer-open]');
      if (opener) { e.preventDefault(); Drawer.open(opener.dataset.drawerOpen, opener); return; }
      if (e.target.closest('[data-drawer-close]')) { e.preventDefault(); Drawer.close(); }
    });
    document.addEventListener('keydown', (e) => {
      if (!Drawer.active) return;
      if (e.key === 'Escape') { Drawer.close(); return; }
      if (e.key === 'Tab') {
        const f = Drawer.focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', (mq) => {
      if (mq.matches && Drawer.active && Drawer.active.id === 'MobileMenu') Drawer.close();
    });
  }

  /* ------------------------------------------------------------------
     Warenkorb (Drawer via Section Rendering API)
  ------------------------------------------------------------------ */
  const Cart = {
    sections: 'cart-drawer',
    drawerEnabled() { return theme.cartType === 'drawer' && document.getElementById('CartDrawer'); },
    updateCount(count) {
      $$('[data-cart-count]').forEach((el) => {
        el.textContent = count;
        el.classList.toggle('is-empty', count === 0);
      });
    },
    renderDrawer(html) {
      if (!html) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const fresh = $('[data-cart-drawer-inner]', doc);
      const current = $('[data-cart-drawer-inner]');
      if (fresh && current) {
        current.replaceWith(fresh);
        highlightPlaceholders(fresh);
      }
    },
    async refreshCount() {
      const res = await fetch(`${theme.routes.cart}.js`, { headers: { Accept: 'application/json' } });
      const cart = await res.json();
      this.updateCount(cart.item_count);
      return cart;
    },
    async change(line, quantity) {
      const body = { line: Number(line), quantity: Number(quantity) };
      if (this.drawerEnabled()) body.sections = this.sections;
      const res = await fetch(`${theme.routes.cartChange}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.description || data.message || t('cartError'));
      if ($('[data-cart-page]')) { window.location.reload(); return; }
      this.updateCount(data.item_count);
      if (data.sections) this.renderDrawer(data.sections['cart-drawer']);
    },
    async add(form) {
      const fd = new FormData(form);
      // Felder anderer Formulare (form="…") ergänzen, z. B. Geschenkkarten-Empfänger
      $$(`[form="${form.id}"]`).forEach((el) => {
        if (el.disabled || !el.name) return;
        if ((el.type === 'checkbox' || el.type === 'radio') && !el.checked) return;
        fd.set(el.name, el.value);
      });
      if (this.drawerEnabled()) fd.append('sections', this.sections);
      const res = await fetch(`${theme.routes.cartAdd}.js`, {
        method: 'POST',
        headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' },
        body: fd
      });
      const data = await res.json();
      if (!res.ok || data.status) throw new Error(data.description || data.message || t('cartError'));
      return data;
    }
  };

  function toast(message) {
    const el = $('#Toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { el.hidden = true; }, 2800);
  }

  function initCart() {
    // Warenkorb-Icon öffnet Drawer
    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-cart-toggle]');
      if (toggle && Cart.drawerEnabled()) { e.preventDefault(); Drawer.open('CartDrawer', toggle); }
    });
    // Menge ändern / entfernen
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-cart-change]');
      if (!btn) return;
      e.preventDefault();
      btn.disabled = true;
      try {
        await Cart.change(btn.dataset.line, btn.dataset.quantity);
        const focusTarget = $('#CartDrawer .drawer__panel');
        if (Drawer.active && focusTarget) focusTarget.focus();
      } catch (err) {
        toast(err.message);
        btn.disabled = false;
      }
    });
    // Produktformulare
    $$('.js-product-form').forEach((form) => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submit = $('[data-add-to-cart]', form);
        const error = $('[data-product-error]', form);
        if (error) error.hidden = true;
        // Pflichtfeld Empfänger-E-Mail bei Geschenkkarten prüfen
        const recipientEmail = $$(`[form="${form.id}"][name="properties[Recipient email]"]`).find((el) => !el.disabled);
        if (recipientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail.value.trim())) {
          recipientEmail.setAttribute('aria-invalid', 'true');
          recipientEmail.focus();
          if (error) { error.textContent = t('email'); error.hidden = false; }
          return;
        }
        submit?.setAttribute('aria-busy', 'true');
        if (submit) submit.disabled = true;
        try {
          const data = await Cart.add(form);
          if (Cart.drawerEnabled() && data.sections) {
            Cart.renderDrawer(data.sections['cart-drawer']);
            await Cart.refreshCount();
            Drawer.open('CartDrawer', submit);
          } else if (Cart.drawerEnabled()) {
            await Cart.refreshCount();
            Drawer.open('CartDrawer', submit);
          } else {
            await Cart.refreshCount();
            toast(t('added'));
          }
        } catch (err) {
          if (error) { error.textContent = err.message; error.hidden = false; }
        } finally {
          submit?.removeAttribute('aria-busy');
          if (submit && !submit.dataset.soldOut) submit.disabled = false;
        }
      });
    });
    // Mengen-Stepper
    document.addEventListener('click', (e) => {
      const step = e.target.closest('[data-qty-step]');
      if (!step) return;
      const input = $('.qty__input', step.parentElement);
      if (!input) return;
      input.value = Math.max(1, (parseInt(input.value, 10) || 1) + parseInt(step.dataset.qtyStep, 10));
    });
  }

  /* ------------------------------------------------------------------
     Produktseite: Varianten, Galerie, Geschenkkarten-Empfänger
  ------------------------------------------------------------------ */
  function initProducts() {
    $$('[data-product-section]').forEach((section) => {
      if (once(section)) return;
      const picker = $('[data-variant-picker]', section);
      const variantsEl = picker && $('[data-variants-json]', picker);
      const form = $('.js-product-form', section);
      const idInput = form && $('[data-variant-id]', form);
      const submit = form && $('[data-add-to-cart]', form);
      const label = submit && $('[data-add-label]', submit);
      const priceWrap = $('[data-product-price] [data-price]', section);

      if (picker && variantsEl) {
        const variants = JSON.parse(variantsEl.textContent);
        picker.addEventListener('change', () => {
          const selected = $$('fieldset', picker).map((fs) => $('input:checked', fs)?.value);
          $$('fieldset', picker).forEach((fs, idx) => {
            const out = $(`[data-option-value="${idx}"]`, fs);
            if (out) out.textContent = selected[idx];
          });
          const variant = variants.find((v) => v.options.every((o, idx) => o === selected[idx]));
          if (!variant) {
            if (submit) { submit.disabled = true; label.textContent = t('unavailable'); }
            return;
          }
          if (idInput) idInput.value = variant.id;
          if (submit) {
            submit.disabled = !variant.available;
            submit.dataset.soldOut = variant.available ? '' : '1';
            label.textContent = variant.available ? t('addToCart') : t('soldOut');
          }
          if (priceWrap) {
            if (variant.zero) {
              priceWrap.innerHTML = '<span class="price__regular placeholder-inline">[[PLATZHALTER: Preis]]</span>';
            } else {
              priceWrap.innerHTML = `<span class="price__regular">${variant.price}</span>${variant.compare ? `<s class="price__compare">${variant.compare}</s>` : ''}`;
            }
            priceWrap.classList.toggle('price--sale', !!variant.compare);
          }
          const url = new URL(window.location.href);
          url.searchParams.set('variant', variant.id);
          window.history.replaceState({}, '', url.toString());
          if (variant.media) scrollGallery(section, variant.media);
        });
      }

      // Galerie-Thumbnails
      $$('[data-thumb]', section).forEach((thumb) => {
        thumb.addEventListener('click', () => scrollGallery(section, thumb.dataset.thumb));
      });
      const track = $('[data-gallery-track]', section);
      if (track) {
        track.addEventListener('scroll', debounce(() => {
          const idx = Math.round(track.scrollLeft / track.clientWidth);
          const slide = track.children[idx];
          if (slide) markThumb(section, slide.dataset.mediaId);
        }, 80), { passive: true });
      }

      // Geschenkkarten-Empfänger
      const recipient = $('[data-gift-recipient]', section);
      if (recipient) {
        const toggle = $('[data-recipient-toggle]', recipient);
        const fields = $('[data-recipient-fields]', recipient);
        const offset = $('[data-recipient-offset]', recipient);
        const date = $('[data-recipient-date]', recipient);
        if (date) {
          const today = new Date();
          date.min = today.toISOString().slice(0, 10);
          const max = new Date(today.getTime() + 90 * 86400000);
          date.max = max.toISOString().slice(0, 10);
        }
        const sync = () => {
          fields.hidden = !toggle.checked;
          $$('input, textarea', fields).forEach((el) => { el.disabled = !toggle.checked; });
          if (offset) offset.value = String(new Date().getTimezoneOffset());
        };
        toggle.addEventListener('change', sync);
        sync();
      }
    });
  }

  function scrollGallery(section, mediaId) {
    const slide = $(`[data-media-id="${mediaId}"]`, section);
    const track = $('[data-gallery-track]', section);
    if (slide && track) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    markThumb(section, mediaId);
  }
  function markThumb(section, mediaId) {
    $$('[data-thumb]', section).forEach((b) => {
      const on = b.dataset.thumb === String(mediaId);
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }

  /* ------------------------------------------------------------------
     Karussell
  ------------------------------------------------------------------ */
  function initCarousels() {
    $$('[data-carousel]').forEach((carousel) => {
      if (once(carousel)) return;
      const track = $('[data-carousel-track]', carousel);
      const prev = $('[data-carousel-prev]', carousel);
      const next = $('[data-carousel-next]', carousel);
      if (!track) return;
      const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 20 : track.clientWidth);
      const update = () => {
        if (prev) prev.disabled = track.scrollLeft <= 4;
        if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        const controls = $('.carousel__controls', carousel);
        if (controls) controls.hidden = track.scrollWidth <= track.clientWidth + 4;
      };
      prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
      next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
      track.addEventListener('scroll', debounce(update, 60), { passive: true });
      window.addEventListener('resize', debounce(update, 120));
      update();
    });
  }

  /* ------------------------------------------------------------------
     Termine: Filter + optionale JSON-Datenquelle
  ------------------------------------------------------------------ */
  const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function eventStatus(ev) {
    if (ev.status && ev.status !== 'auto') return ev.status;
    const cap = Number(ev.capacity) || 0;
    const free = cap - (Number(ev.booked) || 0);
    if (cap && free <= 0) return 'full';
    if (cap && free <= 2) return 'few';
    return 'open';
  }
  const STATUS_LABEL = { open: 'Plätze frei', few: 'Wenige Plätze', full: 'Ausgebucht', cancelled: 'Abgesagt' };

  function renderEvents(container, list) {
    const limit = parseInt(container.dataset.limit, 10) || 20;
    const group = container.dataset.group === 'true';
    const registerLabel = container.dataset.registerLabel || t('eventsRegister');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const items = list
      .filter((ev) => ev.date && new Date(ev.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, limit);
    const target = $('[data-events-list]', container);
    if (!items.length) return; // Leerzustand aus Liquid bleibt stehen
    let month = '';
    let html = '';
    items.forEach((ev) => {
      const d = new Date(ev.date);
      const m = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
      if (group && m !== month) { month = m; html += `<h3 class="events__month h5">${m}</h3>`; }
      const status = eventStatus(ev);
      const cap = Number(ev.capacity) || 0;
      const booked = Number(ev.booked) || 0;
      const pct = cap ? Math.min(100, Math.round((booked / cap) * 100)) : 0;
      const type = ev.type === 'academy' ? 'academy' : 'event';
      const bookable = status !== 'full' && status !== 'cancelled';
      html += `
        <article class="event-row" data-type="${type}" data-free="${bookable}">
          <div class="event-row__date"><span class="event-row__wd">${WEEKDAYS[d.getDay()]}</span><span class="event-row__day">${String(d.getDate()).padStart(2, '0')}</span><span class="event-row__mon">${MONTHS[d.getMonth()].slice(0, 3)}</span></div>
          <div class="event-row__main">
            <p class="event-row__meta"><span class="chip chip--${type}">${type === 'academy' ? 'Academy' : 'Event'}</span>${ev.time ? `<span>${esc(ev.time)}</span>` : ''}</p>
            <h4 class="event-row__title">${esc(ev.title)}</h4>
            ${cap ? `<div class="capacity" role="img" aria-label="${booked} von ${cap} Plätzen belegt"><span class="capacity__bar"><span style="width:${pct}%"></span></span><span class="capacity__text">${booked}/${cap}</span></div>` : ''}
          </div>
          <div class="event-row__action">
            <span class="status status--${status}">${STATUS_LABEL[status] || ''}</span>
            ${bookable && ev.url ? `<a class="button button--primary button--small" href="${esc(ev.url)}" target="_blank" rel="noopener"><span>${esc(registerLabel)}</span></a>` : ''}
          </div>
        </article>`;
    });
    target.innerHTML = html;
  }

  function applyEventFilter(container, filter) {
    $$('.event-row', container).forEach((row) => {
      let show = true;
      if (filter === 'event' || filter === 'academy') show = row.dataset.type === filter;
      if (filter === 'free') show = row.dataset.free === 'true';
      row.hidden = !show;
    });
    $$('.events__month', container).forEach((h) => {
      let el = h.nextElementSibling;
      let any = false;
      while (el && !el.classList.contains('events__month')) { if (!el.hidden) any = true; el = el.nextElementSibling; }
      h.hidden = !any;
    });
  }

  function initTabs(container, attr, onSelect) {
    const tabs = $$('[role="tab"]', container);
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((x) => { x.classList.toggle('is-active', x === tab); x.setAttribute('aria-selected', x === tab ? 'true' : 'false'); });
        onSelect(tab.dataset[attr]);
      });
      tab.addEventListener('keydown', (e) => {
        const i = tabs.indexOf(tab);
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
          n.focus(); n.click();
        }
      });
    });
  }

  function initEvents() {
    $$('[data-events]').forEach(async (container) => {
      if (once(container)) return;
      let current = 'all';
      initTabs(container, 'filter', (f) => { current = f; applyEventFilter(container, f); });
      const src = container.dataset.source;
      if (src) {
        try {
          const res = await fetch(src, { headers: { Accept: 'application/json' } });
          const data = await res.json();
          renderEvents(container, Array.isArray(data) ? data : data.events || []);
          applyEventFilter(container, current);
        } catch (e) {
          console.warn('Termine konnten nicht geladen werden', e);
        }
      }
    });
  }

  function initRanking() {
    $$('[data-ranking]').forEach((container) => {
      if (once(container)) return;
      const src = container.dataset.source;
      const body = $('[data-ranking-body]', container);
      const limit = parseInt(container.dataset.limit, 10) || 10;
      let data = null;
      const render = (period) => {
        if (!data || !data.periods || !data.periods[period]) return;
        body.innerHTML = data.periods[period].slice(0, limit).map((r, i) => `
          <tr><td><span class="rank rank--${i + 1}">${i + 1}</span></td><td>${esc(r.name)}</td><td class="num">${esc(r.activities)}</td><td class="num"><strong>${esc(r.points)}</strong></td></tr>`).join('');
      };
      initTabs(container, 'period', render);
      if (src) {
        fetch(src, { headers: { Accept: 'application/json' } })
          .then((r) => r.json())
          .then((json) => { data = json; render('month'); })
          .catch((e) => console.warn('Ranking konnte nicht geladen werden', e));
      }
    });
  }

  /* ------------------------------------------------------------------
     Einbettungen erst nach Einwilligung
  ------------------------------------------------------------------ */
  const CONSENT_KEY = 'pv-consent-';
  function loadEmbed(el) {
    if (el.classList.contains('is-loaded')) return;
    const tpl = $('template[data-consent-template]', el);
    if (!tpl) return;
    el.appendChild(tpl.content.cloneNode(true));
    // Skripte aus Einbettungscode ausführen
    $$('script', el).forEach((old) => {
      const s = document.createElement('script');
      Array.from(old.attributes).forEach((a) => s.setAttribute(a.name, a.value));
      s.textContent = old.textContent;
      old.replaceWith(s);
    });
    $('.consent-embed__notice', el)?.remove();
    el.classList.add('is-loaded');
  }
  function marketingConsent() {
    try {
      const cp = window.Shopify && window.Shopify.customerPrivacy;
      return !!(cp && typeof cp.marketingAllowed === 'function' && cp.marketingAllowed());
    } catch (e) { return false; }
  }
  function initConsentEmbeds() {
    const embeds = $$('[data-consent-embed]');
    const tryAuto = () => {
      embeds.forEach((el) => {
        const service = el.dataset.service;
        if (localStorage.getItem(CONSENT_KEY + service) === 'granted' || (theme.embedsFollowConsent && marketingConsent())) loadEmbed(el);
      });
    };
    embeds.forEach((el) => {
      if (once(el)) return;
      $('[data-consent-accept]', el)?.addEventListener('click', () => {
        const remember = $('[data-consent-remember]', el);
        const service = el.dataset.service;
        if (!remember || remember.checked) {
          try { localStorage.setItem(CONSENT_KEY + service, 'granted'); } catch (e) { /* ignore */ }
          embeds.filter((x) => x.dataset.service === service).forEach(loadEmbed);
        } else {
          loadEmbed(el);
        }
      });
    });
    tryAuto();
    if (embeds.length && window.Shopify && typeof window.Shopify.loadFeatures === 'function') {
      window.Shopify.loadFeatures([{ name: 'consent-tracking-api', version: '0.1' }], (err) => { if (!err) tryAuto(); });
    }
    if (initConsentEmbeds.bound) return;
    initConsentEmbeds.bound = true;
    document.addEventListener('visitorConsentCollected', () => initConsentEmbeds());

    // Footer-Link „Cookie-Einstellungen“
    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-cookie-settings]')) return;
      e.preventDefault();
      try { Object.keys(localStorage).filter((k) => k.startsWith(CONSENT_KEY)).forEach((k) => localStorage.removeItem(k)); } catch (err) { /* ignore */ }
      if (window.privacyBanner && typeof window.privacyBanner.showPreferences === 'function') {
        window.privacyBanner.showPreferences();
      } else {
        window.location.href = '/policies/privacy-policy';
      }
    });
  }

  /* ------------------------------------------------------------------
     Formulare: Validierung mit deutschen Meldungen, Vorbelegung per URL
  ------------------------------------------------------------------ */
  function initForms() {
    const params = new URLSearchParams(window.location.search);
    $$('.js-validate').forEach((form) => {
      if (once(form)) return;
      form.setAttribute('novalidate', '');

      // Vorbelegung: ?anlass=Geburtstag, ?kurs=Schnupperkurs, ?betreff=Gutschein
      const prefill = { anlass: 'anlass', kurs: 'kurs', betreff: 'betreff' };
      Object.keys(prefill).forEach((param) => {
        const value = params.get(param);
        if (!value) return;
        const field = $(`[data-prefill="${prefill[param]}"]`, form);
        if (!field) return;
        if (field.tagName === 'SELECT') {
          const v = value.toLowerCase();
          const opt = Array.from(field.options).find((o) => o.value && (o.value.toLowerCase() === v || v.includes(o.value.toLowerCase()) || o.value.toLowerCase().includes(v)));
          if (opt) field.value = opt.value;
        } else {
          field.value = value;
        }
      });

      const validateField = (field) => {
        const wrap = field.closest('[data-field]');
        const errorEl = wrap && $('.field__error', wrap);
        let msg = '';
        if (field.type === 'checkbox') {
          if (field.required && !field.checked) msg = t('consent');
        } else if (field.required && !field.value.trim()) {
          msg = t('required');
        } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
          msg = t('email');
        }
        if (msg) {
          field.setAttribute('aria-invalid', 'true');
          if (errorEl) { errorEl.textContent = msg; errorEl.hidden = false; field.setAttribute('aria-describedby', errorEl.id); }
        } else {
          field.removeAttribute('aria-invalid');
          if (errorEl) { errorEl.hidden = true; errorEl.textContent = ''; }
        }
        return !msg;
      };

      $$('input, select, textarea', form).forEach((field) => {
        field.addEventListener('blur', () => { if (field.hasAttribute('aria-invalid') || field.value) validateField(field); });
        field.addEventListener('change', () => { if (field.hasAttribute('aria-invalid')) validateField(field); });
      });

      form.addEventListener('submit', (e) => {
        const fields = $$('[required]', form);
        const invalid = fields.filter((f) => !validateField(f));
        const summary = $('[data-form-summary]', form);
        if (invalid.length) {
          e.preventDefault();
          if (summary) { summary.textContent = t('formHasErrors'); summary.hidden = false; }
          invalid[0].focus();
        } else if (summary) {
          summary.hidden = true;
        }
      });
    });

    // Filter-/Sortierformulare automatisch absenden
    $$('.js-filter-form').forEach((form) => {
      if (once(form)) return;
      $$('.js-autosubmit, input[type="checkbox"]', form).forEach((el) => el.addEventListener('change', () => form.submit()));
    });
    // Sprach-/Länderauswahl
    $$('[data-localization], .localization-form').forEach((form) => {
      if (once(form)) return;
      $$('select', form).forEach((sel) => sel.addEventListener('change', () => form.submit()));
    });
  }

  /* ------------------------------------------------------------------
     Hilfsfunktionen
  ------------------------------------------------------------------ */
  function once(el, key = 'pvInit') {
    if (el.dataset[key]) return true;
    el.dataset[key] = '1';
    return false;
  }

  function debounce(fn, wait) {
    let timer;
    return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), wait); };
  }

  function init() {
    highlightPlaceholders();
    initRotators();
    initDropdowns();
    initDrawers();
    initCart();
    initProducts();
    initCarousels();
    initEvents();
    initRanking();
    initConsentEmbeds();
    initForms();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Theme-Editor: Sektionen neu initialisieren
  document.addEventListener('shopify:section:load', (e) => {
    highlightPlaceholders(e.target);
    initRotators(); initCarousels(); initEvents(); initRanking(); initConsentEmbeds(); initProducts(); initForms();
  });
})();
