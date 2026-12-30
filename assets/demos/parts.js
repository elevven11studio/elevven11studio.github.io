/**
 * The working tools in the client demos (examples/*): bookings, price
 * calculators, tracking, timetables, menus and countdowns. Each one is a
 * [data-tool] block already complete in the HTML; this file makes it respond.
 *
 * Static on purpose, like store-cart.js: a finished form opens WhatsApp with the
 * details written out. The demos leave the number empty so wa.me lets the visitor
 * pick any chat; a real site puts its number after wa.me/.
 */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Nigerian businesses keep Lagos time (UTC+1); the overseas version keeps the visitor's.
  function clock() {
    const d = new Date();
    return window.E11Intl ? d : new Date(d.getTime() + (60 + d.getTimezoneOffset()) * 60000);
  }
  const hour = (h) => (h % 24 === 0 ? 'midnight' : h === 12 ? 'noon' : h < 12 ? h + 'am' : h - 12 + 'pm');
  const send = (lines) => window.open('https://wa.me/?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  const text = (el) => el.textContent.trim().replace(/\s+/g, ' ');

  /* ---- open now ---- */
  function openNow() {
    $$('[data-open]').forEach((el) => {
      const hours = {};
      el.dataset.open.split(';').forEach((part) => {
        const [days, span] = part.split(' ');
        const [from, to] = days.split('-').map(Number);
        for (let d = from; d <= (to === undefined ? from : to); d++) hours[d] = span.split('-').map(Number);
      });
      const now = clock();
      const h = now.getHours() + now.getMinutes() / 60;
      const today = hours[now.getDay()];
      const isOpen = !!today && h >= today[0] && h < today[1];
      el.classList.toggle('yes', isOpen);
      if (isOpen) {
        el.textContent = today[1] - today[0] === 24 ? 'Open 24 hours' : 'Open until ' + hour(today[1]);
        return;
      }
      for (let i = today && h < today[0] ? 0 : 1; i < 8; i++) {
        const d = (now.getDay() + i) % 7;
        if (hours[d]) {
          el.textContent = 'Opens ' + (i ? DAYS[d].slice(0, 3) + ' ' : '') + hour(hours[d][0]);
          return;
        }
      }
    });
  }

  /* ---- tools ---- */
  const tools = {
    book(form) {
      const day = form.elements.Day;
      const slots = $$('.t-slots input', form);
      // Some times are taken, and which ones depends on the day.
      function taken() {
        const d = day ? day.selectedIndex : 1;
        slots.forEach((s, i) => {
          s.disabled = i === (d * 2 + 1) % slots.length || i === (d + 4) % slots.length;
          if (s.disabled) s.checked = false;
        });
      }
      if (slots.length) {
        taken();
        if (day) day.addEventListener('change', taken);
      }
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const err = $('.t-err', form);
        const picked = slots.find((s) => s.checked);
        if (slots.length && !picked) {
          err.textContent = 'Pick a time first.';
          slots.find((s) => !s.disabled).focus();
          return;
        }
        err.textContent = '';
        const lines = [form.dataset.intro, ''];
        $$('.t-fields > label', form).forEach((l) => {
          const f = $('select, input', l);
          if (f.value) lines.push(text($('.t-lab', l)) + ': ' + f.value);
        });
        if (picked) lines.push('Time: ' + picked.value);
        send(lines);
      });
    },

    // Quote, stay and order share one sum: chosen prices x quantity + extras.
    calc(form) {
      const out = $('output', form);
      const note = $('.t-note', form);
      const usd = () => window.E11Intl && form.dataset.usd;
      const price = (el) => Number(usd() ? el.dataset.u : el.dataset.p);
      const money = (n) => (usd() ? '$' : '₦') + Math.round(n).toLocaleString('en');
      let lines;
      function sum() {
        lines = [];
        const mult = $('[data-mult]', form);
        const times = mult ? Number(mult.value) : 1;
        let total = 0;
        $$('[data-base]', form).forEach((el) => {
          const on = el.tagName === 'OPTION' ? el.selected : el.checked;
          if (!on) return;
          total += price(el) * times;
          lines.push(el.dataset.base + (mult ? ' x ' + times : ''));
        });
        $$('[data-each]', form).forEach((el) => {
          if (!Number(el.value)) return;
          total += price(el) * el.value;
          lines.push(el.dataset.each + ' x ' + el.value);
        });
        const [from, pct] = (form.dataset.off || '').split(',').map(Number);
        const off = from && times >= from;
        if (off) total *= 1 - pct / 100;
        $$('[data-add]:checked', form).forEach((el) => {
          total += price(el);
          lines.push(el.dataset.add);
        });
        out.textContent = money(total);
        if (note && from) note.textContent = off ? pct + '% off is included.' : 'Stay ' + from + ' nights and save ' + pct + '%.';
        lines.push('Total: ' + money(total));
        return total;
      }
      form.addEventListener('input', sum);
      form.addEventListener('change', sum);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!sum()) { out.focus(); return; }
        // Where the page has a full booking form, the choice travels there.
        const next = $('.wa-form');
        if (!next) { send([form.dataset.intro, ''].concat(lines)); return; }
        let label = $('.t-carry', next);
        if (!label) {
          label = document.createElement('label');
          label.className = 'full t-carry';
          label.append('Your choice', Object.assign(document.createElement('input'), { readOnly: true }));
          next.prepend(label);
        }
        $('input', label).value = lines.join(', ');
        next.closest('section').scrollIntoView();
        $('input, select', next.querySelector('label:not(.t-carry)')).focus({ preventScroll: true });
      });
      document.addEventListener('e11:intl', sum);
      sum();
    },

    ask(el) {
      const ans = $('.t-ans', el);
      const buttons = $$('.t-qs button', el);
      function pick(b) {
        buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
        $('strong', ans).textContent = (window.E11Intl && b.dataset.ai) || b.dataset.a;
        $('p', ans).textContent = b.dataset.n;
        ans.classList.remove('swap');
        void ans.offsetWidth;
        ans.classList.add('swap');
      }
      buttons.forEach((b) => b.addEventListener('click', () => pick(b)));
    },

    tabs(el) {
      const tabs = $$('[role="tab"]', el);
      function pick(t) {
        tabs.forEach((x) => {
          x.setAttribute('aria-selected', x === t);
          x.tabIndex = x === t ? 0 : -1;
          document.getElementById(x.getAttribute('aria-controls')).hidden = x !== t;
        });
      }
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => pick(t));
        t.addEventListener('keydown', (e) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          const n = tabs[(i + step + tabs.length) % tabs.length];
          pick(n);
          n.focus();
        });
      });
      $('[role="tablist"]', el).hidden = false;
      pick(tabs[0]);
    },

    week(el) {
      const today = DAYS[clock().getDay()].slice(0, 3);
      $$('.t-day', el).forEach((d) => d.classList.toggle('today', d.dataset.day === today));
      const go = $('.t-send .btn', el);
      const msg = $('.t-err', el);
      const picked = () => $$('[aria-pressed="true"]', el);
      el.addEventListener('click', (e) => {
        const b = e.target.closest('.t-day button');
        if (!b) return;
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        const n = picked().length;
        msg.textContent = n ? n + (n > 1 ? ' classes' : ' class') + ' picked' : '';
      });
      go.addEventListener('click', () => {
        if (!picked().length) { msg.textContent = 'Tap a class to pick it.'; return; }
        send([el.dataset.intro, ''].concat(picked().map((b) => b.closest('.t-day').dataset.day + ' ' + text($('b', b)) + ', ' + text($('.nm', b)))));
      });
    },

    track(form) {
      const input = $('input', form);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const ok = input.value.trim().toUpperCase() === form.dataset.id;
        $('.t-err', form).textContent = ok ? 'Updated just now.' : 'No shipment with that number. Try ' + form.dataset.id + '.';
        $('.t-route', form).classList.toggle('is-out', !ok);
      });
    },

    next(el) {
      const rows = $$('.t-times li', el);
      const at = (li) => {
        const [d, h, m] = li.dataset.at.split(',').map(Number);
        const now = clock();
        const t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ((d - now.getDay() + 7) % 7), h, m);
        if (t <= now) t.setDate(t.getDate() + 7);
        return t;
      };
      countdown(el, () => {
        const first = rows.map((li) => [at(li), li]).sort((a, b) => a[0] - b[0])[0];
        rows.forEach((li) => li.classList.toggle('next', li === first[1]));
        $('.t-what', el).textContent = text($('span', first[1]));
        return first[0];
      });
    },

    drop(el) {
      countdown(el, () => {
        const [d, h, m] = el.dataset.at.split(',').map(Number);
        const now = clock();
        const t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ((d - now.getDay() + 7) % 7), h, m);
        if (t <= now) t.setDate(t.getDate() + 7);
        return t;
      });
      $('.btn', el).addEventListener('click', () => send([el.dataset.intro]));
    },

    days(el) {
      $$('[data-date]', el).forEach((n) => {
        const now = clock();
        const [m, d] = n.dataset.date.split('-').map(Number);
        const t = new Date(now.getFullYear(), m - 1, d);
        if (t < now) t.setFullYear(t.getFullYear() + 1);
        n.textContent = Math.ceil((t - now) / 864e5);
      });
    },

    give(form) {
      const say = $('.t-big', form);
      function show() {
        const a = $('[name="amount"]:checked', form);
        const often = $('[name="often"]:checked', form).value;
        say.textContent = text(a.parentElement) + (often === 'monthly' ? ' a month' : '') + ' covers ' + a.dataset.what + '.';
      }
      form.addEventListener('change', show);
      document.addEventListener('e11:intl', show);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        send([form.dataset.intro, '', say.textContent]);
      });
      show();
    },

    size(form) {
      // Bust, waist and hips in centimetres for UK 6 to 18. Overseas: inches in, US sizes out.
      const chart = [[6, 82, 64, 90], [8, 86, 68, 94], [10, 90, 72, 98], [12, 95, 77, 103], [14, 100, 82, 108], [16, 106, 88, 114], [18, 112, 94, 120]];
      function show() {
        const us = window.E11Intl;
        const v = $$('input', form).map((i) => Number(i.value) * (us ? 2.54 : 1));
        const fit = chart.find((r) => v.every((n, i) => n <= r[i + 1]));
        $('output', form).textContent = !fit ? 'Made to measure' : us ? 'US ' + (fit[0] - 4) : 'UK ' + fit[0];
      }
      form.addEventListener('input', show);
      document.addEventListener('e11:intl', show);
      form.addEventListener('submit', (e) => e.preventDefault());
      show();
    },

    wed(form) {
      const input = $('input', form);
      const err = $('.t-err', form);
      const day = (d) => d.toLocaleDateString(window.E11Intl ? 'en-US' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      const far = new Date();
      far.setMonth(far.getMonth() + 9);
      const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      input.value = iso(far);
      function show() {
        if (!input.value) return;
        const w = new Date(input.value + 'T12:00');
        $$('[data-before]', form).forEach((n) => {
          const d = new Date(w);
          d.setDate(d.getDate() - Number(n.dataset.before));
          n.textContent = day(d);
        });
        const left = (w - new Date()) / 864e5;
        err.textContent = left < 56 ? 'That is close. Message us before you do anything else.' : left < 180 ? 'Tight, but we can do it with a shorter timeline.' : '';
      }
      form.addEventListener('input', show);
      document.addEventListener('e11:intl', show);
      form.addEventListener('submit', (e) => e.preventDefault());
      show();
    },

    paint(form) {
      function show() {
        const v = (n) => Number(form.elements[n].value) || 0;
        if (window.E11Intl) {
          // Feet in, gallons out: about 400 square feet to the gallon.
          const gal = Math.ceil((2 * (v('long') + v('wide')) * v('high') * 0.9 * v('coats')) / 400);
          $('output', form).textContent = gal + (gal === 1 ? ' gallon' : ' gallons');
          $('.t-note', form).textContent = [gal >= 5 && Math.floor(gal / 5) + ' x 5 gal', gal % 5 && (gal % 5) + ' x 1 gal'].filter(Boolean).join(' and ');
          return;
        }
        // About 10 square metres to the litre, less 10% for doors and windows.
        const litres = Math.ceil((2 * (v('long') + v('wide')) * v('high') * 0.9 * v('coats')) / 10);
        $('output', form).textContent = litres + ' litres';
        const big = Math.floor(litres / 20);
        const small = Math.ceil((litres - big * 20) / 4);
        $('.t-note', form).textContent = [big && big + ' x 20 L', small && small + ' x 4 L'].filter(Boolean).join(' and ');
      }
      form.addEventListener('input', show);
      document.addEventListener('e11:intl', show);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        send([form.dataset.intro, '', $('output', form).textContent + ': ' + $('.t-note', form).textContent]);
      });
      show();
    },

    find(form) {
      const homes = $$('[data-type]');
      function show() {
        const f = form.elements;
        let n = 0;
        homes.forEach((h) => {
          const d = h.dataset;
          const ok = (!f.type.value || d.type === f.type.value) && (!f.deal.value || d.deal === f.deal.value);
          h.classList.toggle('is-out', !ok);
          n += ok;
        });
        $('output', form).textContent = n ? n + (n === 1 ? ' property' : ' properties') + ' on this page' : 'Nothing right now. Message us and we will look.';
      }
      form.addEventListener('change', show);
      form.addEventListener('submit', (e) => e.preventDefault());
      show();
    },

    gallery(bar) {
      const items = $$('button.gallery-item');
      const shown = () => items.filter((i) => !i.classList.contains('is-out'));
      bar.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        $$('button', bar).forEach((x) => x.setAttribute('aria-pressed', x === b));
        items.forEach((i) => i.classList.toggle('is-out', !!b.value && i.dataset.cat !== b.value));
      });
      const view = document.createElement('dialog');
      view.className = 't-view';
      view.setAttribute('aria-label', 'Photo');
      view.innerHTML = '<img alt=""><div><button type="button">Previous</button><button type="button">Close</button><button type="button">Next</button></div>';
      document.body.append(view);
      let at = 0;
      const show = (n) => {
        const list = shown();
        at = (n + list.length) % list.length;
        const img = $('img', view);
        img.src = list[at].style.getPropertyValue('--tile').replace(/^url\(['"]?|['"]?\)$/g, '');
        img.alt = list[at].dataset.cat;
      };
      items.forEach((i) => i.addEventListener('click', () => { show(shown().indexOf(i)); view.showModal(); }));
      const [prev, close, next] = $$('button', view);
      prev.addEventListener('click', () => show(at - 1));
      next.addEventListener('click', () => show(at + 1));
      close.addEventListener('click', () => view.close());
      view.addEventListener('click', (e) => { if (e.target === view) view.close(); });
      view.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') show(at - 1);
        if (e.key === 'ArrowRight') show(at + 1);
      });
    },
  };

  function countdown(el, target) {
    const [d, h, m] = $$('.t-count b', el);
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      const left = Math.max(0, target() - clock()) / 60000;
      d.textContent = Math.floor(left / 1440);
      h.textContent = pad(Math.floor(left / 60) % 24);
      m.textContent = pad(Math.floor(left) % 60);
    }
    tick();
    setInterval(tick, 20000);
    document.addEventListener('e11:intl', tick);
  }

  // Minus and plus beside a quantity.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.t-qty button');
    if (!b) return;
    const input = $('input', b.parentElement);
    input.value = Math.min(+input.max, Math.max(+input.min, +input.value + +b.value));
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });

  openNow();
  document.addEventListener('e11:intl', openNow);
  $$('[data-tool]').forEach((el) => tools[el.dataset.tool](el));
})();
