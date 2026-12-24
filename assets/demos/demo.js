/**
 * Motion for the client demos: blocks fade in as they scroll into view, and
 * figures in a stats strip count up. Skipped for reduced motion. The page is
 * complete without it.
 */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const blocks = document.querySelectorAll('.section-title, .e11-x-rule, .e11-x-card, .e11-sched-row, .e11-feature, '
    + '.e11-faq-item, .e11-quote, .service-card, .info-card, .program-card, .category-card, .listing-card, '
    + '.work-card, .menu-card, .menu-item, .price-item, .track-card, .time-card, .step-card, .class-card, .product, '
    + '.look, .gallery-item, .piece, .t-panel, .t-team > li, .t-steps > li, .t-dates > li, .t-case, .t-plan, .t-vs > div, .t-quotes > figure, .t-bars > li');

  // The tall top margin counts blocks already jumped past, so none stays hidden.
  const show = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      show.unobserve(e.target);
      e.target.classList.remove('d-hide');
      e.target.animate(
        [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay: Math.min(i, 6) * 70, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' }
      );
    });
  }, { rootMargin: '99999px 0px -6% 0px' });

  // Only what starts below the fold, measured before anything is hidden.
  Array.from(blocks)
    .filter((el) => el.getBoundingClientRect().top > innerHeight)
    .forEach((el) => {
      // Not inside a sideways scroller: those cards may never cross the fold.
      if (el.parentElement.closest('.d-hide, [role="region"]')) return;
      el.classList.add('d-hide');
      show.observe(el);
    });

  const count = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      count.unobserve(target);
      const text = target.textContent;
      const [, before, digits, after] = text.match(/^(\D*)([\d,]+)([\s\S]*)$/) || [];
      const end = digits ? Number(digits.replace(/,/g, '')) : 0;
      if (!end) return;
      const start = performance.now();
      (function tick(now) {
        const t = Math.min((now - start) / 1100, 1);
        const n = Math.round(end * (1 - Math.pow(1 - t, 3)));
        target.textContent = t < 1 ? before + (digits.includes(',') ? n.toLocaleString('en') : n) + after : text;
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    });
  }, { threshold: 0.6 });
  // A figure the localiser may rewrite is left alone.
  document.querySelectorAll('.stat .num').forEach((el) => {
    if (!el.closest('[data-intl]') && !el.querySelector('[data-intl]')) count.observe(el);
  });
})();
