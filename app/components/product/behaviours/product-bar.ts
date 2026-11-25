// @ts-nocheck
/* Ported from the static site's vanilla JS (product buy bar contrast).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initProductBar(dom: DomScope) {
  const {document, window} = dom;
  /* the buy pills look at what is behind them (a picture or film counts as dark) and pick light or dark text */
  (() => {
    const pills = [document.getElementById('pp-bar')].filter(Boolean);
    const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    function toneAt(pill) {
      const r = pill.getBoundingClientRect();
      if (!r.width) return null;
      const pts = [[r.left + r.width * .25, r.top + r.height / 2], [r.left + r.width * .75, r.top + r.height / 2]];
      let sum = 0,
        n = 0;
      for (const [x, y] of pts) {
        const els = document.elementsFromPoint(x, y).filter(e => !pills.some(p => p.contains(e)));
        for (const el of els) {
          if (/^(IMG|VIDEO|CANVAS)$/.test(el.tagName) && el.offsetWidth > 80) {
            sum += 0.3;
            n++;
            break;
          }
          const cs = getComputedStyle(el);
          const m = cs.backgroundColor.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
          if (m && (m[4] === undefined || +m[4] > 0.5)) {
            sum += lum(+m[1], +m[2], +m[3]);
            n++;
            break;
          }
          if (cs.backgroundImage && cs.backgroundImage !== 'none') {
            const cols = [...cs.backgroundImage.matchAll(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/g)].filter(c => c[4] === undefined || +c[4] > 0.3);
            if (cols.length) {
              sum += cols.reduce((a, c) => a + lum(+c[1], +c[2], +c[3]), 0) / cols.length;
              n++;
              break;
            }
            if (/url\(/.test(cs.backgroundImage)) {
              sum += 0.5;
              n++;
              break;
            }
          }
        }
      }
      return n ? sum / n : null;
    }
    let raf = 0;
    const run = () => {
      raf = 0;
      pills.forEach(p => {
        const t = toneAt(p);
        if (t === null) return;
        const dark = t < 0.56;
        p.classList.toggle('on-dark', dark);
        p.classList.toggle('on-light', !dark);
      });
    };
    const ask = () => {
      if (!raf) raf = dom.setTimeout(run, 60);
    };
    dom.on(window, 'scroll', ask, {
      passive: true
    });
    dom.on(window, 'resize', ask);
    new dom.MutationObserver(ask).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    dom.setInterval(ask, 1200);
    ask();
  })();
}
