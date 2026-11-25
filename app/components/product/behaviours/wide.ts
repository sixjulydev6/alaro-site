// @ts-nocheck
/* Ported from the static site's vanilla JS (See more, miss less).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initWide(dom: DomScope) {
  const {document, window} = dom;
  {
    /* ---- from s41_L9714.js ---- */

    /* See more, miss less: plays on its own while on screen. It opens on alaro's full 110° view, then the view pans left and
       right and tilts up and down across the room, and comes back to the full view, on a loop */
    (() => {
      const ph = document.getElementById('pw-ph');
      if (!ph) return;
      const img = ph.querySelector('.pw-img'),
        reduce = matchMedia('(prefers-reduced-motion: reduce)');
      /* [scale, x, y, hold]: x and y stay within (scale - 1) / 2 so the picture always fills the screen */
      const S = 1.24,
        M = 11,
        FULL = 'alaro <i class="pw-sep"></i><em>110</em>&deg; view';
      const PAN = 'alaro <i class="pw-sep"></i><em>Pan</em>',
        TILT = 'alaro <i class="pw-sep"></i><em>Tilt</em>';
      const STEPS = [[1, 0, 0, 1400, FULL], [S, M, 0, 450, PAN], [S, -M, 0, 450, PAN], [S, 0, M, 450, TILT], [S, 0, -M, 450, TILT], [1, 0, 0, 0, FULL]];
      const MOVE = 1000;
      let timer = 0,
        on = false,
        i = 0,
        shown = '';
      const who = document.getElementById('pw-who');
      const label = html => {
        if (!who || html === shown) return;
        shown = html;
        who.style.opacity = 0;
        dom.setTimeout(() => {
          who.innerHTML = html;
          who.style.opacity = 1;
        }, 180);
      };
      const set = ([s, x, y,, txt]) => {
        img.style.setProperty('--ps', s);
        img.style.setProperty('--px', x + '%');
        img.style.setProperty('--py', y + '%');
        ph.classList.toggle('mv', txt !== FULL);
        label(txt);
      };
      const next = () => {
        if (!on) return;
        const st = STEPS[i];
        set(st);
        i = (i + 1) % STEPS.length;
        timer = dom.setTimeout(next, MOVE + st[3]);
      };
      const start = () => {
        on = true;
        dom.clearTimeout(timer);
        i = 0;
        ph.classList.add('snap');
        set(STEPS[0]);
        void ph.offsetWidth;
        ph.classList.remove('snap');
        if (reduce.matches) return;
        i = 1;
        timer = dom.setTimeout(next, STEPS[0][3]);
      };
      const stop = () => {
        on = false;
        dom.clearTimeout(timer);
      };
      new dom.IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) {
          if (!on) start();
        } else if (e.intersectionRatio === 0) stop();
      }), {
        threshold: [0, .55]
      }).observe(ph);
    })();
  }
}
