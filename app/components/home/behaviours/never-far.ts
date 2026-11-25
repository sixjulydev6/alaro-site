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
    /* ---- from s36_L9410.js ---- */

    /* two-way audio: words land one by one as she speaks; while her voice plays, the camera's speaker ripples */
    (() => {
      const sec = document.getElementById('never-far'),
        l = sec && sec.querySelector('.ta-l');
      if (!l) return;
      const t = l.querySelector('.ta-txt'),
        words = t.dataset.t.split(' '),
        wait = ms => new Promise(r => dom.setTimeout(r, ms));
      let seen = false,
        run = 0;
      async function loop() {
        const id = ++run,
          ok = () => id === run && seen && document.documentElement.classList.contains('v2');
        while (ok()) {
          l.dataset.st = 'idle';
          t.innerHTML = '';
          sec.classList.remove('ta-on');
          await wait(700);
          if (!ok()) return;
          t.innerHTML = words.map(w => '<span>' + w + '</span>').join(' '); /* the whole line is laid out, hidden, so nothing shifts */
          const ws = [...t.children];
          l.dataset.st = 'talk';
          sec.classList.add('ta-on');
          await wait(250);
          for (let i = 0; i < ws.length; i++) {
            ws[i].classList.add('on');
            await wait(170 + i % 3 * 30);
            if (!ok()) return;
          }
          await wait(900);
          if (!ok()) return;
          l.dataset.st = 'said';
          await wait(1300);
          sec.classList.remove('ta-on');
          await wait(900);
          if (!ok()) return;
          l.dataset.st = 'out';
          await wait(600);
        }
      }
      new dom.IntersectionObserver(es => es.forEach(e => {
        const was = seen;
        seen = e.isIntersecting;
        if (seen && !was) loop();
        if (!seen) run++;
      }), {
        threshold: 0.35
      }).observe(sec.querySelector('.nf-talk'));
    })();
  }
  {
    /* ---- from s44_L10090.js ---- */

    /* the camera speaks the reminder: the label at the camera follows her words and the left tile's timing */
    (() => {
      const sec = document.getElementById('never-far');
      if (!sec) return;
      const l = sec.querySelector('.ta-l'),
        r = sec.querySelector('.ta-r'),
        src = l && l.querySelector('.ta-txt');
      if (!r || !src) return;
      const say = document.createElement('div');
      say.className = 'ta-say';
      say.setAttribute('aria-hidden', 'true');
      say.dataset.st = 'idle';
      say.innerHTML = '<i class="ta-say-ic"><svg viewBox="0 0 24 24"><path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff"/><path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fill-opacity=".72"/></svg></i><span class="ta-say-t"></span>';
      r.appendChild(say);
      const t = say.querySelector('.ta-say-t');
      const sync = () => {
        say.dataset.st = l.dataset.st || 'idle';
        t.innerHTML = src.innerHTML || src.dataset.t || '';
      };
      sync();
      new dom.MutationObserver(sync).observe(l, {
        attributes: true,
        attributeFilter: ['data-st', 'class'],
        subtree: true,
        childList: true
      });
    })();
  }
}
