// @ts-nocheck
/* Ported from the static site's vanilla JS (Every moment: pinned card row and each card's story).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initEveryMoment(dom: DomScope) {
  const {document, window} = dom;
  {
    /* ---- from s09_L5898.js ---- */

    (() => {
      const root = document.getElementById('every-moment');
      if (!root) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      const track = root.querySelector('#ak-track'),
        cards = [...track.children];
      const prev = root.querySelector('#ak-prev'),
        next = root.querySelector('#ak-next'),
        num = root.querySelector('#ak-n');
      const isOn = el => !!el.closest('.ak-card.on');
      let i = 0,
        inView = false;

      /* Each visual is drawn on a fixed canvas (520 \u00d7 500 unless it says otherwise) and scaled to its box */
      const canv = [...root.querySelectorAll('.fv')];
      canv.forEach(c => {
        if (c.dataset.w) {
          c.style.setProperty('--fw', c.dataset.w + 'px');
          c.style.setProperty('--fh', c.dataset.h + 'px');
        }
      });
      const fit = el => {
        const b = el.parentElement,
          w = +(el.dataset.w || 520),
          h = +(el.dataset.h || 500);
        el.style.setProperty('--fs', Math[el.dataset.fit === 'cover' ? 'max' : 'min'](b.clientWidth / w, b.clientHeight / h).toFixed(4));
      };
      if ('ResizeObserver' in window) {
        const ro = new dom.ResizeObserver(es => es.forEach(e => {
          const c = e.target.querySelector(':scope > .fv');
          if (c) fit(c);
        }));
        canv.forEach(c => ro.observe(c.parentElement));
      }
      canv.forEach(fit);
      const scaleOf = el => parseFloat(el.closest('.fv').style.getPropertyValue('--fs')) || 1;

      /* Carousel: every card is the same size; the current one sits on the page margin */
      const controls = card => card.querySelectorAll('button, input');
      function go(k, focus) {
        if (scrollMode) return;
        const was = i;
        i = Math.max(0, Math.min(cards.length - 1, k));
        cards.forEach((c, j) => {
          const on = j === i;
          c.classList.toggle('on', on);
          c.setAttribute('aria-current', on ? 'true' : 'false');
          c.tabIndex = on ? 0 : -1;
          controls(c).forEach(el => {
            el.tabIndex = on ? 0 : -1;
          });
        });
        const step = cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
        track.style.setProperty('--tx', -(i * step) + 'px');
        num.textContent = String(i + 1).padStart(2, '0');
        prev.disabled = i === 0;
        next.disabled = i === cards.length - 1;
        if (focus) cards[i].focus({
          preventScroll: true
        });
        mem.sync && mem.sync();
        if (was !== i) {
          mem.stop();
          if (i === 0) chat.enter();else if (was === 0) chat.leave();
        }
        day.run();
      }
      dom.on(prev, 'click', () => go(i - 1));
      dom.on(next, 'click', () => go(i + 1));
      cards.forEach((c, j) => {
        dom.on(c, 'click', e => {
          if (scrollMode) return;
          if (dragged) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          if (j === i || e.target.closest('.mem-pp')) return;
          if (e.target.closest('.mem-panel, .day-panel, .rew-panel')) {
            const r = c.getBoundingClientRect();
            if (r.left >= 0 && r.right <= innerWidth) return;
          }
          e.preventDefault();
          e.stopPropagation();
          go(j);
        }, true);
        dom.on(c, 'keydown', e => {
          if (e.target !== c) return;
          const m = {
            ArrowRight: 1,
            ArrowLeft: -1
          }[e.key];
          if (m) {
            e.preventDefault();
            go(i + m, true);
          }
        });
      });
      dom.on(window, 'resize', () => {
        if (scrollMode) measure();else go(i);
      });

      /* Drag or swipe the row (not when the gesture starts in a text field or the floating window) */
      const view = root.querySelector('.ak-view');
      let sx = null,
        sy = 0,
        dx = 0,
        moving = false,
        dragged = false,
        base = 0;
      dom.on(view, 'pointerdown', e => {
        if (scrollMode || e.button || e.target.closest('input') || e.target.closest('.rlist') && isOn(e.target) || e.target.closest('.pip') && isOn(e.target)) return;
        sx = e.clientX;
        sy = e.clientY;
        dx = 0;
        moving = false;
        dragged = false;
        base = parseFloat(track.style.getPropertyValue('--tx')) || 0;
      });
      dom.on(window, 'pointermove', e => {
        if (sx === null) return;
        dx = e.clientX - sx;
        if (!moving && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - sy)) {
          moving = true;
          track.classList.add('drag');
        }
        if (moving) {
          const edge = i === 0 && dx > 0 || i === cards.length - 1 && dx < 0;
          track.style.setProperty('--tx', base + dx * (edge ? .3 : 1) + 'px');
        }
      });
      const end = () => {
        if (sx === null) return;
        sx = null;
        track.classList.remove('drag');
        if (!moving) return;
        dragged = true;
        dom.setTimeout(() => {
          dragged = false;
        }, 0);
        const w = cards[0].getBoundingClientRect().width;
        const steps = Math.round(-dx / (w * .55)) || (Math.abs(dx) > 50 ? -Math.sign(dx) : 0);
        go(i + Math.max(-2, Math.min(2, steps)));
      };
      dom.on(window, 'pointerup', end);
      dom.on(window, 'pointercancel', end);

      /* Pinned horizontal showcase: on wider screens the section is as tall as the row is wide; while its stage is pinned,
         vertical scroll moves the row from right to left, and the page carries on once the last card is fully in view.
         The cards fully on screen are the live ones. Phones and reduced motion keep the swipe carousel. */
      const mq = matchMedia('(min-width: 768px) and (min-height: 420px) and (prefers-reduced-motion: no-preference)');
      const pin = root.querySelector('.ak-pin'),
        bar = root.querySelector('.ak-progress');
      let scrollMode = false,
        travel = 0,
        scrolling = 0,
        lastOn = [];
      function measure() {
        if (!scrollMode) return;
        const pad = parseFloat(getComputedStyle(view).paddingLeft) || 0;
        /* the row opens with the first card centred and ends with the last card at the heading's right margin */
        const padR = innerWidth - root.querySelector('.ak-top').getBoundingClientRect().right + parseFloat(getComputedStyle(root.querySelector('.ak-top')).paddingRight || 0);
        travel = Math.max(0, track.scrollWidth - (innerWidth - pad - padR));
        root.style.height = innerHeight + travel + 'px';
        onScroll();
      }
      function onScroll() {
        if (!scrollMode) return;
        const top = root.getBoundingClientRect().top + (parseFloat(root.style.paddingTop) || 0),
          p = travel ? Math.min(1, Math.max(0, -top / travel)) : 0;
        track.style.setProperty('--tx', (-p * travel).toFixed(1) + 'px');
        bar.style.setProperty('--sp', p.toFixed(4));
        const on = cards.map(c => {
          const r = c.getBoundingClientRect();
          return r.left >= -2 && r.right <= innerWidth + 2;
        });
        cards.forEach((c, j) => {
          c.classList.toggle('on', on[j]);
          c.setAttribute('aria-current', 'false');
          c.tabIndex = on[j] ? 0 : -1;
          controls(c).forEach(el => {
            el.tabIndex = on[j] ? 0 : -1;
          });
        });
        const first = on.indexOf(true);
        if (first >= 0) i = first;
        num.textContent = String(Math.round(p * (cards.length - 1)) + 1).padStart(2, '0');
        if (on.join() !== lastOn.join()) {
          const was = lastOn;
          lastOn = on;
          {
            const mi = cards.findIndex(c => c.classList.contains('c-mem'));
            if (was[mi] && !on[mi]) mem.stop();
          }
          if (was[0] && !on[0]) chat.leave();
          mem.sync && mem.sync();
          day.run();
        }
      }
      function setMode() {
        const want = mq.matches;
        if (want === scrollMode) {
          measure();
          return;
        }
        scrollMode = want;
        root.classList.toggle('scroll', want);
        if (want) {
          lastOn = [];
          dom.requestAnimationFrame(measure);
        } else {
          root.style.height = '';
          go(0);
        }
      }
      dom.on(window, 'scroll', () => {
        if (!scrollMode) return;
        onScroll();
        scrolling = performance.now();
      }, {
        passive: true
      });
      /* moving the row under a still pointer must not start a card's hover demo: entries that happen while scrolling are held
         back, and given to the card once the pointer itself moves */
      let entered = null;
      dom.on(root, 'pointerenter', e => {
        if (!e.target.classList || !e.target.classList.contains('ak-card')) return;
        if (scrollMode && performance.now() - scrolling < 180 && e.isTrusted) {
          e.stopImmediatePropagation();
          return;
        }
        entered = e.target;
      }, true);
      dom.on(root, 'pointerleave', e => {
        if (e.target === entered) entered = null;
      }, true);
      dom.on(root, 'pointermove', e => {
        if (!scrollMode || e.pointerType === 'touch' || performance.now() - scrolling < 180) return;
        const c = e.target.closest && e.target.closest('.ak-card');
        if (c && c !== entered) {
          entered = c;
          c.dispatchEvent(new PointerEvent('pointerenter', {
            pointerType: e.pointerType,
            clientX: e.clientX,
            clientY: e.clientY
          }));
        }
      });

      /* 1 Ask Alaro: Brand Motion Library Study 04, Type 1. The question fades in word by word (85 ms apart),
         alaro's bubble pulses while it thinks (1.4 s), grows to fit "On it" and types it (45 ms a letter),
         then the three moments pop in (150 ms apart) and play. It ends on the complete conversation and
         replays when the card is visited again or the panel is pressed. */
      const chat = (() => {
        const v = root.querySelector('.v-chat');
        if (!v) return {
          play() {},
          settle() {}
        };
        const panel = v.closest('.ask-panel'),
          card = v.closest('.ak-card');
        const you = v.querySelector('.msg.you'),
          al = v.querySelector('.msg.alaro');
        const youText = you.querySelector('.text'),
          aBubble = al.querySelector('.bubble'),
          aText = al.querySelector('.text'),
          dots = al.querySelector('.dots');
        const figs = [...v.querySelectorAll('.clip')];
        const USER = youText.textContent,
          REPLY = aText.textContent;
        let run = 0,
          clipStart = 0,
          raf = 0,
          played = false;
        const STALE = Symbol('stale');
        const wait = (ms, r) => new Promise((res, rej) => dom.setTimeout(() => r === run ? res() : rej(STALE), ms));
        const fmt = s => `0:${String(Math.floor(s)).padStart(2, '0')}`;
        function split(el, text, letters) {
          el.textContent = '';
          const units = [];
          text.split(' ').forEach((word, n) => {
            if (n) el.append(' ');
            const w = document.createElement('span');
            w.style.whiteSpace = 'nowrap';
            if (letters) [...word].forEach(ch => {
              const c = document.createElement('span');
              c.className = 'ch';
              c.textContent = ch;
              w.append(c);
              units.push(c);
            });else {
              w.className = 'w';
              w.textContent = word;
              units.push(w);
            }
            el.append(w);
          });
          return units;
        }
        /* Shrink a wrapped paragraph to its longest line (measured on screen, so undo the canvas scale) */
        function fitText(el) {
          el.style.width = '';
          if (el.hidden || !el.textContent) return;
          const s = v.getBoundingClientRect().width / v.offsetWidth || 1;
          const r = document.createRange();
          r.selectNodeContents(el);
          const rects = [...r.getClientRects()];
          if (!rects.length) return;
          el.style.width = Math.ceil((Math.max(...rects.map(x => x.right)) - Math.min(...rects.map(x => x.left))) / s + 1) + 'px';
        }
        function tick(now) {
          const el = Math.max(0, (now - clipStart) / 1000);
          figs.forEach(f => {
            const d = +f.dataset.dur,
              tt = reduce.matches ? d : el % d;
            const lab = fmt(tt),
              time = f.querySelector('.clip-time');
            if (time.textContent !== lab) time.textContent = lab;
            f.querySelector('.clip-bar i').style.setProperty('--p', reduce.matches ? 0 : (tt / d).toFixed(3));
          });
          if (!reduce.matches && card.classList.contains('on') && inView) raf = dom.requestAnimationFrame(tick);else raf = 0;
        }
        const startClips = () => {
          dom.cancelAnimationFrame(raf);
          raf = dom.requestAnimationFrame(tick);
        };
        /* The complete conversation, at rest */
        function settle() {
          run++;
          v.classList.remove('run');
          you.className = 'msg you in labelled';
          al.className = 'msg alaro in labelled';
          you.style.transition = you.style.transform = '';
          panel.classList.remove('analysing');
          youText.textContent = USER;
          aText.textContent = REPLY;
          aText.hidden = false;
          dots.hidden = true;
          aBubble.style.width = aBubble.style.height = '';
          fitText(youText);
          fitText(aText);
          figs.forEach(f => f.classList.add('on'));
          panel.classList.add('done');
          tick(performance.now());
        }
        async function play() {
          played = true;
          if (reduce.matches) {
            settle();
            return;
          }
          const r = ++run;
          panel.classList.remove('done');
          v.classList.add('run');
          try {
            you.className = 'msg you';
            al.className = 'msg alaro';
            aBubble.style.width = aBubble.style.height = '';
            aText.style.width = '';
            const words = split(youText, USER, false);
            fitText(youText);
            aText.textContent = '';
            aText.hidden = true;
            dots.hidden = false;
            figs.forEach(f => f.classList.remove('on'));
            await wait(120, r);
            you.classList.add('in');
            await wait(180, r);
            for (const w of words) {
              w.classList.add('on');
              await wait(55, r);
            }
            you.classList.add('labelled');
            await wait(450, r);
            /* the question rises as alaro's reply arrives (measured before and after, then eased) */
            const s = v.getBoundingClientRect().width / v.offsetWidth || 1,
              y0 = you.getBoundingClientRect().top;
            al.classList.add('in', 'thinking');
            const y1 = you.getBoundingClientRect().top;
            you.style.transition = 'none';
            you.style.transform = `translateY(${(y0 - y1) / s}px)`;
            void you.offsetWidth;
            you.style.transition = 'transform .7s cubic-bezier(.2, .8, .2, 1)';
            you.style.transform = '';
            panel.classList.add('analysing');
            await wait(2600, r);
            panel.classList.remove('analysing');
            const w0 = aBubble.offsetWidth,
              h0 = aBubble.offsetHeight;
            dots.hidden = true;
            aText.hidden = false;
            const letters = split(aText, REPLY, true);
            fitText(aText);
            const w1 = aBubble.offsetWidth,
              h1 = aBubble.offsetHeight;
            aBubble.style.width = w0 + 'px';
            aBubble.style.height = h0 + 'px';
            void aBubble.offsetWidth;
            al.classList.remove('thinking');
            al.classList.add('sizing');
            aBubble.style.width = w1 + 'px';
            aBubble.style.height = h1 + 'px';
            await wait(420, r);
            al.classList.remove('sizing');
            aBubble.style.width = aBubble.style.height = '';
            for (const l of letters) {
              l.classList.add('on');
              await wait(35, r);
            }
            al.classList.add('thinking');
            await wait(350, r); /* a short breath on "On it" before the moments arrive */
            al.classList.remove('thinking');
            await wait(120, r);
            clipStart = performance.now();
            startClips();
            for (const f of figs) {
              f.classList.add('on');
              await wait(150, r);
            }
            al.classList.add('labelled');
            await wait(500, r);
            panel.classList.add('done');
          } catch (e) {
            if (e !== STALE) throw e;
          }
        }
        /* hover (or a tap on touch screens, or Enter) starts it: a cursor glides onto the panel, taps, and the question goes in */
        let cur = null,
          htok = 0,
          lastType = 'mouse';
        async function hoverPlay() {
          if (reduce.matches) {
            settle();
            return;
          }
          ++htok;
          play(); /* no tap needed: the question starts typing on its own */
        }
        const hoverStop = () => {
          htok++;
          cur && cur.hide();
          settle();
        };
        dom.on(card, 'pointerdown', e => {
          lastType = e.pointerType;
        }, true);
        dom.on(card, 'pointerenter', e => {
          if (e.pointerType !== 'touch') hoverPlay();
        });
        dom.on(card, 'pointerleave', e => {
          if (e.pointerType !== 'touch') hoverStop();
        });
        dom.on(panel, 'click', () => {
          if (lastType === 'touch' && isOn(panel)) hoverPlay();
        });
        dom.on(panel, 'keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            hoverPlay();
          }
        });
        dom.on(window, 'resize', () => {
          fitText(youText);
          if (!aText.hidden) fitText(aText);
        });
        const refit = () => {
          fitText(youText);
          if (!aText.hidden && panel.classList.contains('done')) fitText(aText);
        };
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
        if ('ResizeObserver' in window) new dom.ResizeObserver(refit).observe(panel);
        settle();
        return {
          play,
          settle,
          enter() {},
          /* the conversation now starts on hover */
          leave() {
            settle();
          },
          resume() {
            if (card.classList.contains('on') && inView && panel.classList.contains('done')) startClips();
          },
          get played() {
            return played;
          }
        };
      })();

      /* 2 Memories: hover (or tap) the card and the memory categories wake one after another. A cursor opens a category
         into a showcase of its memories: one in focus, the others beside it, with small Share and Save to phone actions
         and a quiet confirmation. It then folds back and moves on to the next category. Visitors can also browse it
         themselves, which hands control to them. Play / Pause freezes and resumes the walk-through exactly where it was. */
      const mem = (() => {
        const v = root.querySelector('.v-mem');
        if (!v) return {
          stop() {},
          sync() {}
        };
        const card = v.closest('.ak-card'),
          row = v.querySelector('.mrow'),
          caps = [...v.querySelectorAll('.mcap')];
        const show = v.querySelector('.mshow'),
          hero = show.querySelector('.mhero'),
          h0 = hero.querySelector('.h0'),
          h1 = hero.querySelector('.h1');
        const thumbs = show.querySelector('.mthumbs'),
          cap = hero.querySelector('.mhcap'),
          toast = show.querySelector('.mtoast');
        const closeB = show.querySelector('.mclose'),
          shareB = show.querySelector('.mshare'),
          saveB = show.querySelector('.msave');
        const cur = v.querySelector('.mcur'),
          rip = v.querySelector('.mrip');
        const N = caps.length,
          CW = 120,
          GAP = 12,
          X0 = 160,
          TOP = 106; /* pills are 3/4 of their old 336 px height, kept centred in the 464 px frame */
        const HERO = {
          l: 14,
          t: 14,
          w: 336,
          h: 436,
          r: 30
        };
        const M = [[{
          k: 'hm-10',
          pos: '50% 50%',
          t: 'Cuddles with Luna',
          d: 'Sat 8 Nov',
          h: '6.40 PM'
        }, {
          k: 'hq-tickle',
          pos: '50% 32%',
          t: 'The great tickle fight',
          d: 'Tue 14 Oct',
          h: '6.05 PM'
        }, {
          k: 'hq-running',
          pos: '50% 55%',
          t: 'Running into hugs',
          d: 'Mon 13 Oct',
          h: '5.40 PM'
        }], [{
          k: 'hm-2',
          pos: '50% 50%',
          t: 'Stories with Nani',
          d: 'Tue 4 Nov',
          h: '4.10 PM'
        }, {
          k: 'hm-4',
          pos: '50% 50%',
          t: 'Sun in the reading nook',
          d: 'Sun 2 Nov',
          h: '5.00 PM'
        }, {
          k: 'hm-3',
          pos: '50% 50%',
          t: 'An afternoon of reading',
          d: 'Fri 31 Oct',
          h: '3.40 PM'
        }], [{
          k: 'hq-baby',
          pos: '45% 62%',
          t: 'Crawling all the way to Mum',
          d: 'Sat 11 Oct',
          h: '9.40 AM'
        }, {
          k: 'hq-jrmoment',
          pos: '50% 40%',
          t: 'Giggles on the bed',
          d: 'Wed 8 Oct',
          h: '10.15 AM'
        }, {
          k: 'hq-cwfamily',
          pos: '50% 50%',
          t: 'First flight round the kitchen',
          d: 'Sun 5 Oct',
          h: '5.50 PM'
        }], [{
          k: 'hm-5',
          pos: '50% 50%',
          t: 'Playtime on the rug',
          d: 'Wed 5 Nov',
          h: '5.15 PM'
        }, {
          k: 'hq-puzzle',
          pos: '55% 55%',
          t: 'Puzzle time on the rug',
          d: 'Thu 9 Oct',
          h: '5.15 PM'
        }, {
          k: 'hq-nursery',
          pos: '60% 50%',
          t: 'Building in the nursery',
          d: 'Tue 7 Oct',
          h: '10.20 AM'
        }], [{
          k: 'hm-6',
          pos: '50% 50%',
          t: 'Bruno\u2019s lazy afternoon',
          d: 'Mon 3 Nov',
          h: '4.30 PM'
        }, {
          k: 'hm-1',
          pos: '50% 50%',
          t: 'Grooming day',
          d: 'Wed 5 Nov',
          h: '11.15 AM'
        }, {
          k: 'hm-7',
          pos: '50% 50%',
          t: 'Nap time in the sun',
          d: 'Thu 6 Nov',
          h: '2.20 PM'
        }], [{
          k: 'hm-9',
          pos: '50% 50%',
          t: 'Chai in the kitchen',
          d: 'Fri 7 Nov',
          h: '7.10 PM'
        }, {
          k: 'hm-12',
          pos: '50% 50%',
          t: 'A video call with the kids',
          d: 'Sat 8 Nov',
          h: '8.30 PM'
        }, {
          k: 'hm-8',
          pos: '50% 50%',
          t: 'A long afternoon chat',
          d: 'Sun 9 Nov',
          h: '3.15 PM'
        }]];
        const src = k => {
          const c = caps.find(x => x.dataset.k === k);
          if (c) return c.querySelector('img').src;
          const l = v.querySelector(`.mlib img[data-k="${k}"]`);
          return l ? l.src : '';
        };
        caps.forEach((c, n) => {
          c.dataset.k = M[n][0].k;
        });
        let k = 0,
          tok = 0,
          running = false,
          manual = false,
          opened = -1,
          focusI = 0,
          settling = Promise.resolve(),
          toastT = null;
        const STALE = Symbol('stale');
        /* A pausable clock: timers and every CSS transition/animation inside the card stop together */
        const timers = new Set();
        let paused = false,
          pausedAt = 0;
        function later(fn, ms) {
          const tm = {
            fn,
            rem: ms,
            at: performance.now(),
            id: 0
          };
          const go = () => {
            tm.at = performance.now();
            tm.id = dom.setTimeout(() => {
              timers.delete(tm);
              fn();
            }, tm.rem);
          };
          tm.go = go;
          timers.add(tm);
          if (!paused) go();
          return tm;
        }
        const clearTimers = () => {
          timers.forEach(tm => dom.clearTimeout(tm.id));
          timers.clear();
        };
        const anims = () => v.getAnimations ? v.getAnimations({
          subtree: true
        }) : [];
        function pauseAll() {
          if (paused) return;
          paused = true;
          pausedAt = performance.now();
          timers.forEach(tm => {
            dom.clearTimeout(tm.id);
            tm.rem = Math.max(0, tm.rem - (pausedAt - tm.at));
          });
          anims().forEach(a => a.pause());
        }
        function resumeAll() {
          if (!paused) return;
          paused = false;
          anims().forEach(a => a.play());
          timers.forEach(tm => tm.go());
        }
        const wait = (ms, my) => new Promise((res, rej) => later(() => my === tok ? res() : rej(STALE), ms));
        const slotOf = n => {
          let s = ((n - 1 - k) % N + N) % N;
          return s > 3 ? s - N : s;
        };
        const xOf = s => X0 + s * (CW + GAP);
        const reflow = el => void el.offsetWidth;
        function place(animate) {
          caps.forEach((c, n) => {
            const s = slotOf(n),
              old = c._s;
            if (!animate || old === undefined) {
              c.classList.add('nt');
              c.style.setProperty('--x', xOf(s) + 'px');
              reflow(c);
              c.classList.remove('nt');
            } else if (old === -2 && s === 3) {
              /* leaves on the left, comes back hidden on the right */
              c.style.setProperty('--x', xOf(-3) + 'px');
              later(() => {
                if (c._s !== 3) return;
                c.classList.add('nt');
                c.style.setProperty('--x', xOf(3) + 'px');
                reflow(c);
                c.classList.remove('nt');
              }, 1000);
            } else c.style.setProperty('--x', xOf(s) + 'px');
            c._s = s;
            c.style.setProperty('--dl', '0ms'); /* all pills move as one row, no stagger */
          });
          focusable();
        }
        function focusable() {
          const on = isOn(card),
            open = opened >= 0;
          caps.forEach(c => {
            c.tabIndex = on && !open && Math.abs(c._s) <= 1 ? 0 : -1;
          });
          show.querySelectorAll('button').forEach(b => {
            b.tabIndex = on && open ? 0 : -1;
          });
        }
        function ripple(x, y) {
          for (let n = 0; n < 2; n++) {
            const i = document.createElement('i');
            i.style.left = x + 'px';
            i.style.top = y + 'px';
            rip.append(i);
            dom.on(i, 'animationend', () => i.remove());
          }
        }
        const cursor = (x, y, inst) => {
          if (inst) cur.classList.add('nt');
          cur.style.setProperty('--cx', x + 'px');
          cur.style.setProperty('--cy', y + 'px');
          if (inst) {
            reflow(cur);
            cur.classList.remove('nt');
          }
        };
        /* where an element really is on the card's canvas, transforms included (the pills slide with translateX) */
        const spot = (el, fx = .5, fy = .5) => {
          const r = el.getBoundingClientRect(),
            vr = v.getBoundingClientRect(),
            k = vr.width / (v.offsetWidth || 1) || 1;
          return [(r.left - vr.left + r.width * fx) / k, (r.top - vr.top + r.height * fy) / k];
        };
        const heroAt = (r, inst) => {
          if (inst) hero.classList.add('nt');
          Object.assign(hero.style, {
            left: r.l + 'px',
            top: r.t + 'px',
            width: r.w + 'px',
            height: r.h + 'px',
            borderRadius: r.r + 'px'
          });
          if (inst) {
            reflow(hero);
            hero.classList.remove('nt');
          }
        };
        const capRect = c => ({
          l: xOf(c._s),
          t: TOP,
          w: CW,
          h: 252,
          r: 60
        });
        /* the showcase */
        function setFocus(n, animate) {
          const m = M[opened][n];
          focusI = n;
          thumbs.querySelectorAll('.mthumb').forEach((b, j) => {
            b.classList.toggle('on', j === n);
            b.setAttribute('aria-pressed', j === n ? 'true' : 'false');
          });
          const fill = () => {
            cap.querySelector('b').textContent = m.t;
            cap.querySelector('small').textContent = `${m.d} \u00b7 ${m.h}`;
            cap.classList.remove('swap');
          };
          if (!animate) {
            h0.src = src(m.k);
            h0.style.objectPosition = m.pos;
            h1.classList.remove('in');
            fill();
            return;
          }
          h1.src = src(m.k);
          h1.style.objectPosition = m.pos;
          cap.classList.add('swap');
          reflow(h1);
          h1.classList.add('in');
          later(() => {
            h0.src = h1.src;
            h0.style.objectPosition = h1.style.objectPosition;
            h1.classList.add('nt');
            h1.classList.remove('in');
            reflow(h1);
            h1.classList.remove('nt');
          }, 760);
          later(fill, 320);
        }
        function open(i) {
          const c = caps[i];
          opened = i;
          hero.style.setProperty('--c', c.style.getPropertyValue('--c'));
          show.querySelector('.mtag span').textContent = c.querySelector('b').textContent;
          thumbs.innerHTML = M[i].map((m, n) => `<button type="button" class="mthumb" data-n="${n}" style="--n:${n}" aria-label="Show \u201c${m.t.replace(/"/g, '&quot;')}\u201d"><img src="${src(m.k)}" alt="" style="object-position:${m.pos}"></button>`).join('');
          setFocus(0, false);
          heroAt(capRect(c), true);
          c.classList.add('gone');
          v.classList.add('open');
          reflow(hero);
          heroAt(HERO);
          later(() => {
            if (opened === i) v.classList.add('shown');
          }, 380);
          focusable();
        }
        function close(fast) {
          if (opened < 0) return;
          const c = caps[opened];
          hideToast();
          v.classList.remove('shown');
          if (focusI !== 0 && !fast) setFocus(0, true); /* the cover photo goes back into its category */
          const done = () => {
            c.classList.add('lbl0');
            c.classList.remove('gone');
            reflow(c);
            c.classList.remove('lbl0');
            v.classList.remove('open', 'closing');
            opened = -1;
            focusable();
          };
          if (fast) {
            heroAt(capRect(c), true);
            done();
            return Promise.resolve();
          }
          return new Promise(r => {
            later(() => {
              v.classList.add('closing');
              heroAt(capRect(c));
              later(() => {
                done();
                r();
              }, 820);
            }, 200);
          });
        }
        function hideToast() {
          toast.classList.remove('in');
          if (toastT) {
            timers.delete(toastT);
            dom.clearTimeout(toastT.id);
            toastT = null;
          }
        }
        function confirm(kind) {
          hideToast();
          toast.classList.toggle('at-save', kind === 'save');
          toast.querySelector('.tx').textContent = kind === 'save' ? 'Saved to your phone' : 'Shared with family';
          reflow(toast);
          toast.classList.add('in');
          toastT = later(() => {
            toast.classList.remove('in');
            toastT = null;
          }, 1700);
        }
        /* a visitor browsing for themselves */
        function takeOver() {
          if (running) {
            tok++;
            running = false;
            resumeAll();
            clearTimers();
            toastT = null;
            cur.classList.remove('show', 'tap');
            caps.forEach(c => c.classList.remove('hot', 'press'));
            setBtn();
          }
          manual = true;
          caps.forEach(c => c.classList.add('awake'));
        }
        dom.on(v, 'click', e => {
          if (!e.isTrusted) return;
          const c = e.target.closest('.mcap'),
            th = e.target.closest('.mthumb');
          if (c && opened < 0) {
            takeOver();
            open(+c.dataset.i);
          } else if (th && opened >= 0) {
            takeOver();
            if (+th.dataset.n !== focusI) setFocus(+th.dataset.n, true);
          } else if (e.target.closest('.mclose')) {
            takeOver();
            close().then(() => {
              if (e.detail === 0) caps[opened < 0 ? caps.findIndex(x => x._s === 0) : 0].focus({
                preventScroll: true
              });
            });
          } else if (e.target.closest('.msave')) {
            takeOver();
            confirm('save');
          } else if (e.target.closest('.mshare')) {
            takeOver();
            confirm('share');
          }
          if (e.detail === 0 && c) later(() => closeB.focus({
            preventScroll: true
          }), 500);
        });
        /* the walk-through */
        async function tap(el, my, fx = .5, fy = .5, hold = 380) {
          const [x, y] = spot(el, fx, fy);
          cursor(x, y);
          await wait(620, my);
          el.classList.add('hot');
          await wait(Math.min(hold, 220), my);
          cur.classList.add('tap');
          cur.style.setProperty('--cs', .82);
          el.classList.add('press');
          ripple(x + 6, y + 4);
          await wait(170, my);
          cur.style.setProperty('--cs', 1);
          el.classList.remove('press', 'hot');
          await wait(170, my);
          cur.classList.remove('tap');
        }
        async function start() {
          if (running) return;
          running = true;
          manual = false;
          setBtn();
          await settling;
          if (!running) return;
          const my = ++tok;
          if (reduce.matches) {
            caps.forEach(x => x.classList.add('awake'));
            open(caps.findIndex(x => x._s === 0));
            v.classList.add('shown');
            return;
          }
          try {
            if (opened >= 0) {
              await close();
              await wait(200, my);
            }
            caps.forEach(c => c.classList.add('awake')); /* the memories wake one after another */
            await wait(450, my);
            cursor(338, 438, true);
            cur.classList.add('show');
            await wait(150, my);
            for (;;) {
              const c = caps.find(x => x._s === 0);
              await tap(c, my, .53, .6);
              open(+c.dataset.i);
              await wait(850, my);
              /* browse the other memories in this category by tapping their pictures */
              for (const n of [1, 2]) {
                const th = thumbs.querySelectorAll('.mthumb')[n];
                if (th) {
                  await tap(th, my, .5, .5);
                  setFocus(n, true);
                  await wait(1300, my);
                }
              }
              cursor(338, 438);
              await wait(200, my);
              await close();
              await wait(300, my);
              k = (k + 1) % N;
              place(true);
              await wait(900, my);
            }
          } catch (e) {
            if (e !== STALE) throw e;
          }
        }
        /* back to the quiet preview, gracefully */
        function stop() {
          if (!running && !manual) return;
          running = false;
          manual = false;
          tok++;
          resumeAll();
          clearTimers();
          toastT = null;
          setBtn();
          cur.classList.remove('show', 'tap');
          cur.style.setProperty('--cs', 1);
          caps.forEach(c => c.classList.remove('hot', 'press'));
          settling = (async () => {
            const pause = ms => new Promise(r => dom.setTimeout(r, reduce.matches ? 0 : ms));
            if (opened >= 0) {
              const c = caps[opened];
              hideToast();
              v.classList.remove('shown');
              if (focusI !== 0 && !reduce.matches) setFocus(0, true);
              await pause(200);
              v.classList.add('closing');
              heroAt(capRect(c), reduce.matches);
              await pause(820);
              c.classList.add('lbl0');
              c.classList.remove('gone');
              reflow(c);
              c.classList.remove('lbl0');
              v.classList.remove('open', 'closing');
              opened = -1;
              focusable();
            }
            if (k !== 0) {
              row.classList.add('fade');
              await pause(300);
              k = 0;
              place(false);
              row.classList.remove('fade');
            }
            caps.forEach(c => c.classList.remove('awake'));
          })();
        }
        place(false);
        /* mouse and pen: hover; touch: tap; keyboard: focus */
        let lastType = 'mouse';
        dom.on(card, 'pointerdown', e => {
          lastType = e.pointerType;
        }, true);
        dom.on(card, 'pointerenter', e => {
          if (e.pointerType !== 'touch' && !manual) start();
        });
        dom.on(card, 'pointerleave', e => {
          if (e.pointerType !== 'touch') stop();
        });
        dom.on(card, 'click', e => {
          if (lastType === 'touch' && !e.target.closest('button')) start();
        });
        dom.on(card, 'focus', () => {
          if (card.matches(':focus-visible')) start();
        });
        dom.on(card, 'focusout', e => {
          if (e.relatedTarget && !card.contains(e.relatedTarget) && !card.matches(':hover')) stop();
        });
        /* Play / Pause: starts the walk-through when idle, then pauses and resumes it exactly where it was */
        const btn = card.querySelector('.mem-pp');
        function setBtn() {
          const playing = running && !paused;
          btn.classList.toggle('is-playing', playing);
          btn.setAttribute('aria-label', playing ? 'Pause memories' : 'Play memories');
        }
        dom.on(btn, 'click', e => {
          e.stopPropagation();
          if (!running) start();else if (paused) resumeAll();else pauseAll();
          setBtn();
        });
        dom.on(btn, 'pointerenter', e => e.stopPropagation());
        return {
          stop() {
            if (!card.matches(':hover') || lastType === 'touch') stop();
          },
          sync() {
            focusable();
          }
        };
      })();

      /* A shared demo cursor (the Memories cursor, Study 09 tap ripple), placed on a card's canvas and kept at screen size */
      function demoCursor(fv) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        c.setAttribute('viewBox', '0 0 24 24');
        c.setAttribute('class', 'dcur');
        c.setAttribute('aria-hidden', 'true');
        c.innerHTML = '<path d="M5.5 3.2v15.6l4.1-3.9 2.6 5.9 2.6-1.1-2.6-5.8h5.6z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>';
        const rp = document.createElement('div');
        rp.className = 'drp';
        rp.setAttribute('aria-hidden', 'true');
        fv.append(rp, c);
        const set = (x, y, inst) => {
          if (inst) c.classList.add('nt');
          c.style.setProperty('--cx', x + 'px');
          c.style.setProperty('--cy', y + 'px');
          if (inst) {
            void c.getBoundingClientRect();
            c.classList.remove('nt');
          }
        };
        return {
          show(x, y) {
            set(x, y, true);
            c.classList.add('show');
          },
          move(x, y) {
            set(x, y);
          },
          tap(x, y) {
            c.classList.add('tap');
            dom.setTimeout(() => c.classList.remove('tap'), 180);
            for (let n = 0; n < 2; n++) {
              const i = document.createElement('i');
              i.style.left = x + 'px';
              i.style.top = y + 'px';
              rp.append(i);
              dom.on(i, 'animationend', () => i.remove());
            }
          },
          hide() {
            c.classList.remove('show', 'tap');
          }
        };
      }
      /* where an element sits on a canvas, in the canvas's own units */
      function spot(fv, el, fx = .5, fy = .5) {
        const f = fv.getBoundingClientRect(),
          r = el.getBoundingClientRect(),
          s = f.width / fv.offsetWidth || 1;
        return [(r.left - f.left + r.width * fx) / s, (r.top - f.top + r.height * fy) / s];
      }

      /* 3 Day recap: tap a story on the Alaro home screen and the phone comes forward while the story opens from its
         thumbnail into a full-screen viewer. Moments move on by themselves (Play / Pause holds them exactly where they
         are); tap the right side for the next moment, the left for the previous one, or close to go back home. */
      const day = (() => {
        const v = root.querySelector('.v-day');
        if (!v) return {
          run() {}
        };
        const card = v.closest('.ak-card'),
          view = v.querySelector('.dview'),
          thumbs = [...v.querySelectorAll('.dst')];
        const imgs = [...view.querySelectorAll('.dimgs img')],
          bars = view.querySelector('.dbars'),
          cap = view.querySelector('.dcap');
        const closeB = view.querySelector('.dclose'),
          btn = card.querySelector('.day-pp');
        const S = JSON.parse(v.dataset.stories);
        const lib = key => {
          const im = root.querySelector(`img[data-k="${key}"]`) || root.querySelector(`.mcap[data-k="${key}"] img`);
          return im ? im.src : '';
        };
        const ROW = {
          t: 76 + 46 - 4,
          h: 124,
          w: 104
        }; /* thumbnails sit 118px down the screen */
        const FULL = {
          l: 0,
          t: 0,
          w: 316,
          h: 676,
          r: 40
        };
        const STEP = 2600;
        let open = -1,
          k = 0,
          front = 0,
          raf = 0,
          lastI = null,
          closing = null;
        /* a pausable clock, as in Memories */
        const timers = new Set();
        let paused = false,
          pausedAt = 0,
          pausedFor = 0;
        const vnow = () => (paused ? pausedAt : performance.now()) - pausedFor;
        function later(fn, ms) {
          const tm = {
            rem: ms,
            at: performance.now(),
            id: 0
          };
          tm.go = () => {
            tm.at = performance.now();
            tm.id = dom.setTimeout(() => {
              timers.delete(tm);
              fn();
            }, tm.rem);
          };
          timers.add(tm);
          if (!paused) tm.go();
          return tm;
        }
        const clearTimers = () => {
          timers.forEach(tm => dom.clearTimeout(tm.id));
          timers.clear();
        };
        const anims = () => v.getAnimations ? v.getAnimations({
          subtree: true
        }) : [];
        function pause() {
          if (paused || open < 0) return;
          paused = true;
          pausedAt = performance.now();
          timers.forEach(tm => {
            dom.clearTimeout(tm.id);
            tm.rem = Math.max(0, tm.rem - (pausedAt - tm.at));
          });
          anims().forEach(a => a.pause());
          setBtn();
        }
        function resume() {
          if (!paused) return;
          paused = false;
          pausedFor += performance.now() - pausedAt;
          anims().forEach(a => a.play());
          timers.forEach(tm => tm.go());
          setBtn();
        }
        function setBtn() {
          const playing = open >= 0 && !paused;
          btn.classList.toggle('is-playing', playing);
          btn.setAttribute('aria-label', playing ? 'Pause the story' : open >= 0 ? 'Play the story' : 'Play a story');
        }
        const reflow = el => void el.offsetWidth;
        const rect = r => Object.assign(view.style, {
          left: r.l + 'px',
          top: r.t + 'px',
          width: r.w + 'px',
          height: r.h + 'px',
          borderRadius: r.r + 'px'
        });
        const thumbRect = n => thumbs[n] ? {
          l: thumbs[n].offsetLeft,
          t: thumbs[n].offsetTop,
          w: 104,
          h: 104,
          r: 24
        } : null;
        let tick0 = 0;
        function progress() {
          dom.cancelAnimationFrame(raf);
          const f = () => {
            if (open < 0) return;
            const p = Math.min(1, (vnow() - tick0) / STEP);
            bars.children[k] && bars.children[k].firstChild.style.setProperty('--p', p.toFixed(3));
            raf = dom.requestAnimationFrame(f);
          };
          raf = dom.requestAnimationFrame(f);
        }
        function show(n, first) {
          clearTimers();
          const m = S[open][1][n];
          k = n;
          const src = lib(m[0]);
          [...bars.children].forEach((b, j) => b.firstChild.style.setProperty('--p', j < n ? 1 : 0));
          const nxt = imgs[first ? front : 1 - front],
            cur = imgs[front];
          nxt.src = src;
          nxt.style.objectPosition = m[1];
          if (!first) {
            nxt.classList.add('nt');
            nxt.classList.remove('in');
            reflow(nxt);
            nxt.classList.remove('nt');
          }
          reflow(nxt);
          nxt.classList.add('in');
          if (!first) {
            cur.classList.remove('in');
            front = 1 - front;
          }
          const txt = () => {
            cap.querySelector('b').textContent = m[2];
            cap.querySelector('span').textContent = m[3];
            cap.classList.remove('swap');
          };
          if (first) txt();else {
            cap.classList.add('swap');
            later(txt, 300);
          }
          tick0 = vnow();
          progress();
          later(() => {
            if (k < S[open][1].length - 1) show(k + 1);else close();
          }, STEP);
        }
        function openStory(n) {
          if (open >= 0 || closing) return;
          open = n;
          paused = false;
          pausedFor = 0;
          const t = thumbs[n];
          v.classList.add('open');
          v.classList.remove('cue');
          cap.querySelector('.dname').textContent = S[n][0];
          bars.innerHTML = S[n][1].map(() => '<i><b></b></i>').join('');
          imgs.forEach(im => im.classList.remove('in'));
          view.classList.add('nt');
          rect(thumbRect(n));
          view.classList.add('on');
          view.setAttribute('aria-hidden', 'false');
          reflow(view);
          view.classList.remove('nt');
          t.classList.add('lift');
          front = 0;
          const ti = t.querySelector('img');
          imgs[0].src = ti.src;
          imgs[0].style.objectPosition = ti.style.objectPosition;
          imgs[0].classList.add('nt', 'in');
          reflow(imgs[0]);
          imgs[0].classList.remove('nt');
          cap.querySelector('b').textContent = '';
          cap.querySelector('span').textContent = '';
          rect(FULL);
          view.classList.add('chrome');
          later(() => show(0), 180);
          setBtn();
        }
        function close(instant) {
          if (open < 0) return;
          const n = open;
          open = -1;
          resume();
          clearTimers();
          dom.cancelAnimationFrame(raf);
          setBtn();
          view.classList.remove('chrome');
          v.classList.remove('open');
          /* the story's cover photo goes back into its thumbnail */
          const ti = thumbs[n].querySelector('img'),
            nxt = imgs[1 - front];
          if (!reduce.matches && !instant) {
            nxt.src = ti.src;
            nxt.style.objectPosition = ti.style.objectPosition;
            nxt.classList.add('nt');
            nxt.classList.remove('in');
            reflow(nxt);
            nxt.classList.remove('nt');
            reflow(nxt);
            nxt.classList.add('in');
            imgs[front].classList.remove('in');
            front = 1 - front;
          }
          const done = () => {
            closing = null;
            thumbs[n].classList.remove('lift');
            view.classList.remove('on');
            view.setAttribute('aria-hidden', 'true');
            imgs.forEach(im => im.classList.remove('in'));
          };
          if (instant || reduce.matches) {
            rect(thumbRect(n));
            done();
            return;
          }
          closing = dom.setTimeout(() => {
            rect(thumbRect(n));
            closing = dom.setTimeout(done, 880);
          }, 120);
        }
        thumbs.forEach((t, n) => dom.on(t, 'click', e => {
          if (!e.isTrusted) return;
          demoStop();
          if (!isOn(card) && !fullyVisible()) return;
          openStory(n);
          if (e.detail === 0) dom.setTimeout(() => closeB.focus({
            preventScroll: true
          }), 500);
        }));
        dom.on(closeB, 'click', e => {
          e.stopPropagation();
          close();
          if (e.detail === 0) dom.setTimeout(() => thumbs[0].focus({
            preventScroll: true
          }), 950);
        });
        dom.on(view.querySelector('.dnext'), 'click', () => {
          if (open < 0) return;
          resume();
          if (k < S[open][1].length - 1) show(k + 1);else close();
        });
        dom.on(view.querySelector('.dprev'), 'click', () => {
          if (open < 0) return;
          resume();
          show(Math.max(0, k - 1));
        });
        dom.on(view, 'keydown', e => {
          if (e.key === 'Escape') {
            close();
            thumbs[0].focus({
              preventScroll: true
            });
          }
        });
        dom.on(btn, 'click', e => {
          e.stopPropagation();
          if (open < 0) openStory(0);else if (paused) resume();else pause();
        });
        dom.on(btn, 'pointerenter', e => e.stopPropagation());
        const fullyVisible = () => {
          const r = card.getBoundingClientRect();
          return r.left >= 0 && r.right <= innerWidth;
        };
        /* hover cue: the unseen stories breathe once and send out a soft ripple */
        let autoIn = false; /* the stories play by themselves while the card is on screen */
        dom.on(card, 'pointerenter', e => {
          if (e.pointerType === 'touch' || open >= 0) return;
          v.classList.remove('cue');
          reflow(v);
          v.classList.add('cue');
          if (!autoIn) demoRun();
        });
        dom.on(card, 'pointerleave', e => {
          if (e.pointerType === 'touch') return;
          v.classList.remove('cue');
          if (autoIn) return;
          demoStop();
          close();
        });
        /* the demo: the cursor taps a story, it opens and plays; when it ends the next story is tapped */
        const dcur = demoCursor(v);
        let dtok = 0,
          dnext = 1;
        const dwait = (ms, my) => new Promise((r, j) => dom.setTimeout(() => my === dtok ? r() : j(0), ms));
        async function demoRun() {
          if (reduce.matches) return;
          const my = ++dtok;
          try {
            for (;;) {
              while (open >= 0 || closing) await dwait(250, my);
              await dwait(250, my);
              const th = thumbs[dnext],
                [x, y] = spot(v, th, .5, .55);
              dcur.show(440, 470);
              await dwait(40, my);
              dcur.move(x, y);
              await dwait(720, my);
              dcur.tap(x, y);
              th.classList.add('press');
              await dwait(160, my);
              th.classList.remove('press');
              openStory(dnext);
              dnext = (dnext + 1) % thumbs.length;
              await dwait(380, my);
              dcur.hide();
              while (open >= 0) await dwait(300, my);
            }
          } catch (e) {}
        }
        function demoStop() {
          dtok++;
          dcur.hide();
        }
        dom.on(btn, 'click', demoStop);
        new dom.IntersectionObserver(([en]) => {
          const want = en.isIntersecting;
          if (want === autoIn) return;
          autoIn = want;
          if (want) demoRun();else {
            demoStop();
            close();
          }
        }, {
          threshold: 0.6
        }).observe(card);
        setBtn();
        return {
          run() {
            if (lastI !== null && lastI !== i) {
              demoStop();
              close();
            }
            if (!inView) close();
            lastI = i;
          }
        };
      })();

      /* Entrance, once; pause what runs when the section leaves the screen */
      if ('IntersectionObserver' in window && !reduce.matches) {
        new dom.IntersectionObserver(es => es.forEach(e => {
          const was = inView;
          inView = e.isIntersecting;
          if (inView) {
            root.classList.remove('pre');
            if (!was && i === 0) dom.setTimeout(() => chat.enter(), chat.played ? 0 : 500);
          } else {
            mem.stop();
            chat.leave();
          }
          day.run();
        }), {
          threshold: 0.3
        }).observe(root.querySelector('.ak-pin'));
      } else {
        root.classList.remove('pre');
        inView = true;
        chat.resume();
      }
      go(0);
      setMode();
      mq.addEventListener ? dom.on(mq, 'change', setMode) : mq.addListener(setMode);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    })();
  }
  {
    /* ---- from s10_L6639.js ---- */

    /* Section spacing, Figma: 120px clear above the heading and below the cards. In the pinned layout the stage is centred
       in the viewport, so only the part of that 120px the centring does not already give is added outside the stage. */
    (() => {
      const root = document.getElementById('every-moment');
      if (!root) return;
      const top = root.querySelector('.ak-top'),
        view = root.querySelector('.ak-view');
      if (!top || !view) return;
      function space() {
        if (!root.classList.contains('scroll')) {
          root.style.paddingTop = root.style.paddingBottom = '';
          return;
        }
        const pin = root.querySelector('.ak-pin'),
          p = pin.getBoundingClientRect(),
          t = top.getBoundingClientRect();
        const low = view.getBoundingClientRect().bottom; /* the row's box, not the cards (they slide in from below) */
        const want = 120 * Math.min(1, innerWidth / 1440);
        const above = t.top - p.top,
          below = p.bottom - low; /* space the stage itself already leaves */
        root.style.paddingTop = Math.max(0, Math.round(want - above)) + 'px';
        root.style.paddingBottom = Math.max(0, Math.round(want - below)) + 'px';
      }
      new dom.MutationObserver(space).observe(root, {
        attributes: true,
        attributeFilter: ['class']
      });
      dom.on(window, 'resize', space);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(space);
      space();
    })();
    /* snippet pills borrow their thumbnails from images already on the page */
    document.querySelectorAll('#every-moment .fsn img[data-from]').forEach(i => {
      const s = document.querySelector('img[data-k="' + i.dataset.from + '"]');
      if (s && s.src) i.src = s.src;else i.closest('.fp-th').style.display = 'none';
    });
    /* Every moment: each card plays its demo on its own once it is on screen, no hover needed.
       Real hover in/out on a card is ignored so a passing pointer neither restarts nor stops a demo. */
    (() => {
      const root = document.getElementById('every-moment');
      if (!root) return;
      const cards = [...root.querySelectorAll('.ak-card')];
      if (!cards.length) return;
      const AUTO = Symbol('auto');
      const fire = (c, type) => {
        const e = new PointerEvent(type, {
          pointerType: 'mouse'
        });
        e[AUTO] = true;
        c.dispatchEvent(e);
      };
      ['pointerenter', 'pointerleave'].forEach(t => dom.on(root, t, e => {
        const c = e.target;
        if (c && c.classList && c.classList.contains('ak-card') && !e[AUTO] && e.pointerType !== 'touch') e.stopImmediatePropagation();
      }, true));
      let visible = false;
      const live = new Map(),
        timers = new Map();
      const LOOP = {
        'c-ask': 16000
      }; /* Faces runs its own detection loop */ /* short demos replay while the card stays on screen */
      function sync() {
        cards.forEach(c => {
          const want = visible && c.classList.contains('on');
          if (want === !!live.get(c)) return;
          live.set(c, want);
          dom.clearInterval(timers.get(c));
          if (want) {
            fire(c, 'pointerenter');
            const k = Object.keys(LOOP).find(n => c.classList.contains(n));
            if (k) timers.set(c, dom.setInterval(() => {
              if (live.get(c)) {
                fire(c, 'pointerleave');
                dom.setTimeout(() => live.get(c) && fire(c, 'pointerenter'), 400);
              }
            }, LOOP[k]));
          } else fire(c, 'pointerleave');
        });
      }
      const mo = new dom.MutationObserver(sync);
      cards.forEach(c => mo.observe(c, {
        attributes: true,
        attributeFilter: ['class']
      }));
      new dom.IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
      }, {
        threshold: 0.35
      }).observe(root.querySelector('.ak-pin') || root);
    })();
  }
  {
    /* ---- from s13_L6931.js ---- */

    /* Every moment: the pinned row measures how far it travels when its script first runs, which is before the later card-size styles
       apply. Re-measure once styles, fonts and the page have settled (and whenever the row changes size), so it travels to the last card. */
    (() => {
      const t = document.querySelector('#every-moment .ak-track');
      if (!t) return;
      const kick = () => dispatchEvent(new Event('resize'));
      dom.requestAnimationFrame(() => dom.requestAnimationFrame(kick));
      dom.on(window, 'load', kick);
      dom.setTimeout(kick, 1200);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(kick);
      if ('ResizeObserver' in window) {
        let w = 0;
        new dom.ResizeObserver(([e]) => {
          const nw = Math.round(e.target.scrollWidth);
          if (nw !== w) {
            w = nw;
            kick();
          }
        }).observe(t);
      }
    })();
  }
  {
    /* ---- from s14_L6966.js ---- */

    /* Faces known: the brackets glide from one face to the next while the card is on screen; Mom (as in Figma) is the resting state */
    (() => {
      const det = document.querySelector('#every-moment .fk-det');
      if (!det || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const card = det.closest('.ak-card'),
        nm = det.querySelector('.fk-nm');
      /* boxes on the 419 x 442 Figma frame */
      const FACES = [{
        n: 'Mom',
        x: 157,
        y: 178,
        w: 130,
        h: 80
      }, {
        n: 'Rahul',
        x: 230,
        y: 247,
        w: 104,
        h: 66
      }, {
        n: 'Dad',
        x: 305,
        y: 186,
        w: 110,
        h: 72
      }, {
        n: 'Milo',
        x: 101,
        y: 244,
        w: 120,
        h: 76
      }, {
        n: 'Myra',
        x: 124,
        y: 75,
        w: 96,
        h: 62
      }];
      const put = f => {
        for (const k of ['x', 'y', 'w', 'h']) det.style.setProperty('--' + k, f[k]);
      };
      let run = 0,
        live = false;
      const wait = (ms, r) => new Promise((res, rej) => dom.setTimeout(() => r === run && live ? res() : rej('stale'), ms));
      async function loop() {
        const r = ++run;
        try {
          await wait(1600, r);
          for (let i = 1;; i = (i + 1) % FACES.length) {
            const f = FACES[i];
            det.classList.remove('lk');
            det.classList.add('mv');
            await wait(120, r);
            put(f);
            await wait(820, r);
            nm.textContent = f.n;
            det.classList.remove('mv');
            void det.offsetWidth;
            det.classList.add('lk');
            await wait(2200, r);
          }
        } catch (e) {
          if (e !== 'stale') throw e;
        }
      }
      function rest() {
        run++;
        det.style.transition = 'none';
        det.classList.remove('mv', 'lk');
        put(FACES[0]);
        nm.textContent = FACES[0].n;
        void det.offsetWidth;
        det.style.transition = '';
      }
      let inView = false;
      const sync = () => {
        const want = inView && card.classList.contains('on');
        if (want === live) return;
        live = want;
        if (live) loop();else rest();
      };
      new dom.MutationObserver(sync).observe(card, {
        attributes: true,
        attributeFilter: ['class']
      });
      new dom.IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        sync();
      }, {
        threshold: 0.4
      }).observe(card);
      dom.on(document, 'visibilitychange', () => {
        if (document.hidden) {
          live = false;
          rest();
        } else sync();
      });
    })();
  }
  {
    /* ---- from s25_L8292.js ---- */

    (() => {
      const box = document.querySelector('#every-moment .c-alert .akc');
      if (!box) return;
      const v = box.querySelector('video'),
        rm = matchMedia('(prefers-reduced-motion: reduce)');
      let seen = false,
        tm = 0;
      const set = st => {
        box.dataset.st = st;
      };
      const start = () => {
        dom.clearTimeout(tm);
        set('play');
        try {
          v.currentTime = 0;
        } catch (e) {}
        const p = v.play();
        if (p) p.catch(() => {});
      };
      dom.on(v, 'ended', () => {
        set('done');
        tm = dom.setTimeout(() => {
          set('out');
          tm = dom.setTimeout(() => {
            tm = 0;
            if (seen) start();
          }, 500);
        }, rm.matches ? 6000 : 3800);
      });
      new dom.IntersectionObserver(es => es.forEach(e => {
        seen = e.isIntersecting;
        if (seen) {
          if (box.dataset.st === 'play') {
            const p = v.play();
            if (p) p.catch(() => {});
          } else if (!tm) start();
        } else {
          v.pause();
        }
      }), {
        threshold: 0.35
      }).observe(box);
    })();
  }
  {
    /* ---- from s32_L9009.js ---- */

    /* Variation 2 · Every moment cards: each runs its own short story on a loop while it is on screen */
    (() => {
      const html = document.documentElement,
        wait = ms => new Promise(r => dom.setTimeout(r, ms));
      const tap = async (vis, x, y) => {
        const t = vis.querySelector('.k5-tap');
        if (!t) return;
        t.style.setProperty('--tx', x + '%');
        t.style.setProperty('--ty', y + '%');
        t.classList.remove('go');
        void t.offsetWidth;
        t.classList.add('go');
        await wait(420);
      };
      const FLOWS = {
        'k5-face': async (v, ok) => {
          {
            const fv = v.querySelector('video');
            if (fv) {
              try {
                fv.currentTime = 0;
              } catch (e) {}
              const p = fv.play();
              if (p) p.catch(() => {});
            }
          }
          v.dataset.st = 'a';
          await wait(900);
          if (!ok()) return;
          v.dataset.st = 'warn';
          await wait(3000);
          if (!ok()) return;
          v.dataset.st = 'b';
          await wait(2600);
        },
        'k5-cry': async (v, ok) => {
          v.dataset.st = 'a';
          await wait(1500);
          if (!ok()) return;
          v.dataset.st = 'think';
          await wait(1200);
          if (!ok()) return;
          v.dataset.st = 'note';
          await wait(3000);
          if (!ok()) return;
          v.dataset.st = 'gone';
          await wait(750);
        },
        'k5-fall': async (v, ok) => {
          const at = el => {
            const r = el.getBoundingClientRect(),
              b = v.getBoundingClientRect();
            return [(r.left + r.width / 2 - b.left) / b.width * 100, (r.top + r.height / 2 - b.top) / b.height * 100];
          };
          v.dataset.st = 'idle';
          await wait(600);
          if (!ok()) return;
          v.dataset.st = 'bar';
          await wait(1600);
          if (!ok()) return;
          {
            const ex = v.querySelector('.k5-exp'),
              br = v.querySelector('.k5-bar');
            v.style.setProperty('--ch', Math.max(0, ex.offsetHeight - br.offsetHeight) / 2 + 'px');
          }
          await tap(v, ...at(v.querySelector('.k5-bar')));
          v.dataset.st = 'open';
          await wait(2400);
          if (!ok()) return;
          {
            const th = v.querySelector('.k5-th').getBoundingClientRect(),
              sc = v.querySelector('.k5-scr').getBoundingClientRect(),
              fu = v.querySelector('.k5-full'),
              k = sc.width / v.querySelector('.k5-scr').offsetWidth || 1;
            fu.style.transition = 'none';
            [['--fl', th.left - sc.left], ['--ft', th.top - sc.top], ['--fw', th.width], ['--fh', th.height]].forEach(([n, x]) => fu.style.setProperty(n, x / k + 'px'));
            void fu.offsetWidth;
            fu.style.transition = '';
          }
          await tap(v, ...at(v.querySelector('.k5-th')));
          v.dataset.st = 'full';
          await wait(3000);
        },
        'k5-mem': async (v, ok) => {
          if (v.dataset.st === 'swap') {
            v.dataset.st = 'hi';
            await wait(1300);
          } /* coming round again: the greeting is already in */else {
            v.dataset.st = 'idle';
            await wait(300);
            if (!ok()) return;
            v.dataset.st = 'hi';
            await wait(2200);
          }
          if (!ok()) return;
          v.dataset.st = 'row';
          await wait(1300);
          if (!ok()) return;
          v.dataset.st = 'drift';
          await wait(1100);
          if (!ok()) return;
          await tap(v, 32, 55);
          v.dataset.st = 'full';
          await wait(3200);
          if (!ok()) return;
          v.dataset.st = 'back';
          await wait(1300);
          if (!ok()) return; /* the photo closes back into its pill */
          v.dataset.st = 'swap';
          await wait(1000);
        },
        /* pills slide up and out as the greeting slides back in */
        'k5-story': async (v, ok) => {
          const bars = [...v.querySelectorAll('.k5-prog b')];
          bars.forEach(b => {
            b.className = '';
          });
          v.dataset.n = '0';
          v.dataset.st = 'pre';
          await wait(80);
          if (!ok()) return;
          v.dataset.st = 'idle';
          await wait(1900);
          if (!ok()) return;
          {
            const r = v.querySelector('.k5-st img').getBoundingClientRect(),
              b = v.getBoundingClientRect();
            await tap(v, (r.left + r.width / 2 - b.left) / b.width * 100, (r.top + r.height / 2 - b.top) / b.height * 100);
          }
          v.dataset.st = 'open';
          for (let n = 0; n < bars.length; n++) {
            v.dataset.n = String(n);
            bars[n].style.setProperty('--dur', '2.2s');
            void bars[n].offsetWidth;
            bars[n].className = 'run';
            await wait(2200);
            if (!ok()) return;
            bars[n].className = 'done';
            if (n < bars.length - 1) await tap(v, 85, 50);
          }
          await wait(300);
        }
      };
      document.querySelectorAll('#every-moment .ak-card.k5').forEach(card => {
        const v = card.querySelector('.ak-vis'),
          k = Object.keys(FLOWS).find(c => card.classList.contains(c));
        if (!k) return;
        let seen = false,
          run = 0;
        async function loop() {
          const id = ++run,
            ok = () => id === run && seen && html.classList.contains('v2');
          while (ok()) {
            await FLOWS[k](v, ok);
            if (!ok()) return;
            if (k === 'k5-mem') continue;
            v.dataset.st = 'reset';
            await wait(500);
          }
        }
        new dom.IntersectionObserver(es => es.forEach(e => {
          const was = seen;
          seen = e.isIntersecting;
          if (seen && !was) loop();
          if (!seen) run++;
        }), {
          threshold: 0.4
        }).observe(card);
      });
    })();
  }
  {
    /* ---- from s33_L9188.js ---- */

    /* play the card films only while their card is on screen */
    document.querySelectorAll('#every-moment .k5 video.k5-v').forEach(v => {
      new dom.IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting && document.documentElement.classList.contains('v2')) {
          v.preload = 'auto';
          const p = v.play();
          if (p) p.catch(() => {});
        } else v.pause();
      }), {
        threshold: 0.3
      }).observe(v.closest('.ak-card'));
    });
  }
  {
    /* ---- from s39_L9534.js ---- */

    (() => {
      const root = document.getElementById('every-moment');
      if (!root) return;
      const cards = [...root.querySelectorAll('.ak-card.k5')],
        html = document.documentElement,
        rm = matchMedia('(prefers-reduced-motion: reduce)');
      const SPEED = [260, 420, 180, 360, 240]; /* how far below the line each card starts */
      const ease = t => 1 - Math.pow(1 - t, 3);
      let raf = 0;
      function frame() {
        raf = 0;
        if (!html.classList.contains('v2') || rm.matches) {
          cards.forEach(c => c.style.removeProperty('--py'));
          return;
        }
        const top = root.getBoundingClientRect().top + (parseFloat(root.style.paddingTop) || 0);
        const r = Math.min(1, Math.max(0, top / (innerHeight * .9))); /* 1 as the section enters from below, 0 once it reaches the top */
        cards.forEach((c, i) => c.style.setProperty('--py', (ease(r) * SPEED[i % SPEED.length]).toFixed(1) + 'px'));
      }
      const ask = () => {
        if (!raf) raf = dom.requestAnimationFrame(frame);
      };
      dom.on(window, 'scroll', ask, {
        passive: true
      });
      dom.on(window, 'resize', ask);
      new dom.MutationObserver(ask).observe(html, {
        attributes: true,
        attributeFilter: ['class']
      });
      ask();
    })();
  }
  {
    /* ---- from s45_L10152.js ---- */

    /* Memories card: slide in, cursor to Family time, click, play it full screen, close; repeats while the card is on screen */
    (() => {
      const card = document.querySelector('#every-moment .k5-mm');
      if (!card) return;
      const vis = card.querySelector('.ak-vis'),
        tile = card.querySelector('.mc-v'),
        sv = card.querySelector('.mc-sv'),
        v = sv.querySelector('video'),
        bar = sv.querySelector('.mc-prog b'),
        cur = card.querySelector('.mm-cur'),
        html = document.documentElement,
        reduce = matchMedia('(prefers-reduced-motion: reduce)');
      const wait = ms => new Promise(r => dom.setTimeout(r, ms));
      let seen = false,
        run = 0,
        raf = 0;
      const st = s => {
        vis.dataset.mm = s;
      };
      const at = el => {
        const r = el.getBoundingClientRect(),
          b = vis.getBoundingClientRect();
        return [(r.left + r.width / 2 - b.left) / b.width * 100, (r.top + r.height / 2 - b.top) / b.height * 100];
      };
      const progress = () => {
        bar.style.setProperty('--pr', v.duration ? Math.min(1, v.currentTime / v.duration).toFixed(4) : 0);
        raf = dom.requestAnimationFrame(progress);
      };
      const playOnce = ok => new Promise(res => {
        let done = false;
        const fin = () => {
          if (done) return;
          done = true;
          dom.off(v, 'ended', fin);
          dom.clearInterval(chk);
          res();
        };
        dom.on(v, 'ended', fin);
        v.preload = 'auto';
        try {
          v.currentTime = 0;
        } catch (e) {}
        const p = v.play();
        if (p) p.catch(() => dom.setTimeout(fin, 4000));
        const chk = dom.setInterval(() => {
          if (!ok()) fin();
        }, 250);
        dom.setTimeout(fin, 15000);
      });
      async function cycle(ok) {
        st('pre');
        cur.style.setProperty('--cx', '86%');
        cur.style.setProperty('--cy', '92%');
        await wait(60);
        if (!ok()) return;
        st('in');
        await wait(1500);
        if (!ok()) return; /* moments slide in from the left */
        st('cur');
        await wait(350);
        if (!ok()) return; /* cursor appears ... */
        const [x, y] = at(tile);
        cur.style.setProperty('--cx', x + '%');
        cur.style.setProperty('--cy', y + '%');
        await wait(1100);
        if (!ok()) return; /* ... and glides to Family time */
        st('click');
        await wait(380);
        if (!ok()) return; /* click */
        sv.style.setProperty('--ox', x + '%');
        sv.style.setProperty('--oy', y + '%');
        bar.style.setProperty('--pr', 0);
        st('open');
        raf = dom.requestAnimationFrame(progress);
        await playOnce(ok);
        dom.cancelAnimationFrame(raf);
        bar.style.setProperty('--pr', 1);
        v.pause();
        if (!ok()) return;
        await wait(350);
        st('in');
        await wait(2000);
        if (!ok()) return; /* back to the grid for a moment */
        st('out');
        await wait(500);
      }
      async function loop() {
        const id = ++run,
          ok = () => id === run && seen && html.classList.contains('v2');
        while (ok()) await cycle(ok);
        if (vis.dataset.mm === 'open') {
          v.pause();
          st('in');
        }
      }
      if (reduce.matches) {
        st('in');
        return;
      }
      new dom.IntersectionObserver(es => es.forEach(e => {
        const was = seen;
        seen = e.isIntersecting;
        if (seen && !was) loop();
        if (!seen) {
          run++;
          dom.cancelAnimationFrame(raf);
          v.pause();
          st('pre');
        }
      }), {
        threshold: 0.4
      }).observe(card);
    })();
  }
  {
    /* ---- from the kids/pillow-fort script: the pillow-fort story plays from the start whenever it is the one open ---- */
    const play = v => {
      const p = v.play();
      if (p) p.catch(() => {});
    };
    const sv = document.querySelector('.k5-story .ak-vis'),
      sv0 = sv && sv.querySelector('.k5-sv-v');
    if (sv && sv0) new dom.MutationObserver(() => {
      const on = sv.dataset.st === 'open' && sv.dataset.n === '0';
      if (on && sv0.paused) {
        sv0.preload = 'auto';
        try {
          sv0.currentTime = 0;
        } catch (e) {}
        play(sv0);
      } else if (!on) sv0.pause();
    }).observe(sv, {
      attributes: true,
      attributeFilter: ['data-st', 'data-n']
    });
  }
}
