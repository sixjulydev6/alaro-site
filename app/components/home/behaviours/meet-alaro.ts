// @ts-nocheck
/* Ported from the static site's vanilla JS (Meet alaro: the scroll-driven scene cuts and the title wave).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initMeetAlaro(dom: DomScope) {
  const {document, window} = dom;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /* ---------- Variation 2 hero: match cut ---------- */
  // Every scene was resampled so the camera head sits at exactly the same point and size:
  // centre (50.719%, 39.281%) of a 1920 x 1080 frame, 5.375% of the frame wide.
  const mcTrack = document.getElementById('mc-track');
  const mcStage = document.getElementById('mc-stage');
  const mcWorld = document.getElementById('mc-world');
  const mcScenes = [...mcWorld.querySelectorAll('.mc-scene')];
  const mcCopy = document.getElementById('mc-copy');
  const mcBig = document.getElementById('mc-big'),
    mcSmall = document.getElementById('mc-small');
  const mcTag = document.getElementById('mc-tag').querySelector('span');
  // Home and shop scenes, all resampled to the same camera point. The first is fixed; the rest alternate
  // shop, home, shop... in a fresh random order on each visit.
  const MC_HOME = [{
    src: '/assets/inline/4696b417ef.webp',
    name: 'Afternoon at home',
    alt: 'alaro on a sideboard while a woman reads in the afternoon light'
  }, {
    src: '/assets/inline/86846f0d85.webp',
    name: 'Evening at home',
    alt: 'alaro on a sideboard in the evening, beside a lit lamp'
  }, {
    src: '/assets/inline/170a12f8cc.webp',
    name: 'Night',
    alt: 'alaro on a bedside cabinet at night'
  }];
  const MC_SHOP = [{
    src: '/assets/inline/dbe1c7ea46.webp',
    name: 'At the supermarket',
    alt: 'alaro on a supermarket counter beside the till'
  }, {
    src: '/assets/inline/bb2e8be4b5.webp',
    name: 'At the corner shop',
    alt: 'alaro on a corner shop counter between jars of snacks'
  }, {
    src: '/assets/inline/e69fa714b7.webp',
    name: 'At the grocery store',
    alt: 'alaro on a grocery store counter beside the scales'
  }];
  const shuffle = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const homes = shuffle(MC_HOME),
    shops = shuffle(MC_SHOP);
  const MC_LIST = [{
    src: '/assets/inline/ec5511a86b.webp',
    name: 'Morning at home',
    alt: 'alaro on a walnut sideboard in a sunlit living room'
  }];
  while (homes.length || shops.length) {
    if (shops.length) MC_LIST.push(shops.shift());
    if (homes.length) MC_LIST.push(homes.shift());
  }
  const MC_NAMES = MC_LIST.map(s => s.name);
  mcScenes.forEach((img, k) => {
    img.src = MC_LIST[k].src;
    img.alt = MC_LIST[k].alt;
    img.decoding = 'async';
  });
  const MC = {
    x: 0.50719,
    y: 0.39281,
    d: 0.05375
  };
  let mcShown = -1,
    mcLine = 0;
  function mcLayout() {
    const W = mcStage.clientWidth,
      H = mcStage.clientHeight;
    if (!W) return;
    // Cover the stage, keep the camera centred left to right and about 40% down.
    let ww = Math.max(W / (2 * (1 - MC.x)), H * 16 / 9),
      wh = ww * 9 / 16; // wide enough to centre the camera
    if (wh < H) {
      wh = H;
      ww = H * 16 / 9;
    }
    const left = Math.min(0, Math.max(W - ww, W / 2 - MC.x * ww));
    const top = Math.min(0, Math.max(H - wh, H * 0.4 - MC.y * wh));
    Object.assign(mcWorld.style, {
      width: ww + 'px',
      height: wh + 'px',
      left: left + 'px',
      top: top + 'px'
    });
    const d = MC.d * ww,
      headY = top + MC.y * wh;
    const big = Math.min(W * 0.2, Math.max(56, d * 2.1));
    mcCopy.style.setProperty('--mc-big', big + 'px');
    mcCopy.style.setProperty('--mc-small', Math.max(22, Math.min(big * 0.34, W * 0.075)) + 'px');
    mcCopy.style.top = headY + d * 1.48 + Math.max(18, d * 0.35) + 'px'; // just under the base
  }
  // On load the hero cuts quickly through every scene (the camera never moves), then settles on the first one.
  let mcIntro = false,
    mcIntroTimers = [];
  // Scenes cut quickly from one to the next, with an ease in and out.
  function mcSwitch(k) {
    mcShown = k;
    mcScenes.forEach((s, j) => s.classList.toggle('on', j === k));
  }
  function mcShow(k) {
    mcSwitch(k);
    mcTag.textContent = MC_NAMES[k];
  }
  function mcStopIntro() {
    mcIntroTimers.forEach(dom.clearTimeout);
    mcIntroTimers = [];
    mcIntro = false;
    mcStage.classList.remove('fast');
    mcShown = -1;
  }
  function mcPlayIntro() {
    mcStopIntro();
    if (reduce.matches || !document.documentElement.classList.contains('v2') || scrollY > 80 || mcTrack.getBoundingClientRect().top > 80) {
      mcFrame();
      return;
    }
    mcShow(0);
    Promise.all(mcScenes.map(s => (s.decode ? s.decode() : Promise.resolve()).catch(() => {}))).then(() => {
      if (!document.documentElement.classList.contains('v2') || scrollY > 80) return;
      mcIntro = true;
      mcStage.classList.add('fast');
      const STEP = 140,
        START = 450;
      const seq = [...Array(MC_LIST.length).keys()].slice(1).concat([0]);
      seq.forEach((k, j) => mcIntroTimers.push(dom.setTimeout(() => mcShow(k), START + j * STEP)));
      mcIntroTimers.push(dom.setTimeout(() => {
        mcStopIntro();
        mcFrame();
      }, START + seq.length * STEP + 400));
    });
  }
  function mcFrame() {
    if (!document.documentElement.classList.contains('v2')) return;
    if (mcIntro) return;
    const r = mcTrack.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - mcStage.clientHeight)));
    // Hold on the first scene with "meet alaro", then quick cuts through the rest.
    // A short hold on the first scene, then one scene for every short scroll.
    const n = MC_LIST.length - 1;
    const i = reduce.matches ? 0 : p < 0.1 ? 0 : Math.min(n, 1 + Math.floor((p - 0.1) / (0.9 / n)));
    if (i !== mcShown) {
      mcSwitch(i);
      mcTag.textContent = MC_NAMES[i];
    }
    const line = 0; /* "Get alaro" stays up the whole way; the "Quietly there" line is no longer shown */
    if (line !== mcLine) {
      mcLine = line;
      mcBig.classList.toggle('on', line === 0);
      mcSmall.classList.toggle('on', line === 1);
    }
  }
  mcLayout();
  mcFrame();
  dom.on(window, 'resize', () => {
    mcLayout();
    mcFrame();
  });
  let mcTick = false;
  dom.on(window, 'scroll', () => {
    if (mcIntro && scrollY > 40) {
      mcStopIntro();
      mcFrame();
      return;
    } // scrolling takes over from the intro
    if (mcTick) return;
    mcTick = true;
    dom.requestAnimationFrame(() => {
      mcFrame();
      mcTick = false;
    });
  }, {
    passive: true
  });
  mcPlayIntro();
  /* ---------- "meet alaro": the letters ride a soft wave under the cursor ---------- */
  (() => {
    if (reduce.matches) return;
    const heads = [document.getElementById('mc-big')].filter(Boolean).map(el => {
      el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
      const nodes = [],
        letters = [],
        tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) nodes.push(tw.currentNode);
      nodes.forEach(n => {
        const frag = document.createDocumentFragment();
        for (const c of n.textContent) {
          if (/\s/.test(c)) {
            frag.append(c);
            continue;
          }
          const s = document.createElement('span');
          s.className = 'ch';
          s.setAttribute('aria-hidden', 'true');
          s.textContent = c;
          frag.append(s);
          letters.push(s);
        }
        n.replaceWith(frag);
      });
      return {
        el,
        letters,
        energy: 0,
        phase: 0,
        px: 0
      };
    });
    // Only the letter under the cursor lifts, and its neighbours a little; each eases back as the cursor moves on,
    // so sweeping across the word leaves a soft wave behind it.
    let raf = 0;
    const step = () => {
      raf = 0;
      let live = false;
      heads.forEach(h => {
        const fs = parseFloat(getComputedStyle(h.el).fontSize) || 100;
        h.letters.forEach(s => {
          let target = 0;
          if (h.inside) {
            const r = s.getBoundingClientRect(),
              dx = (r.left + r.width / 2 - h.px) / fs;
            target = -0.1 * fs * Math.exp(-(dx * dx) / (2 * 0.26 * 0.26));
          }
          s.cur = (s.cur || 0) + (target - (s.cur || 0)) * 0.16;
          if (Math.abs(s.cur) < 0.04 && !target) {
            if (s.cur) {
              s.cur = 0;
              s.style.transform = '';
            }
            return;
          }
          live = true;
          s.style.transform = `translateY(${s.cur.toFixed(2)}px)`;
        });
      });
      if (live) raf = dom.requestAnimationFrame(step);
    };
    dom.on(window, 'pointermove', e => {
      if (e.pointerType === 'touch') return;
      heads.forEach(h => {
        const r = h.el.getBoundingClientRect();
        const padY = r.height * 0.2;
        h.inside = !!r.width && getComputedStyle(h.el).visibility !== 'hidden' && e.clientX >= r.left - 10 && e.clientX <= r.right + 10 && e.clientY >= r.top - padY && e.clientY <= r.bottom + padY;
        h.px = e.clientX;
      });
      if (!raf) raf = dom.requestAnimationFrame(step);
    }, {
      passive: true
    });
    dom.on(document, 'pointerleave', () => {
      heads.forEach(h => {
        h.inside = false;
      });
      if (!raf) raf = dom.requestAnimationFrame(step);
    });
  })();
}
