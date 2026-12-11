// @ts-nocheck
/* Ported from the static site's vanilla JS (floating price pill: shows past the hero, reads what is behind it).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initV2Bar(dom: DomScope) {
  const {document, window} = dom;
  (() => {
    const bar = document.getElementById('v2bar');
    if (!bar) return;
    const html = document.documentElement;
    let hasScrolledPastHero = false;
    /* it slides up once you are past the hero, and steps aside over the footer */
    const show = () => {
      const fr = window.__footTop ? window.__footTop() : 1e9; /* the footer publishes where it is (Footer component) */
      const pastHero = scrollY > innerHeight * .6;
      hasScrolledPastHero ||= pastHero;
      const returningToTop = bar.classList.contains('v2bar-return-to-top') && hasScrolledPastHero;
      bar.classList.toggle('show', html.classList.contains('v2') && (pastHero || returningToTop) && fr > innerHeight - 40);
    };
    /* it reads what is behind it: light text over dark sections and photos, dark text over light ones */
    const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    function tone() {
      const r = bar.getBoundingClientRect();
      if (!r.width) return;
      let sum = 0,
        n = 0;
      for (const fx of [.2, .8]) {
        const els = document.elementsFromPoint(r.left + r.width * fx, r.top + r.height / 2).filter(e => !bar.contains(e));
        for (const el of els) {
          if (/^(IMG|VIDEO|CANVAS)$/.test(el.tagName) && el.offsetWidth > 80) {
            sum += .3;
            n++;
            break;
          }
          const cs = getComputedStyle(el),
            m = cs.backgroundColor.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
          if (m && (m[4] === undefined || +m[4] > .5)) {
            sum += lum(+m[1], +m[2], +m[3]);
            n++;
            break;
          }
          if (cs.backgroundImage && cs.backgroundImage !== 'none') {
            const cols = [...cs.backgroundImage.matchAll(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/g)];
            if (cols.length) {
              sum += cols.reduce((a, c) => a + lum(+c[1], +c[2], +c[3]), 0) / cols.length;
              n++;
              break;
            }
          }
        }
      }
      if (n) bar.classList.toggle('on-dark', sum / n < .56);
    }
    let t = 0;
    const ask = () => {
      show();
      if (!t) t = dom.setTimeout(() => {
        t = 0;
        tone();
      }, 60);
    };
    dom.on(window, 'scroll', ask, {
      passive: true
    });
    dom.on(window, 'resize', ask);
    dom.on(window, 'alaro-variation', ask);
    ask();
  })();
  {
    /* ---- shared/site-chrome.js: floating price pill contrast ---- */
    /* Floating price pill (homepage #v2bar, and #bar on the other pages): its text always contrasts with what is behind it.
       The colour is read from what is actually under the price text, including the real pixels of photos and videos
       (a light photo now counts as light), and each state gets enough tint behind the text to stay readable while it changes. */
    (() => {
      const bars = [...document.querySelectorAll('#v2bar, #bar.bar')];
      if (!bars.length) return;
      const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      const cv = document.createElement('canvas'),
        cx = cv.getContext('2d', {
          willReadFrequently: true
        });
      /* average brightness of the part of a photo or video that sits under the point, honouring object-fit: cover */
      const pix = (el, x, y) => {
        try {
          const nw = el.naturalWidth || el.videoWidth || el.width,
            nh = el.naturalHeight || el.videoHeight || el.height;
          if (!nw || !nh) return null;
          const r = el.getBoundingClientRect(),
            fit = getComputedStyle(el).objectFit,
            pos = (getComputedStyle(el).objectPosition || '50% 50%').split(' ').map(v => /%$/.test(v) ? parseFloat(v) / 100 : .5);
          let s = fit === 'contain' ? Math.min(r.width / nw, r.height / nh) : fit === 'fill' ? 0 : Math.max(r.width / nw, r.height / nh);
          let ix, iy;
          if (!s) {
            ix = (x - r.left) / r.width * nw;
            iy = (y - r.top) / r.height * nh;
            s = r.width / nw;
          } else {
            const dw = nw * s,
              dh = nh * s,
              ox = r.left + (r.width - dw) * (pos[0] ?? .5),
              oy = r.top + (r.height - dh) * (pos[1] ?? .5);
            ix = (x - ox) / s;
            iy = (y - oy) / s;
          }
          const k = Math.max(2, 24 / s);
          cv.width = cv.height = 6;
          cx.drawImage(el, ix - k / 2, iy - k / 2, k, k, 0, 0, 6, 6);
          const d = cx.getImageData(0, 0, 6, 6).data;
          let t = 0;
          for (let i = 0; i < d.length; i += 4) t += lum(d[i], d[i + 1], d[i + 2]);
          return t / (d.length / 4);
        } catch (e) {
          return null;
        }
      };
      const under = (bar, x, y) => {
        for (const el of document.elementsFromPoint(x, y)) {
          if (bar.contains(el)) continue;
          if (/^(IMG|VIDEO|CANVAS)$/.test(el.tagName) && el.offsetWidth > 80) {
            const v = pix(el, x, y);
            return v == null ? .3 : v;
          }
          const cs = getComputedStyle(el),
            m = cs.backgroundColor.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
          if (m && (m[4] === undefined || +m[4] > .5)) return lum(+m[1], +m[2], +m[3]);
          if (cs.backgroundImage && cs.backgroundImage !== 'none') {
            const cols = [...cs.backgroundImage.matchAll(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/g)];
            if (cols.length) return cols.reduce((a, c) => a + lum(+c[1], +c[2], +c[3]), 0) / cols.length;
          }
        }
        return 1;
      };
      let busy = false;
      const apply = bar => {
        if (busy) return;
        const p = bar.querySelector('.v2b-price, .bar-price');
        const r = (p && p.offsetWidth ? p : bar).getBoundingClientRect();
        if (!r.width || getComputedStyle(bar).visibility === 'hidden') return;
        const ys = r.top + r.height / 2,
          v = [.1, .5, .9].map(f => under(bar, r.left + r.width * f, ys)),
          dark = v.reduce((a, b) => a + b, 0) / v.length < .56;
        busy = true;
        bar.classList.toggle('on-dark', dark);
        if (bar.id === 'bar') bar.classList.toggle('on-light', !dark);
        busy = false;
      };
      /* the pages still run their own check; this one has the last word, straight after, so the colour never flickers */
      bars.forEach(b => new dom.MutationObserver(() => apply(b)).observe(b, {
        attributes: true,
        attributeFilter: ['class']
      }));
      let t = 0;
      const ask = () => {
        if (!t) t = dom.setTimeout(() => {
          t = 0;
          bars.forEach(apply);
        }, 90);
      };
      dom.on(window, 'scroll', ask, {
        passive: true
      });
      dom.on(window, 'resize', ask);
      dom.setInterval(ask, 1000);
      ask();
    })();
  }
}
