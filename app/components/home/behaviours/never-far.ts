// @ts-nocheck
/* Ported from the static site's vanilla JS (Never far from home: two-way talk).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initNeverFar(dom: DomScope) {
  const {document, window} = dom;
  {
    /* ---- from s03_L2703.js ---- */

    (() => {
      const root = document.getElementById('never-far');
      if (!root) return;
      root.querySelectorAll('img[data-from]').forEach(i => {
        const s = document.querySelector('img[data-k="' + i.dataset.from + '"]');
        if (s && s.src) i.src = s.src;
      });
      const $ = s => root.querySelector(s);
      const L = {
          p1: $('.f-p1'),
          app: $('.f-app'),
          done: $('.f-done')
        },
        R = {
          shapes: $('.f-shapes'),
          type: $('.f-type'),
          p2: $('.f-p2'),
          p3: $('.f-p3')
        };
      const btn = $('.nf-btn'),
        cur = $('.nf-cur'),
        qt = $('.qt'),
        ah = $('.ah'),
        am = $('.am'),
        door = $('[data-c="door"]');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      const Q = 'Did Ava get home?';
      let run = 0,
        visible = false,
        shownL = L.p1,
        shownR = R.shapes;
      const wait = (ms, r) => new Promise((res, rej) => dom.setTimeout(() => r === run && visible ? res() : rej('stale'), ms));
      function show(tile, face) {
        const cur = tile === 'L' ? shownL : shownR;
        if (cur === face) return;
        face.classList.remove('on', 'was');
        face.classList.add('snap');
        void face.offsetWidth;
        face.classList.remove('snap');
        cur.classList.remove('on');
        cur.classList.add('was');
        face.classList.add('on');
        dom.setTimeout(() => {
          if (!cur.classList.contains('on')) cur.classList.remove('was');
        }, 1050);
        if (tile === 'L') shownL = face;else shownR = face;
      }
      function resetApp() {
        L.app.classList.remove('answer');
        qt.textContent = '';
        ah.textContent = '0';
        am.textContent = '00';
        door.classList.remove('sel');
      }
      async function loop() {
        const r = ++run;
        try {
          for (;;) {
            /* 1 the photo, and the Ask alaro button gets a tap */
            resetApp();
            btn.classList.remove('hot', 'tap');
            cur.classList.remove('in');
            show('L', L.p1);
            show('R', R.shapes);
            {
              const t = R.shapes.getBoundingClientRect(),
                b = btn.getBoundingClientRect(),
                cw = cur.getBoundingClientRect().width || 40;
              R.shapes.style.setProperty('--cx0', t.width * 0.82 + 'px');
              R.shapes.style.setProperty('--cy0', t.height + 12 + 'px');
              R.shapes.style.setProperty('--cx1', b.left - t.left + b.width * 0.66 - cw * 0.23 + 'px');
              R.shapes.style.setProperty('--cy1', b.top - t.top + b.height * 0.52 - cw * 0.13 + 'px');
            }
            await wait(900, r);
            cur.classList.add('in');
            await wait(1150, r);
            btn.classList.add('hot');
            await wait(350, r);
            btn.classList.add('tap');
            await wait(160, r);
            btn.classList.remove('tap');
            await wait(450, r);
            /* 2 the question goes in while the line sets big */
            show('L', L.app);
            show('R', R.type);
            await wait(700, r);
            door.classList.add('sel');
            await wait(300, r);
            for (let n = 1; n <= Q.length; n++) {
              qt.textContent = Q.slice(0, n);
              await wait(55, r);
            }
            await wait(1500, r);
            /* 3 the answer comes back, counted up, and the moment itself */
            L.app.classList.add('answer');
            show('R', R.p2);
            const t0 = performance.now();
            await new Promise(res => {
              const step = now => {
                if (r !== run) return res();
                const p = Math.min(1, (now - t0) / 1100),
                  e = 1 - Math.pow(1 - p, 3),
                  m = Math.round(e * 222);
                ah.textContent = String(Math.floor(m / 60));
                am.textContent = String(m % 60).padStart(2, '0');
                p < 1 ? dom.requestAnimationFrame(step) : res();
              };
              dom.requestAnimationFrame(step);
            });
            await wait(2400, r);
            /* 4 saved, with a warm photo to close */
            show('L', L.done);
            show('R', R.p3);
            await wait(3600, r);
          }
        } catch (e) {
          if (e !== 'stale') throw e;
        }
      }
      function settleStatic() {
        run++;
        resetApp();
        L.app.classList.add('answer');
        qt.textContent = Q;
        ah.textContent = '3';
        am.textContent = '42';
        door.classList.add('sel');
        [shownL, shownR].forEach(f => f.classList.remove('on'));
        L.app.classList.add('on');
        R.type.classList.add('on');
        shownL = L.app;
        shownR = R.type;
      }
      new dom.IntersectionObserver(([e]) => {
        const was = visible;
        visible = e.isIntersecting;
        if (reduce.matches) {
          settleStatic();
          return;
        }
        if (visible && !was) loop();else if (!visible) run++;
      }, {
        threshold: 0.25
      }).observe($('.nf-stage'));
      dom.on(document, 'visibilitychange', () => {
        if (document.hidden) run++;else if (visible && !reduce.matches) loop();
      });
    })();
  }
  {
    /* Quietly there, always noticing: the camera in the corner ripples; on the right the moment is highlighted, then kept as a note */
    (() => {
      const sec = document.getElementById('never-far'),
        box = sec && sec.querySelector('.nf-kept');
      if (!box) return;
      const L = box.querySelector('.nk-l'),
        R = box.querySelector('.nk-r'),
        lens = box.querySelector('.nk-lens'),
        ring = box.querySelector('.nk-ring');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      /* where a box inside an object-fit: cover image lands, in px (images are centred: object-position 50% 50%) */
      const cover = (el, [iw, ih], b) => {
        const W = el.clientWidth,
          H = el.clientHeight,
          s = Math.max(W / iw, H / ih),
          dw = iw * s,
          dh = ih * s,
          ox = (W - dw) / 2,
          oy = (H - dh) / 2;
        return {x: ox + b[0] * dw, y: oy + b[1] * dh, w: (b[2] - b[0]) * dw, h: (b[3] - b[1]) * dh};
      };
      const place = () => {
        const l = cover(L, [1086, 1448], [638 / 1086, 684 / 1448, 678 / 1086, 684 / 1448]);
        lens.style.setProperty('--lx', l.x + 'px');
        lens.style.setProperty('--ly', l.y + 'px');
        lens.style.setProperty('--lr', Math.max(10, l.w) + 'px');
        const r = cover(R, [1500, 996], [0.42, 0.16, 0.67, 0.66]);
        Object.assign(ring.style, {left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px'});
      };
      place();
      new dom.ResizeObserver(place).observe(box);
      let run = 0,
        seen = false;
      const wait = ms => new Promise(r => dom.setTimeout(r, ms));
      async function loop() {
        const id = ++run,
          ok = () => id === run && seen;
        while (ok()) {
          box.dataset.st = 'idle';
          await wait(700);
          if (!ok()) return;
          box.dataset.st = 'ring';
          await wait(1600);
          if (!ok()) return;
          box.dataset.st = 'done';
          await wait(7200);
        }
      }
      new dom.IntersectionObserver(es => es.forEach(e => {
        const was = seen;
        seen = e.isIntersecting;
        if (reduce.matches) {
          box.dataset.st = 'done';
          return;
        }
        if (seen && !was) loop();
        if (!seen) run++;
      }), {
        threshold: 0.35
      }).observe(box);
    })();
  }
}
