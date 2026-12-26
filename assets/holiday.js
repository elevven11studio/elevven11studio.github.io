/**
 * Holiday theme. shell.js works out the date and loads this in season only, so
 * it costs nothing the rest of the year and needs no switching on or off.
 *
 * Preview any of the names below with ?holiday=eid and so on, and see the plain
 * site in season with ?holiday=off (handled in shell.js).
 * Everything added here is positioned out of flow, so no content moves.
 */
(function () {
  // name: [look in holiday.css, greeting on the homepage]
  const HOLIDAYS = {
    christmas: ['christmas', 'Merry Christmas'],
    newyear: ['newyear', 'Happy New Year'],
    ramadan: ['ramadan', 'Ramadan Mubarak'],
    eid: ['eid', 'Eid Mubarak'],
    maulud: ['eid', 'Happy Eid-ul-Maulud'],
    goodfriday: ['easter', 'Blessed Good Friday'],
    easter: ['easter', 'Happy Easter'],
    halloween: ['halloween', 'Happy Halloween'],
  };
  const holiday = HOLIDAYS[document.currentScript.dataset.holiday];
  if (!holiday) return;

  let [look, greeting] = holiday;
  const now = new Date();
  if (look === 'christmas' && now.getMonth() === 11 && !location.search.includes('holiday=')) {
    if (now.getDate() === 26) greeting = 'Happy Boxing Day';
    if (now.getDate() > 26) greeting = 'Happy Holidays';
  }

  function decorate() {
    document.documentElement.setAttribute('data-holiday', look);

    const navbar = document.querySelector('header .navbar');
    if (navbar) {
      const lights = document.createElement('div');
      lights.className = 'holiday-lights';
      lights.setAttribute('aria-hidden', 'true');
      navbar.parentElement.prepend(lights);
    }

    // The moving bits stay in the hero, away from text people came to read.
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const fall = document.createElement('div');
    fall.className = 'holiday-fall';
    fall.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 28; i++) {
      const bit = document.createElement('i');
      const duration = 11 + Math.random() * 10;
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.setProperty('--y', `${Math.random() * 100}%`);
      bit.style.setProperty('--size', `${3 + Math.random() * 4}px`);
      bit.style.setProperty('--drift', `${Math.random() * 80 - 40}px`);
      bit.style.animationDuration = `${duration}s`;
      bit.style.animationDelay = `${-Math.random() * duration}s`; // start mid-fall
      fall.appendChild(bit);
    }
    hero.prepend(fall);

    if (location.pathname === '/' || location.pathname === '/index.html') {
      const note = document.createElement('p');
      note.className = 'holiday-greeting';
      note.textContent = greeting;
      hero.appendChild(note);
    }
  }

  // Wait for the stylesheet, so nothing shows unstyled.
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/assets/holiday.css';
  css.onload = decorate;
  document.head.appendChild(css);
})();
