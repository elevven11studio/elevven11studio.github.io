/**
 * Elevven11 Studio - site shell: theme toggle, nav, cookie consent, the
 * floating contact button, FAQ accordions and copy buttons. Every page loads
 * this one. Pages with forms, sliders or other page logic also load main.js
 * after it, and rely on the helpers declared here (cookies, WhatsApp number).
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initCookieConsent();
  initContactFab();
  initFaqAccordions();
  initCopyButtons();
  initHolidayTheme();
  initReveal();
  initSamePageLinks();
});

/**
 * Fades blocks in as they scroll into view. Only blocks that start below the
 * fold are hidden, and only from here, so nothing is invisible without JS and
 * nothing already on screen flickers. Played with the Web Animations API so the
 * cards' own hover transitions are left alone.
 */
function initReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const blocks = document.querySelectorAll('.section-tag, .section-title, .section-subtitle, .glass-card, '
    + '.t-card, .example-card, .more-ext-card, .step-item, .faq-item, .badge-strip, .slider');

  const observer = new IntersectionObserver((entries) => {
    // Blocks arriving together, such as a row of cards, follow one another.
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
      observer.unobserve(entry.target);
      entry.target.classList.remove('reveal');
      entry.target.animate(
        [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
        { duration: 500, delay: Math.min(i, 5) * 60, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' }
      );
    });
  }, { rootMargin: '0px 0px -6% 0px' });

  // Measure everything first, then hide, so the browser lays out only once.
  const below = Array.from(blocks).filter((el) => el.getBoundingClientRect().top > innerHeight);
  below.forEach((el) => {
    if (el.parentElement.closest('.reveal')) return; // its parent brings it in
    el.classList.add('reveal');
    observer.observe(el);
  });
}

function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Shows or hides an element through its [hidden] attribute, sliding the content
 * below it instead of making it jump. Safe to call again mid-slide.
 */
function slideToggle(el, show) {
  const visible = !el.hidden && !el._slideClosing;
  if (show === visible) return;

  const shape = () => {
    const s = getComputedStyle(el);
    return { height: `${el.offsetHeight}px`, marginBottom: s.marginBottom, opacity: s.opacity };
  };
  const closed = { height: '0px', marginBottom: '0px', opacity: 0 };
  const from = el.hidden ? closed : shape();

  if (el._slide) el._slide.cancel();
  const finish = () => {
    el._slide = null;
    el._slideClosing = false;
    el.hidden = !show;
    el.inert = false;
    el.style.overflow = '';
  };
  if (reducedMotion()) { finish(); return; }

  el.hidden = false;
  el._slideClosing = !show;
  el.inert = !show; // on its way out, so not focusable
  // Set before measuring: it keeps the children's margins inside the height.
  el.style.overflow = 'hidden';
  el._slide = el.animate([from, show ? shape() : closed], { duration: 260, easing: 'ease-out' });
  el._slide.onfinish = finish;
}

/**
 * Runs update(), which shows and hides cards in a grid, then glides the cards
 * that stayed from their old places to their new ones and fades in the rest.
 */
function glideCards(grid, cards, update) {
  if (reducedMotion()) { update(); return; }

  // Measured against the grid, so a scroll shift does not count as movement.
  const place = (el, origin) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - origin.left, y: r.top - origin.top };
  };
  const before = new Map();
  if (!grid.hidden) {
    const origin = grid.getBoundingClientRect();
    cards.forEach((c) => { if (!c.hidden) before.set(c, place(c, origin)); });
  }
  cards.forEach((c) => { if (c._glide) { c._glide.cancel(); c._glide = null; } });

  update();
  if (grid.hidden) return;

  const origin = grid.getBoundingClientRect();
  const moves = [];
  cards.forEach((c) => {
    if (c.hidden || c.classList.contains('reveal')) return; // initReveal brings those in
    const old = before.get(c);
    if (!old) { moves.push([c, [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }]]); return; }
    const now = place(c, origin);
    const dx = old.x - now.x;
    const dy = old.y - now.y;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    moves.push([c, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }]]);
  });
  moves.forEach(([c, frames]) => {
    c._glide = c.animate(frames, { duration: 300, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' });
  });
}

/**
 * A link to the page you are already on scrolls to the top. Reloading it would
 * replay the entrance animations and clear a half-filled form.
 */
function initSamePageLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download') || link.getAttribute('href').includes('#')) return;
    if (link.href !== location.href.split('#')[0]) return;
    e.preventDefault();
    window.scrollTo({ top: 0 }); // smooth or instant, as the stylesheet sets
  });
}

// Days the Islamic dates run behind the Saudi calendar. Set to 1 in a year the
// moon is sighted a day later in Nigeria.
const MOON_OFFSET = 0;

/**
 * The holiday on a given date, or null. Nothing needs updating each year: the
 * browser's own Islamic calendar gives Ramadan and Eid, and Easter is worked out.
 */
function holidayOn(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const lunar = new Date(date.getFullYear(), date.getMonth(), day - MOON_OFFSET, 12);
  const calendar = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric' });
  let hMonth = 0, hDay = 0;
  if (calendar.resolvedOptions().calendar === 'islamic-umalqura') {
    calendar.formatToParts(lunar).forEach((p) => {
      if (p.type === 'month') hMonth = +p.value;
      if (p.type === 'day') hDay = +p.value;
    });
  }

  if (hMonth === 10 && hDay <= 3) return 'eid';
  if (hMonth === 12 && hDay >= 10 && hDay <= 13) return 'eid';
  if (month === 12 || (month === 1 && day <= 6)) return month === 1 || day === 31 ? 'newyear' : 'christmas';
  if (hMonth === 3 && hDay === 12) return 'maulud';

  // Good Friday to Easter Monday
  const fromEaster = Math.round((new Date(date.getFullYear(), month - 1, day) - easterSunday(date.getFullYear())) / 864e5);
  if (fromEaster === -2) return 'goodfriday';
  if (fromEaster >= -1 && fromEaster <= 1) return 'easter';

  if (hMonth === 9) return 'ramadan';
  if (month === 10 && day >= 25) return 'halloween';
  return null;
}

// Anonymous Gregorian algorithm
function easterSunday(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return new Date(y, Math.floor(f / 31) - 1, (f % 31) + 1);
}

/**
 * Holiday decorations, by the visitor's own date. ?holiday=<name> previews one
 * (names in holiday.js), ?holiday=off hides them.
 */
function initHolidayTheme() {
  const holiday = new URLSearchParams(location.search).get('holiday') || holidayOn(new Date());
  if (!holiday || holiday === 'off') return;

  const script = document.createElement('script');
  script.src = '/assets/holiday.js';
  script.dataset.holiday = holiday;
  document.head.appendChild(script);
}

const WHATSAPP_NUMBER = '2349120925909';

// Opens a new conversation with the page directly in Messenger.
const MESSENGER_LINK = 'https://m.me/Elevven11Studio';

/**
 * Cookies, gated on consent.
 *
 * Nothing on this site needs a cookie to function - the referral code and
 * "Get Started" form progress are already handled per-tab via sessionStorage
 * (see initReferralCapture / initGetStartedForm below), so nothing is lost
 * if a visitor never sees this banner or declines it. Accepting only adds
 * two longer-lived, first-party cookies on top of that: the referral code
 * (so it survives a return visit days later, not just the current tab) and
 * a snapshot of the Get Started form (so a half-filled form survives a
 * closed tab). The consent choice itself is stored in a cookie too, since
 * that's what has to persist to avoid re-asking on every page.
 *
 * Google Analytics runs under Consent Mode v2 on an opt-out basis. Each page's
 * inline gtag snippet grants analytics_storage unless the consent cookie says
 * 'declined', and keeps the advertising signals (ad_storage, ad_user_data,
 * ad_personalization, which Google Signals needs) denied until 'accepted'.
 * The banner is a notice: Decline turns analytics off, Accept adds the
 * advertising signals and this site's own cookies.
 */
const CONSENT_COOKIE = 'e11_consent';
const REFERRAL_COOKIE = 'e11_ref';
const FORM_DATA_COOKIE = 'e11_form_data';
const COOKIE_DAYS = 90;

function setCookie(name, value, days) {
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${days * 86400}; path=/; SameSite=Lax`;
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; max-age=0; path=/; SameSite=Lax`;
}

function hasCookieConsent() {
  return getCookie(CONSENT_COOKIE) === 'accepted';
}

function initCookieConsent() {
  if (getCookie(CONSENT_COOKIE)) return; // already accepted or declined
  if (document.querySelector('.cookie-banner')) return;

  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Cookie notice');
  banner.innerHTML = `
    <p>We use Google Analytics to count visits. Accept also saves your Get Started form and
      referral code. Decline turns analytics off. <a href="/privacy/">Privacy policy</a></p>
    <div class="cookie-banner-actions">
      <button type="button" class="btn btn-secondary" data-cookie-decline>Decline</button>
      <button type="button" class="btn btn-primary" data-cookie-accept>Accept</button>
    </div>
  `;
  document.body.appendChild(banner);

  const dismiss = () => {
    if (reducedMotion()) { banner.remove(); return; }
    banner.classList.add('leaving'); // lets the contact button settle back down
    banner.inert = true;
    banner.animate(
      [{ transform: 'none' }, { transform: 'translateY(110%)' }],
      { duration: 300, easing: 'ease-in', fill: 'forwards' }
    ).onfinish = () => banner.remove();
  };

  banner.querySelector('[data-cookie-accept]').addEventListener('click', () => {
    setCookie(CONSENT_COOKIE, 'accepted', 365);
    dismiss();
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    }

    // Promote whatever this tab already holds in sessionStorage into the
    // new cookies immediately, rather than waiting for the next edit/visit.
    const ref = sessionStorage.getItem('e11_referral_code');
    if (ref) setCookie(REFERRAL_COOKIE, ref, COOKIE_DAYS);
    const form = document.querySelector('.get-started-form');
    if (form) saveFormDataCookie(form);
  });

  banner.querySelector('[data-cookie-decline]').addEventListener('click', () => {
    setCookie(CONSENT_COOKIE, 'declined', 365);
    dismiss();
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    }
  });
}

/**
 * Navbar & Responsive Menu Logic
 */
function initNavbar() {
  const header = document.querySelector('header');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-item a');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  if (hamburger && navLinks) {
    const spans = hamburger.querySelectorAll('span');

    const setMenu = (open) => {
      navLinks.classList.toggle('active', open);
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
      spans[0].style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : 'none';
      spans[1].style.opacity = open ? '0' : '1';
      spans[2].style.transform = open ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
    };

    hamburger.addEventListener('click', (e) => {
      const open = !navLinks.classList.contains('active');
      setMenu(open);
      // The links come before the button in the page, so a keyboard user
      // (detail is 0 for Enter and Space) is taken to the first one.
      if (open && e.detail === 0) navLinks.querySelector('a').focus();
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') setMenu(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenu(false);
        hamburger.focus();
      }
    });

    // The open menu covers the page, so close it when focus moves past it.
    header.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
    });
  }

  const currentSection = window.location.pathname
    .split('/')
    .filter(Boolean)[0] || '';

  navItems.forEach((item) => {
    const itemPath = item.getAttribute('href') || '';
    const itemSection = itemPath
      .split('/')
      .filter(Boolean)[0] || '';
    if (itemSection === currentSection) {
      item.parentElement.classList.add('active');
    } else {
      item.parentElement.classList.remove('active');
    }
  });
}

/**
 * Floating contact speed-dial, bottom-right, on every page. Injected here
 * rather than pasted into ~50 static HTML files, so one change here reaches
 * every page that loads main.js (the client demo pages under examples/ don't
 * load it - they're standalone mockups - so it correctly only shows on the
 * studio's own site). A small "+" toggle expands into two pills - WhatsApp
 * and Get Your Website - rather than linking straight to WhatsApp, since a
 * visitor might prefer either route.
 */
function initContactFab() {
  if (document.querySelector('.fab')) return;

  const whatsappIcon = '<svg viewBox="0 0 32 32" aria-hidden="true">'
    + '<path fill="currentColor" d="M16.001 3C9.107 3 3.5 8.607 3.5 15.5c0 2.42.697 4.68 1.902 6.59L3 29l7.09-2.36A12.44 12.44 0 0 0 16 28c6.894 0 12.5-5.607 12.5-12.5S22.895 3 16.001 3Zm0 22.7c-2.02 0-3.92-.55-5.55-1.51l-.397-.235-4.207 1.4 1.383-4.1-.258-.42a10.19 10.19 0 0 1-1.57-5.335C5.402 9.86 10.163 5.1 16 5.1c5.837 0 10.598 4.76 10.598 10.6 0 5.84-4.761 10.6-10.598 10.6Zm5.86-7.94c-.32-.16-1.9-.938-2.194-1.045-.294-.107-.508-.16-.722.16-.214.32-.83 1.045-1.018 1.26-.187.213-.374.24-.694.08-.32-.16-1.352-.498-2.575-1.588-.952-.849-1.594-1.897-1.782-2.217-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.722-1.74-.99-2.383-.26-.626-.526-.541-.722-.55l-.615-.011c-.213 0-.56.08-.854.4-.294.32-1.121 1.096-1.121 2.674s1.148 3.104 1.308 3.318c.16.213 2.26 3.45 5.474 4.838.765.33 1.362.527 1.828.674.768.244 1.467.21 2.02.128.616-.092 1.9-.777 2.168-1.527.267-.75.267-1.393.187-1.527-.08-.133-.294-.213-.614-.373Z"/>'
    + '</svg>';
  const messengerIcon = '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path fill="currentColor" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8v-6.93h-2.4v-2.87h2.4v-2.19c0-2.39 1.44-3.72 3.62-3.72 1.05 0 2.15.19 2.15.19v2.36h-1.21c-1.19 0-1.56.74-1.56 1.5v1.86h2.66l-.43 2.87h-2.23v6.93c4.56-.93 8-4.96 8-9.8z"/>'
    + '</svg>';
  const contactIcon = '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5l8-5v2z"/>'
    + '</svg>';
  const plusIcon = '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
    + '</svg>';
  const message = 'Hi Elevven11 Studio, I would like to get a website built.';

  const fab = document.createElement('div');
  fab.className = 'fab';
  fab.setAttribute('role', 'region');
  fab.setAttribute('aria-label', 'Quick contact');
  fab.innerHTML = `
    <div class="fab-menu">
      <a class="fab-action fab-action-whatsapp" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}"
        target="_blank" rel="noopener" data-lead-channel="whatsapp-fab" tabindex="-1">${whatsappIcon}<span>WhatsApp</span></a>
      <a class="fab-action fab-action-messenger" href="${MESSENGER_LINK}"
        target="_blank" rel="noopener" data-lead-channel="messenger-fab" tabindex="-1">${messengerIcon}<span>Messenger</span></a>
      <a class="fab-action fab-action-contact" href="/contact/" data-lead-channel="contact-fab" tabindex="-1">${contactIcon}<span>Contact</span></a>
      <a class="fab-action fab-action-website" href="/get-started/" data-lead-channel="website-fab" tabindex="-1">Get Your Website</a>
    </div>
    <button type="button" class="fab-toggle" aria-label="Open contact options" aria-expanded="false">${plusIcon}</button>
  `;
  document.body.appendChild(fab);

  // The hero's own buttons offer the same thing, and on phones the FAB sits
  // on top of them. Keep it out of the way until they scroll off screen.
  const heroButtons = document.querySelector('.hero .btn-group');
  if (heroButtons && 'IntersectionObserver' in window) {
    const r = heroButtons.getBoundingClientRect();
    fab.classList.toggle('fab-hidden', r.top < innerHeight && r.bottom > 0);
    new IntersectionObserver(([entry]) => {
      fab.classList.toggle('fab-hidden', entry.isIntersecting);
    }).observe(heroButtons);
  }

  const toggle = fab.querySelector('.fab-toggle');
  const actions = fab.querySelectorAll('.fab-action');

  function setOpen(open) {
    fab.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    actions.forEach((a) => a.tabIndex = open ? 0 : -1);
  }

  toggle.addEventListener('click', () => setOpen(!fab.classList.contains('open')));
  actions.forEach((a) => a.addEventListener('click', () => setOpen(false)));

  document.addEventListener('click', (e) => {
    if (fab.classList.contains('open') && !fab.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fab.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
}

/**
 * FAQ accordion: animates the open/close of every <details class="faq-item">
 * instead of letting it snap instantly, which is all the browser does on its
 * own. The height is measured and driven with the Web Animations API rather
 * than a CSS max-height transition, since the answer text wraps to a
 * different number of lines per viewport width and per-item, so there's no
 * single max-height that's both tight and always tall enough.
 */
function initFaqAccordions() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  items.forEach((details) => {
    const summary = details.querySelector('summary');
    if (!summary) return;

    let animation = null;
    let isClosing = false;
    let isExpanding = false;

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      if (reduced) { details.open = !details.open; return; }

      details.style.overflow = 'hidden';
      if (isClosing || !details.open) {
        openItem();
      } else if (isExpanding || details.open) {
        shrinkItem();
      }
    });

    function contentHeight() {
      let h = 0;
      Array.from(details.children).forEach((child) => {
        if (child !== summary) h += child.offsetHeight;
      });
      return h;
    }

    function openItem() {
      details.style.height = `${details.offsetHeight}px`;
      details.open = true;
      requestAnimationFrame(() => expandItem());
    }

    function expandItem() {
      isExpanding = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight + contentHeight()}px`;
      if (animation) animation.cancel();
      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 250, easing: 'ease-out' }
      );
      animation.onfinish = () => onAnimationFinish(true);
      animation.oncancel = () => { isExpanding = false; };
    }

    function shrinkItem() {
      isClosing = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight}px`;
      if (animation) animation.cancel();
      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 200, easing: 'ease-out' }
      );
      animation.onfinish = () => onAnimationFinish(false);
      animation.oncancel = () => { isClosing = false; };
    }

    function onAnimationFinish(open) {
      details.open = open;
      animation = null;
      isClosing = false;
      isExpanding = false;
      details.style.height = '';
      details.style.overflow = '';
    }
  });
}

/**
 * Copy-to-clipboard buttons: [data-copy="<selector>"] copies the text
 * content of the matched element and flips the button to a checkmark
 * briefly, so the click has visible confirmation.
 */
function initCopyButtons() {
  const buttons = document.querySelectorAll('[data-copy]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.querySelector(btn.getAttribute('data-copy'));
      const text = target ? target.textContent.trim() : '';
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        // Clipboard API can be unavailable (older browsers, insecure context) -
        // fall back to the old select-and-copy trick via a hidden textarea.
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e2) { /* nothing more to try */ }
        ta.remove();
      }

      btn.classList.add('copied');
      btn.setAttribute('aria-label', 'Copied!');
      clearTimeout(btn._copyResetTimer);
      btn._copyResetTimer = setTimeout(() => {
        btn.classList.remove('copied');
        btn.setAttribute('aria-label', btn.getAttribute('data-copy-label') || 'Copy');
      }, 1800);
    });
  });
}

/**
 * Dark / light theme.
 *
 * Dark is the default and is what :root defines, so "no attribute" means dark.
 * Only an explicit light choice is stored, and the inline guard in <head>
 * re-applies it before first paint.
 *
 * The OS preference is deliberately NOT followed: the brand is dark, and a
 * light-mode visitor arriving to a light site would see a different product to
 * the one in every promo image. They can still switch.
 */
function initThemeToggle() {
  const KEY = 'e11-theme';
  const root = document.documentElement;

  const apply = (theme) => {
    if (theme === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');

    // Keep the browser chrome colour in step with the page.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f1ea' : '#0b0a10');

    document.querySelectorAll('.theme-toggle').forEach((b) => {
      b.setAttribute('aria-label',
        theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    });
  };

  // The new theme spreads out from the button. Browsers without view
  // transitions, and visitors who prefer less motion, get an instant switch.
  let running = null;
  const animate = (btn) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply(current);
      return;
    }
    const box = btn.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${radius}px`);
    root.classList.add('theme-switching');

    const transition = document.startViewTransition(() => apply(current));
    running = transition;
    transition.ready.catch(() => { /* skipped: the theme still changes */ });
    transition.finished.finally(() => {
      // A quick second click starts a new one, which still needs the class.
      if (running === transition) root.classList.remove('theme-switching');
    });
  };

  let current = 'dark';
  try { if (localStorage.getItem(KEY) === 'light') current = 'light'; } catch (e) { /* private mode */ }
  apply(current);

  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      current = current === 'light' ? 'dark' : 'light';
      animate(btn);
      try { localStorage.setItem(KEY, current); } catch (e) { /* nothing to do */ }
    });
  });
}
