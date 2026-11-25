// @ts-nocheck
/* Ported from the static site's vanilla JS (For the people and places you love).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';
import {pageScrollTo} from '~/lib/page-scroll';

export default function initPlaces(dom: DomScope) {
  const {document, window} = dom;
  {
    /* ---- from s40_L9590.js ---- */

    /* For the people and places you love: the film plays while it is on screen, the row scrolls with the arrows,
       and the outdoor camera passes from day into night and back with a wipe */
    (() => {
      const sec = document.getElementById('p-places');
      if (!sec) return;
      const row = sec.querySelector('.pp-pl-row'),
        vid = sec.querySelector('.pl-vid'),
        dn = document.getElementById('pl-dn');
      const night = dn.querySelector('.pl-night'),
        btns = [...sec.querySelectorAll('.pp-pl-btn')];
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      /* arrows: one card at a time */
      const cards = [...row.children];
      const sync = () => {
        const max = row.scrollWidth - row.clientWidth - 2;
        btns[0].disabled = row.scrollLeft < 2;
        btns[1].disabled = row.scrollLeft > max;
      };
      /* page scroll drives the row: the track is as tall as the card plus the sideways distance */
      const trk = document.getElementById('pp-pl-trk');
      let dist = 0,
        top = 0,
        driven = false;
      const lay = () => {
        if (!trk || !trk.offsetParent) return;
        driven = !reduce.matches;
        trk.classList.toggle('is-driven', driven);
        const h = sec.offsetHeight;
        top = Math.max(0, (innerHeight - h) / 2);
        sec.style.setProperty('--pl-top', top + 'px');
        dist = Math.max(0, row.scrollWidth - row.clientWidth);
        trk.style.height = driven ? parseFloat(getComputedStyle(trk).paddingTop) + h + dist + 'px' : '';
        drive();
      };
      const startY = () => trk.getBoundingClientRect().top + scrollY + parseFloat(getComputedStyle(trk).paddingTop) - top;
      function drive() {
        if (!driven || !dist) return;
        const p = Math.min(1, Math.max(0, (scrollY - startY()) / dist));
        row.scrollLeft = p * dist;
      }
      dom.on(window, 'scroll', drive, {
        passive: true
      });
      dom.on(window, 'resize', lay);
      if (dom.ResizeObserver) new dom.ResizeObserver(lay).observe(sec);
      btns.forEach(b => dom.on(b, 'click', () => {
        const d = +b.dataset.d,
          pad = parseFloat(getComputedStyle(row).paddingLeft) || 0,
          x = row.scrollLeft;
        const lefts = cards.map(c => c.offsetLeft - pad - row.offsetLeft);
        let tgt = d > 0 ? lefts.find(l => l > x + 4) : [...lefts].reverse().find(l => l < x - 4);
        if (tgt === undefined) tgt = d > 0 ? row.scrollWidth : 0;
        if (driven) {
          pageScrollTo(startY() + Math.min(dist, Math.max(0, tgt)));
          return;
        }
        row.scrollTo({
          left: tgt,
          behavior: reduce.matches ? 'auto' : 'smooth'
        });
      }));
      dom.on(row, 'scroll', sync, {
        passive: true
      });
      dom.on(window, 'resize', sync);
      /* film: load and play only while visible */
      let dnTl = null,
        dnTimer = 0,
        isNight = false;
      const wipe = toNight => {
        isNight = toNight;
        dn.classList.toggle('is-night', toNight);
        const from = toNight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 0% 0% 0%)',
          to = toNight ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)';
        if (dnTl) dnTl.cancel();
        if (reduce.matches || !night.animate) {
          night.style.clipPath = to;
          return;
        }
        night.style.clipPath = to;
        dnTl = night.animate([{
          clipPath: from
        }, {
          clipPath: to
        }], {
          duration: 1250,
          easing: 'cubic-bezier(.65, 0, .35, 1)'
        });
      };
      const loop = () => {
        dom.clearTimeout(dnTimer);
        dnTimer = dom.setTimeout(() => {
          wipe(!isNight);
          loop();
        }, isNight ? 3200 : 2600);
      };
      const io = new dom.IntersectionObserver(es => es.forEach(e => {
        if (e.target === vid) {
          if (e.isIntersecting) {
            if (!vid.src) vid.src = vid.dataset.src;
            if (!reduce.matches) vid.play().catch(() => {});
          } else vid.pause();
        } else if (e.target === dn) {
          if (e.isIntersecting) loop();else dom.clearTimeout(dnTimer);
        }
      }), {
        threshold: .35
      });
      io.observe(vid);
      io.observe(dn);
      dom.requestAnimationFrame(() => {
        lay();
        sync();
      });
    })();
  }
}
