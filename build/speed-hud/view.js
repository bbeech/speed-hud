/******/ (() => { // webpackBootstrap
/*!*******************************!*\
  !*** ./src/speed-hud/view.js ***!
  \*******************************/
/**
 * speed-hud/src/view.js
 */
document.addEventListener('DOMContentLoaded', () => {
  const hud = document.getElementById('vitals-hud');
  if (!hud) return;

  // Scroll Logic: Hide at 80vh
  window.addEventListener('scroll', () => {
    window.scrollY > window.innerHeight * 0.8 ? hud.classList.add('hud-hidden') : hud.classList.remove('hud-hidden');
  });

  // Speed Metrics
  window.addEventListener('load', () => {
    setTimeout(() => {
      const [nav] = performance.getEntriesByType('navigation');
      if (!nav) return;
      const ttfb = Math.round(nav.responseStart - nav.startTime);
      const total = (nav.loadEventEnd - nav.startTime) / 1000;
      const ttfbEl = document.getElementById('ttfb-val');
      const loadEl = document.getElementById('load-val');
      ttfbEl.innerText = `${ttfb}ms`;
      loadEl.innerText = `${total.toFixed(2)}s`;
      if (ttfb < 200) ttfbEl.style.color = '#50fa7b';
      if (total < 1.5) loadEl.style.color = '#50fa7b';
    }, 100);
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map