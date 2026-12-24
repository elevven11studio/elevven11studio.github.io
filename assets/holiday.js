/**
 * Holiday theme. shell.js loads this between 1 December and 6 January only,
 * so it costs nothing the rest of the year and needs no switching on or off.
 *
 *   1 - 30 December         Christmas: coloured lights, snow
 *   31 December - 6 January New Year: gold lights, confetti
 *
 * Preview out of season with ?holiday=christmas or ?holiday=newyear, and see
 * the plain site in season with ?holiday=off (handled in shell.js).
 * Everything added here is positioned out of flow, so no content moves.
 */
(function () {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const preview = new URLSearchParams(location.search).get('holiday');

  const newYear = preview ? preview === 'newyear' : month === 1 || day === 31;

  let greeting = newYear ? 'Happy New Year' : 'Merry Christmas';
  if (!preview && month === 12 && day === 26) greeting = 'Happy Boxing Day';
  if (!preview && month === 12 && day > 26 && day < 31) greeting = 'Happy Holidays';

  function decorate() {
    document.documentElement.setAttribute('data-holiday', newYear ? 'newyear' : 'christmas');

    const navbar = document.querySelector('header .navbar');
    if (navbar) {
      const lights = document.createElement('div');
      lights.className = 'holiday-lights';
      lights.setAttribute('aria-hidden', 'true');
      navbar.parentElement.prepend(lights);
    }

    // Snow or confetti stays in the hero, away from text people came to read.
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const fall = document.createElement('div');
    fall.className = 'holiday-fall';
    fall.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 28; i++) {
      const bit = document.createElement('i');
      const duration = 11 + Math.random() * 10;
      bit.style.left = `${Math.random() * 100}%`;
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
