// @ts-nocheck
/* Ported from the static site's vanilla JS (Features on film, driven by scroll).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';
import {pageScrollTo} from '~/lib/page-scroll';

export default function initFx(dom: DomScope) {
  setupFx(dom, false);
}

export function initCartFx(dom: DomScope) {
  setupFx(dom, true);
}

function setupFx(dom: DomScope, manual: boolean) {
  const {document, window} = dom;
  {
    /* ---- from s42_L9853.js ---- */

    /* Features on film, driven by scroll: the section pins, and each stretch of scroll is one feature. Its film plays as it
       arrives (the mounts play two), the bar under it fills with the scroll, and a tap on a feature scrolls to it. */
    (() => {
      const sec = document.getElementById('p-fx');
      if (!sec) return;
      const media = document.getElementById('fx-media'),
        items = [...sec.querySelectorAll('.fx-list li')];
      const vids = Object.fromEntries([...media.querySelectorAll('.fx-v')].map(v => [v.dataset.k, v]));
      const ov = k => media.querySelector('.fx-o-' + (k === 'table' || k === 'wall' ? 'mount' : k));
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      const N = items.length;
      let cur = -1,
        part = 0,
        seen = false,
        raf = 0,
        cnt = 0,
        progressElapsed = 0,
        progressStarted = 0;
      const keys = i => items[i].dataset.v.split(',');
      const setProgress = (i, progress) => {
        items[i].querySelector('.fx-bar i').style.setProperty('--pr', Math.min(1, Math.max(0, progress)));
      };
      const pan = media.querySelector('.fx-o-pan'),
        dPan = pan.querySelector('.fx-dot-pan'),
        dTilt = pan.querySelector('.fx-dot-tilt'),
        nums = [...pan.querySelectorAll('.fx-num b')];
      function show(i, p = 0) {
        cur = i;
        part = p;
        if (manual) {
          progressElapsed = 0;
          progressStarted = seen ? performance.now() : 0;
          setProgress(i, 0);
        }
        const ks = keys(i),
          k = ks[p];
        items.forEach((li, j) => li.classList.toggle('on', j === i));
        Object.entries(vids).forEach(([kk, v]) => {
          const on = kk === k;
          v.classList.toggle('on', on);
          if (!on && v.pause) v.pause();
        });
        media.querySelectorAll('.fx-o').forEach(o => {
          if (o !== ov(k)) o.classList.remove('on', 't', 'w');
        });
        const o = ov(k);
        if (o) {
          if (p === 0) {
            o.classList.remove('on');
            void o.offsetWidth;
          }
          o.classList.add('on');
          if (o.classList.contains('fx-o-mount')) {
            o.classList.toggle('t', k === 'table');
            o.classList.toggle('w', k === 'wall');
          }
        }
        if (k === 'pan') cnt = performance.now();
        const v = vids[k];
        if (v.tagName === 'VIDEO') {
          v.preload = 'auto';
          try {
            v.currentTime = 0;
          } catch (e) {}
          if (seen && !reduce.matches) {
            const pr = v.play();
            if (pr) pr.catch(() => {});
          }
        }
        [i - 1, i + 1].forEach(j => {
          if (j >= 0 && j < N) keys(j).forEach(kk => {
            if (vids[kk].tagName === 'VIDEO') vids[kk].preload = 'auto';
          });
        });
      }
      /* the mounts: the table film runs into the wall film; every other film holds on its last frame */
      Object.values(vids).forEach(v => dom.on(v, 'ended', () => {
        if (!v.classList.contains('on')) return;
        if (part + 1 < keys(cur).length) show(cur, part + 1);
      }));
      const run = () => Math.max(1, sec.offsetHeight - innerHeight);
      const top = () => sec.getBoundingClientRect().top + scrollY;
      items.forEach((li, i) => dom.on(li.querySelector('button'), 'click', () => {
        if (manual) {
          show(i, 0);
          return;
        }
        pageScrollTo(top() + run() * (i + .08) / N);
      }));
      function fromScroll() {
        const p = Math.min(.9999, Math.max(0, (scrollY - top()) / run()));
        const i = Math.min(N - 1, Math.floor(p * N));
        if (i !== cur) show(i, 0);
        items.forEach((li, j) => li.querySelector('.fx-bar i').style.setProperty('--pr', j < i ? 1 : j > i ? 0 : (p * N - i).toFixed(4)));
      }
      if (manual) {
        show(0, 0);
      } else {
        dom.on(window, 'scroll', fromScroll, {
          passive: true
        });
        dom.on(window, 'resize', fromScroll);
      }
      function tick(now) {
        raf = 0;
        if (!seen) return;
        if (manual) {
          const v = vids[keys(cur)[part]];
          const duration = v.tagName === 'VIDEO' ? v.duration : Number(v.dataset.dur);
          const progress = v.tagName === 'VIDEO' && Number.isFinite(duration) && duration > 0
            ? v.currentTime / duration
            : duration > 0
              ? (progressElapsed + (progressStarted ? now - progressStarted : 0)) / (duration * 1000)
              : 0;
          setProgress(cur, progress);
        }
        if (keys(cur)[part] === 'pan') {
          const W = media.clientWidth,
            H = media.clientHeight,
            t = (now - cnt) / 1000;
          const a = t * 1.25,
            x = .52 + .24 * Math.cos(a),
            y = .77 + .046 * Math.sin(a);
          const aa = (a % 6.2832 + 6.2832) % 6.2832,
            behind = aa > 4.115 && aa < 5.442; /* passing behind the base */
          Object.assign(dPan.style, {
            left: x * W + 'px',
            top: y * H + 'px',
            visibility: behind ? 'hidden' : 'visible'
          });
          const ta = Math.sin(t * 1.6) * .58,
            cx = .525,
            cy = .385;
          Object.assign(dTilt.style, {
            left: (cx + .26 * Math.cos(ta)) * W + 'px',
            top: (cy + .26 * Math.sin(ta)) * H + 'px'
          });
          const e = Math.min(1, Math.max(0, (t - .4) / 1.6)),
            ee = 1 - Math.pow(1 - e, 3);
          nums.forEach(b => {
            b.textContent = Math.round(+b.dataset.to * ee);
          });
        }
        raf = dom.requestAnimationFrame(tick);
      }
      new dom.IntersectionObserver(es => {
        seen = es[0].isIntersecting;
        if (manual) {
          if (seen) progressStarted = performance.now();
          else if (progressStarted) {
            progressElapsed += performance.now() - progressStarted;
            progressStarted = 0;
          }
        }
        const v = cur >= 0 && vids[keys(cur)[part]];
        if (seen) {
          if (v && v.play && !reduce.matches && v.ended === false && v.paused) {
            const p = v.play();
            if (p) p.catch(() => {});
          }
          if (!raf) raf = dom.requestAnimationFrame(tick);
        } else if (v && v.pause) v.pause();
      }, {
        threshold: .2
      }).observe(media);
      if (!manual) fromScroll();
    })();
  }
}
