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
     Header: Höhe, transparent → weiß, Smart-Sticky
  ------------------------------------------------------------------ */
  const Header = {
    el: null,
    wrapper: null,
    lastY: 0,
    hovering: false,
    init() {
      const el = $('[data-header]');
      if (!el) return;
      this.el = el;
      this.wrapper = el.closest('.shopify-section') || el.parentElement;
      const setHeight = () => document.documentElement.style.setProperty('--header-h', `${($('.site-header__bar', el) || el).offsetHeight}px`);
      setHeight();
      if (once(el, 'pvHeader')) return;
      if ('ResizeObserver' in window) new ResizeObserver(setHeight).observe(el);
      else window.addEventListener('resize', debounce(setHeight, 150));
      el.addEventListener('mouseenter', () => { this.hovering = true; this.update(); });
      el.addEventListener('mouseleave', () => { this.hovering = false; this.update(); });
      el.addEventListener('focusin', () => this.update());
      el.addEventListener('focusout', () => setTimeout(() => this.update(), 0));
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { this.onScroll(); ticking = false; });
      }, { passive: true });
      this.onScroll();
    },
    onScroll() {
      const el = this.el;
      if (!el) return;
      const y = window.scrollY;
      el.classList.toggle('is-scrolled', y > 8);
      if (el.dataset.sticky === 'smart' && this.wrapper) {
        const threshold = el.offsetHeight * 2;
        const busy = el.classList.contains('has-open-mega') || el.contains(document.activeElement);
        if (y > this.lastY + 4 && y > threshold && !busy) this.wrapper.classList.add('is-hidden');
        else if (y < this.lastY - 4 || y <= threshold) this.wrapper.classList.remove('is-hidden');
      }
      this.lastY = y;
      this.update();
    },
    update() {
      const el = this.el;
      if (!el || !el.classList.contains('site-header--transparent')) return;
      const solid = window.scrollY > 8 || this.hovering || el.classList.contains('has-open-mega')
        || el.contains(document.activeElement) || !!$('.header-search[open]', el);
      el.classList.toggle('is-solid', solid);
    }
  };

  /* ------------------------------------------------------------------
     Mega-Menü: Hover mit kurzer Verzögerung, Klick, Tastatur
  ------------------------------------------------------------------ */
  function initMegaMenu() {
    const header = $('[data-header]');
    if (!header || once(header, 'pvMega')) return;
    const items = $$('[data-nav-item].nav__item--has-mega', header);
    if (!items.length) return;
    const canHover = window.matchMedia('(hover: hover) and (min-width: 1200px)');
    let openTimer;
    let closeTimer;
    const current = () => items.find((i) => i.classList.contains('is-open'));
    const btnOf = (item) => $('.nav__link[aria-expanded]', item);

    const close = (item, focus = false) => {
      if (!item) return;
      item.classList.remove('is-open');
      btnOf(item)?.setAttribute('aria-expanded', 'false');
      if (!current()) header.classList.remove('has-open-mega');
      if (focus) btnOf(item)?.focus();
      Header.update();
    };
    const open = (item) => {
      items.forEach((i) => { if (i !== item) close(i); });
      item.classList.add('is-open');
      btnOf(item)?.setAttribute('aria-expanded', 'true');
      header.classList.add('has-open-mega');
      Header.update();
    };

    items.forEach((item) => {
      const btn = btnOf(item);
      item.addEventListener('mouseenter', () => {
        if (!canHover.matches) return;
        clearTimeout(closeTimer);
        clearTimeout(openTimer);
        openTimer = setTimeout(() => open(item), current() ? 0 : 90);
      });
      item.addEventListener('mouseleave', () => {
        if (!canHover.matches) return;
        clearTimeout(openTimer);
        closeTimer = setTimeout(() => close(item), 220);
      });
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          clearTimeout(openTimer);
          if (item.classList.contains('is-open') && !(canHover.matches && item.matches(':hover'))) close(item);
          else open(item);
        });
      }
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && item.classList.contains('is-open')) { e.stopPropagation(); close(item, true); }
        if (e.key === 'ArrowDown' && e.target === btn) {
          e.preventDefault();
          open(item);
          $('.mega a', item)?.focus();
        }
      });
      item.addEventListener('focusout', (e) => {
        if (item.classList.contains('is-open') && e.relatedTarget && !item.contains(e.relatedTarget)) close(item);
      });
    });
    $('.site-header__shade', header)?.addEventListener('click', () => close(current()));
    document.addEventListener('click', (e) => { const c = current(); if (c && !c.contains(e.target)) close(c); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const c = current(); if (c) close(c, true); } });
  }

  /* ------------------------------------------------------------------
     Suche im Header (details/summary)
  ------------------------------------------------------------------ */
  function initDropdowns() {
    const dropdowns = $$('[data-dropdown]');
    dropdowns.forEach((d) => {
      if (once(d, 'pvDropdown')) return;
      d.addEventListener('toggle', () => {
        if (d.open) {
          $$('[data-dropdown]').forEach((o) => { if (o !== d) o.open = false; });
          $('input[type="search"]', d)?.focus();
        }
        Header.update();
      });
      d.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && d.open) { d.open = false; $('summary', d)?.focus(); }
      });
      d.addEventListener('focusout', (e) => {
        if (d.open && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false;
      });
    });
    if (once(document.documentElement, 'pvDropdownDoc')) return;
    document.addEventListener('click', (e) => {
      $$('[data-dropdown][open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
    });
  }

  /* ------------------------------------------------------------------
     Mobilmenü: Drilldown-Ebenen
  ------------------------------------------------------------------ */
  function initMobileNav() {
    $$('[data-mnav]').forEach((nav) => {
      if (once(nav, 'pvMnav')) return;
      const root = $('.mnav__list--root', nav);
      // Unterebenen aus der Liste lösen, damit sie beim Verschieben der Liste stehen bleiben
      $$('[data-mnav-panel]', nav).forEach((p) => nav.appendChild(p));
      let trigger = null;
      const closeAll = (focus) => {
        $$('[data-mnav-panel].is-open', nav).forEach((p) => p.classList.remove('is-open'));
        $$('[data-mnav-open]', nav).forEach((b) => b.setAttribute('aria-expanded', 'false'));
        nav.classList.remove('is-sub');
        if (root) root.inert = false;
        if (focus && trigger) trigger.focus();
      };
      nav.addEventListener('click', (e) => {
        const opener = e.target.closest('[data-mnav-open]');
        if (opener) {
          const panel = document.getElementById(opener.dataset.mnavOpen);
          if (!panel) return;
          e.preventDefault();
          trigger = opener;
          opener.setAttribute('aria-expanded', 'true');
          panel.classList.add('is-open');
          nav.classList.add('is-sub');
          if (root) root.inert = true;
          setTimeout(() => $('[data-mnav-back]', panel)?.focus(), 60);
          return;
        }
        if (e.target.closest('[data-mnav-back]')) { e.preventDefault(); closeAll(true); }
      });
      nav.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-sub')) { e.stopPropagation(); closeAll(true); }
      });
      nav.closest('[data-drawer]')?.addEventListener('pv:drawer-close', () => closeAll(false));
    });
  }

  /* ------------------------------------------------------------------
     Gutschein-Leiste: ausblendbar (merkt sich die Auswahl)
  ------------------------------------------------------------------ */
  function initGiftBar() {
    $$('[data-gift-bar]').forEach((bar) => {
      if (once(bar, 'pvGift')) return;
      const key = `pv-giftbar-${bar.dataset.key || 'x'}`;
      const wrap = bar.closest('.shopify-section') || bar;
      if (!bar.hasAttribute('data-dismissible')) return;
      if (!window.Shopify?.designMode) {
        try { if (localStorage.getItem(key)) { wrap.hidden = true; return; } } catch (e) { /* ohne Speicher */ }
      }
      $('[data-gift-bar-close]', bar)?.addEventListener('click', () => {
        try { localStorage.setItem(key, '1'); } catch (e) { /* ohne Speicher */ }
        wrap.hidden = true;
        $('[data-header] .site-header__logo-link')?.focus();
      });
    });
  }

  /* ------------------------------------------------------------------
     Hero-Slideshow: Autoplay über die Fortschrittsbalken,
     Pause per Schalter, Hover oder Fokus
  ------------------------------------------------------------------ */
  function initHeroes() {
    $$('[data-hero]').forEach((hero) => {
      if (once(hero, 'pvHero')) return;
      const slides = $$('[data-slide]', hero);
      const dots = $$('[data-slide-to]', hero);
      const pauseBtn = $('[data-hero-pause]', hero);
      let index = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));

      const go = (i) => {
        if (!slides.length) return;
        index = (i + slides.length) % slides.length;
        slides.forEach((s, n) => {
          const active = n === index;
          s.classList.toggle('is-active', active);
          s.inert = !active;
          if (active) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        });
        dots.forEach((d, n) => {
          d.classList.toggle('is-active', n === index);
          if (n === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
        });
      };

      dots.forEach((d) => d.addEventListener('click', () => go(Number(d.dataset.slideTo))));

      // Weiter, sobald der Fortschrittsbalken der aktiven Folie voll ist
      if (hero.hasAttribute('data-autoplay') && slides.length > 1) {
        hero.addEventListener('animationend', (e) => {
          if (e.animationName === 'dot-progress' && e.target.closest('.hero__dot.is-active')) go(index + 1);
        });
        const hold = (on) => hero.classList.toggle('is-hold', on);
        hero.addEventListener('mouseenter', () => hold(true));
        hero.addEventListener('mouseleave', () => hold(hero.contains(document.activeElement) && hero.matches(':focus-within')));
        hero.addEventListener('focusin', () => hold(true));
        hero.addEventListener('focusout', (e) => { if (!e.relatedTarget || !hero.contains(e.relatedTarget)) hold(hero.matches(':hover')); });
        document.addEventListener('visibilitychange', () => hero.classList.toggle('is-hold', document.hidden || hero.matches(':hover')));
      }

      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          const paused = !hero.classList.contains('is-paused');
          hero.classList.toggle('is-paused', paused);
          pauseBtn.setAttribute('aria-pressed', String(paused));
          const label = $('.visually-hidden', pauseBtn);
          if (label) label.textContent = paused ? (t('play') || label.textContent) : (t('pause') || label.textContent);
          $$('[data-marquee]', hero).forEach((m) => m.classList.toggle('is-paused', paused));
        });
      }

      // Theme-Editor: ausgewählte Folie zeigen
      hero.addEventListener('shopify:block:select', (e) => {
        const n = slides.indexOf(e.target.closest('[data-slide]'));
        if (n > -1) { go(n); hero.classList.add('is-hold'); }
      });
      hero.addEventListener('shopify:block:deselect', () => hero.classList.remove('is-hold'));
      go(index);
    });
  }

  /* ------------------------------------------------------------------
     Laufband: Pause-Schalter (Hover/Fokus stoppt per CSS)
  ------------------------------------------------------------------ */
  function initMarquees() {
    $$('[data-marquee-toggle]').forEach((btn) => {
      if (once(btn, 'pvMarquee')) return;
      btn.addEventListener('click', () => {
        const m = btn.closest('[data-marquee]');
        if (!m) return;
        const paused = !m.classList.contains('is-paused');
        m.classList.toggle('is-paused', paused);
        btn.setAttribute('aria-pressed', String(paused));
      });
    });
  }

  /* ------------------------------------------------------------------
     Scroll-Animationen (nur mit html.anim, siehe layout/theme.liquid)
  ------------------------------------------------------------------ */
  const ANIM_SELECTOR = [
    '.section-header', '.image-with-text__media', '.image-with-text__content', '.multicolumn__item', '.content-row',
    '.link-tile-wrap', '.accordion', '.faq__category', '.location__card', '.location__map', '.cta-box', '.promo-banner',
    '.product-grid > li', '.carousel__slide', '.rich-text', '.contact-form__intro', '.contact-form form', '.consent-embed',
    '.page-hero__content > *', '.page-hero__media', '.site-footer__col', '.collection-group__header', '.empty-note'
  ].join(',');
  let animObserver = null;

  function initScrollAnimations(root = document) {
    const html = document.documentElement;
    if (!html.classList.contains('anim')) return;
    if (!animObserver) {
      animObserver = new IntersectionObserver((entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        visible.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        visible.forEach((el, n) => {
          el.style.setProperty('--anim-delay', `${Math.min(n, 6) * 90}ms`);
          el.classList.add('is-inview');
          animObserver.unobserve(el);
          el.addEventListener('transitionend', () => el.style.removeProperty('--anim-delay'), { once: true });
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    const scope = root.querySelectorAll ? root : document;
    Array.from(scope.querySelectorAll(ANIM_SELECTOR))
      .filter((el) => !el.classList.contains('is-inview') && !el.closest('.drawer, .mega, .header-search__panel'))
      .forEach((el) => animObserver.observe(el));
    window.__pvAnimReady = true;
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
      drawer.dispatchEvent(new CustomEvent('pv:drawer-close'));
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
    window.matchMedia('(min-width: 1200px)').addEventListener('change', (mq) => {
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
    Header.init();
    initMegaMenu();
    initDropdowns();
    initMobileNav();
    initDrawers();
    initGiftBar();
    initHeroes();
    initMarquees();
    initCart();
    initProducts();
    initCarousels();
    initConsentEmbeds();
    initForms();
    initScrollAnimations();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Theme-Editor: Sektionen neu initialisieren
  document.addEventListener('shopify:section:load', (e) => {
    highlightPlaceholders(e.target);
    Header.init();
    initMegaMenu();
    initDropdowns();
    initMobileNav();
    initGiftBar();
    initHeroes();
    initMarquees();
    initCarousels();
    initConsentEmbeds();
    initProducts();
    initForms();
    initScrollAnimations(e.target);
  });
})();
