/**
 * speed-hud/src/view.js
 */
import { onCLS } from 'web-vitals'; // Add this import

document.addEventListener('DOMContentLoaded', () => {
    const hud = document.getElementById('vitals-hud');
    const clsEl = document.getElementById('cls-val'); // Find the new placeholder
    if (!hud) return;

    // Start CLS tracking immediately
    onCLS((metric) => {
        if (clsEl) {
            clsEl.innerText = metric.value.toFixed(3);
            if (metric.value === 0) clsEl.style.color = '#50fa7b';
        }
    }, { reportAllChanges: true });

    // Scroll Logic: Hide at 80vh
    window.addEventListener('scroll', () => {
        window.scrollY > (window.innerHeight * 0.8) 
            ? hud.classList.add('hud-hidden') 
            : hud.classList.remove('hud-hidden');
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

            if (ttfbEl) {
                ttfbEl.innerText = `${ttfb}ms`;
                if (ttfb < 200) ttfbEl.style.color = '#50fa7b';
            }
            
            if (loadEl) {
                loadEl.innerText = `${total.toFixed(2)}s`;
                if (total < 1.5) loadEl.style.color = '#50fa7b';
            }
        }, 100);
    });
});