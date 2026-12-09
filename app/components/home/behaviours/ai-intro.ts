// @ts-nocheck
/* Ported from the static site's vanilla JS (AI intro: tabs, typed questions and tile films).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initAiIntro(dom: DomScope) {
  const {document, window} = dom;
  {
    /* ---- from s26_L8405.js ---- */

    (() => {
      const sec = document.getElementById('ai-intro');
      if (!sec) return;
      const mobile = window.matchMedia('(max-width: 760px)'),
        reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const card = sec.querySelector('.aii-card');
      let revealRaf = 0;
      const updateReveal = () => {
        revealRaf = 0;
        if (!mobile.matches || reduceMotion.matches) {
          card && card.style.removeProperty('--aii-reveal-y');
          return;
        }
        const progress = Math.min(1, Math.max(0, (window.innerHeight * 1.4 - sec.getBoundingClientRect().top) / window.innerHeight));
        card.style.setProperty('--aii-reveal-y', `${((1 - progress) * window.innerHeight * 0.4).toFixed(1)}px`);
      };
      const scheduleReveal = () => {
        if (!revealRaf) revealRaf = dom.requestAnimationFrame(updateReveal);
      };
      dom.on(window, 'scroll', scheduleReveal, {passive: true});
      dom.on(window, 'resize', scheduleReveal);
      dom.on(mobile, 'change', scheduleReveal);
      dom.on(reduceMotion, 'change', scheduleReveal);
      updateReveal();
      const tabs = [...sec.querySelectorAll('.aii-tabs button')],
        ps = [...sec.querySelectorAll('.aii-p')];
      tabs.forEach((t, i) => dom.on(t, 'click', () => {
        tabs.forEach((x, j) => {
          x.classList.toggle('on', j === i);
          x.setAttribute('aria-selected', j === i);
        });
        ps.forEach((p, j) => p.classList.toggle('on', j === i));
      }));
      const wait = ms => new Promise(r => dom.setTimeout(r, ms));
      const play = v => {
        try {
          v.currentTime = 0;
        } catch (e) {}
        const p = v.play();
        if (p) p.catch(() => {});
      };
      const ended = v => new Promise(r => {
        const f = () => {
          dom.off(v, 'ended', f);
          r();
        };
        dom.on(v, 'ended', f);
      });
      sec.querySelectorAll('.aii-grid:not(.aii-biz) .aii-tile').forEach((tile, idx) => {
        const va = tile.querySelector('.v-a'),
          vb = tile.querySelector('.v-b'),
          q = tile.querySelector('.aii-q'),
          qt = q && q.querySelector('.aii-qt');
        const Q = q ? q.dataset.q : '',
          vbVideo = vb && vb.tagName === 'VIDEO';
        let seen = false,
          run = 0;
        async function typeQ(alive) {
          tile.dataset.st = 'type';
          for (let i = 1; i <= Q.length; i++) {
            qt.textContent = Q.slice(0, i);
            await wait(Q[i - 1] === ' ' ? 70 : 34 + Math.random() * 34);
            if (!alive()) return false;
          }
          return true;
        }
        async function loop() {
          const id = ++run,
            alive = () => id === run && seen;
          while (alive()) {
            if (document.documentElement.classList.contains('v2')) {
              tile.dataset.st = 'idle';
              if (qt) qt.textContent = '';
              if (vbVideo) vb.pause();
              const e1 = ended(va);
              play(va);
              va.playbackRate = 1.5; /* the asking films run a little quicker */
              await wait(250);
              if (!alive()) return;
              if (!(await typeQ(alive))) return;
              await Promise.race([e1, wait(250)]);
              if (!alive()) return;
              tile.dataset.st = 'ask';
              await wait(280);
              if (!alive()) return;
              const nn = tile.querySelector('.aii-n');
              if (nn) tile.style.setProperty('--nh', nn.offsetHeight + 'px');
              let e2 = null;
              if (vbVideo) {
                e2 = ended(vb);
                play(vb);
              }
              tile.dataset.st = 'up';
              await wait(800);
              if (!alive()) return;
              tile.dataset.st = 'note';
              await Promise.all([wait(3600), e2 || Promise.resolve()]);
              if (!alive()) return;
              tile.dataset.st = 'out';
              await wait(800);
              continue;
            }
            tile.dataset.st = 'idle';
            if (qt) qt.textContent = '';
            if (vbVideo) vb.pause();
            const e1 = ended(va);
            play(va);
            await wait(500);
            if (!alive()) return;
            if (!(await typeQ(alive))) return;
            await e1;
            if (!alive()) return;
            tile.dataset.st = 'ask';
            await wait(500);
            if (!alive()) return;
            tile.dataset.st = 'b';
            let e2 = null;
            if (vbVideo) {
              e2 = ended(vb);
              play(vb);
            }
            await wait(800);
            if (!alive()) return;
            tile.dataset.st = 'note';
            await Promise.all([wait(3600), e2 || Promise.resolve()]);
            if (!alive()) return;
            tile.dataset.st = 'out';
            await wait(700);
          }
        }
        // resting: the side films wait on their last frame, the middle one on its first
        const side = !tile.classList.contains('t-milo');
        const rest = () => {
          tile.dataset.st = 'idle';
          if (qt) qt.textContent = '';
          if (vbVideo) {
            vb.pause();
            try {
              vb.currentTime = 0;
            } catch (e) {}
          }
          va.pause();
          if (!side) {
            try {
              va.currentTime = 0;
            } catch (e) {}
            return;
          }
          const toEnd = () => {
            try {
              va.currentTime = Math.max(0, va.duration - 0.05);
            } catch (e) {}
          };
          va.duration ? toEnd() : dom.on(va, 'loadedmetadata', toEnd, {
            once: true
          });
        };
        if (side) {
          va.preload = 'auto';
          dom.on(va, 'seeked', () => {
            if (tile.dataset.st === 'idle') va.removeAttribute('poster');
          });
          rest();
        }
        let swapT = 0;
        const dip = then => {
          dom.clearTimeout(swapT);
          then();
        }; /* switch at once: no dip to black */
        tile._start = () => {
          if (seen) return;
          seen = true;
          run++;
          const id = run;
          dip(() => {
            if (seen && id === run) loop();
          });
        };
        tile._stop = () => {
          if (!seen) return;
          seen = false;
          run++;
          va.pause();
          if (vbVideo) vb.pause();
          dip(() => {
            if (!seen) rest();
          });
        };
      });
      // one film at a time: the middle one by default; hovering (or tapping) another stops it and plays that one
      const famGrid = sec.querySelector('.aii-grid:not(.aii-biz)');
      const famTiles = [...famGrid.querySelectorAll('.aii-tile')];
      const mid = famGrid.querySelector('.t-milo') || famTiles[0];
      let inView = false,
        active = mid;
      const go = t => {
        active = t;
        if (!inView) return;
        famTiles.forEach(x => x === t ? x._start() : x._stop());
      };
      famTiles.forEach(t => {
        dom.on(t, 'pointerenter', e => {
          if (e.pointerType !== 'mouse') return;
          famTiles.forEach(x => x.classList.toggle('is-hover', x === t));
          if (active !== t) go(t);
        });
        dom.on(t, 'pointerleave', e => {
          if (e.pointerType === 'mouse') t.classList.remove('is-hover');
        });
        dom.on(t, 'click', () => {
          if (active !== t) go(t);
        });
      });
      dom.on(famGrid, 'pointerleave', e => {
        if (e.pointerType === 'mouse' && active !== mid) go(mid);
      });
      new dom.IntersectionObserver(es => es.forEach(e => {
        inView = e.isIntersecting;
        if (inView) go(active);else famTiles.forEach(x => x._stop());
      }), {
        threshold: 0.25
      }).observe(famGrid);
    })();
  }
  {
    /* ---- from s28_L8649.js ---- */

    (() => {
      const sec = document.getElementById('ai-intro');
      if (!sec) return;
      const tabs = [...sec.querySelectorAll('.aii-tabs button')];
      tabs.forEach((t, i) => dom.on(t, 'click', () => sec.classList.toggle('is-biz', i === 1)));
      const wait = ms => new Promise(r => dom.setTimeout(r, ms));
      sec.querySelectorAll('.aii-biz .aii-tile').forEach(t => {
        dom.on(t, 'pointerenter', e => {
          if (e.pointerType === 'mouse') t.classList.add('is-hover');
        });
        dom.on(t, 'pointerleave', () => t.classList.remove('is-hover'));
        /* phones and tablets: a tap plays the same light sweep the mouse gets on hover */
        dom.on(t, 'pointerup', e => {
          if (e.pointerType === 'mouse') return;
          t.classList.remove('is-hover');
          void t.offsetWidth;
          t.classList.add('is-hover');
        });
      });
      sec.querySelectorAll('.aii-biz .aii-tile').forEach((tile, idx) => {
        const q = tile.querySelector('.aii-q'),
          qt = q.querySelector('.aii-qt'),
          Q = q.dataset.q,
          voice = q.classList.contains('is-voice');
        const va = tile.querySelector('video.v-a'); /* the Rajesh tile: the shopkeeper's own film plays while he asks */
        const vplay = () => {
          if (!va) return;
          va.preload = 'auto';
          try {
            va.currentTime = 0;
          } catch (e) {}
          const p = va.play();
          if (p) p.catch(() => {});
        };
        let seen = false,
          run = 0;
        async function ask(alive) {
          if (voice) {
            tile.dataset.st = 'listen';
            await wait(700);
            if (!alive()) return false;
            // speech-to-text at the pace of speech: each word arrives letter by letter, quickly, with a short natural pause between words
            tile.dataset.st = 'type';
            const words = Q.split(' ');
            for (let i = 0; i < words.length; i++) {
              const w = (i ? ' ' : '') + words[i];
              qt.textContent += w; /* speech-to-text: each word lands whole, at talking pace (about 3 words a second) */
              await wait(230 + i % 2 * 60);
              if (!alive()) return false;
            }
            await wait(450);
            return alive();
          }
          tile.dataset.st = 'type';
          for (let i = 1; i <= Q.length; i++) {
            qt.textContent = Q.slice(0, i);
            await wait(Q[i - 1] === ' ' ? 110 : 62);
            if (!alive()) return false;
          }
          await wait(600);
          return alive();
        }
        async function loop() {
          const id = ++run,
            alive = () => id === run && seen;
          await wait(idx * 1200);
          while (alive()) {
            tile.dataset.st = 'idle';
            qt.textContent = '';
            vplay();
            await wait(900);
            if (!alive()) return;
            if (!(await ask(alive))) return;
            tile.dataset.st = 'ask';
            await wait(500);
            if (!alive()) return;
            tile.dataset.st = 'b';
            if (va) dom.setTimeout(() => va.pause(), 700);
            await wait(900);
            if (!alive()) return;
            tile.dataset.st = 'note';
            await wait(3800);
            if (!alive()) return;
            tile.dataset.st = 'out';
            await wait(700);
          }
        }
        new dom.IntersectionObserver(es => es.forEach(e => {
          const was = seen;
          seen = e.isIntersecting;
          if (seen && !was) loop();
          if (!seen) {
            run++;
            if (va) va.pause();
          }
        }), {
          threshold: 0.3
        }).observe(tile);
      });
    })();
  }
  {
    /* ---- from s31_L8873.js ---- */

    /* load the family films up front so hover starts them straight away */
    document.querySelectorAll('#ai-intro .aii-grid:not(.aii-biz) video').forEach(v => {
      v.preload = 'auto';
    });
  }
}
