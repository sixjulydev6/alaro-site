// @ts-nocheck
/* The business page scripts, from ../_original-static-site/for-business.html (generated), each run through useDomBehaviour():
   `document` only sees the section's own markup, and every listener, timer, frame and observer is removed on unmount.
   Left out: the old nav, cart, sticky bar, pre-book sheet, colour picker and FAQ (the storefront has its own). */
import type {DomBehaviour} from '~/lib/useDomBehaviour';

export const BUSINESS_A_BEHAVIOURS: DomBehaviour[] = [
  // script 0
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

        (() => {
          const hero = document.querySelector('#top.bh-static');
          const buttons = [...document.querySelectorAll('#top.bh-static [data-bh-scene]')];
          const alternateScene = hero?.querySelector('.bh-scene-alt');
          const sceneSwitch = hero?.querySelector('.bh-scene-switch');
          const activeDot = sceneSwitch?.querySelector('.bh-dot-active');
          if (!hero || buttons.length !== 2 || !alternateScene || !sceneSwitch || !activeDot) return;
          const defaultCallouts = [...hero.querySelectorAll('.bh-callout, .bh-footfall-answer')];
          hero.dataset.bhScene = 'default';
          const selectScene = button => {
            const scene = button.dataset.bhScene;
            const isAlternate = scene === 'alternate';
            hero.dataset.bhScene = scene;
            activeDot.style.transform = `translateX(${isAlternate ? 17 : 0}px)`;
            alternateScene.setAttribute('aria-hidden', String(!isAlternate));
            alternateScene.style.opacity = isAlternate ? '1' : '0';
            alternateScene.style.visibility = 'visible';
            defaultCallouts.forEach(callout => {
              callout.style.opacity = isAlternate ? '0' : '1';
              callout.style.visibility = 'visible';
            });
            buttons.forEach(option => {
              const active = option === button;
              option.setAttribute('aria-pressed', String(active));
            });
          };
          /* as on the reference: the two slides move on by themselves every 20.5s while the hero is in view (held while a dot has keyboard focus) */
          const reduce = matchMedia('(prefers-reduced-motion: reduce)');
          let timer = 0, held = false, seen = true;
          const stop = () => { clearTimeout(timer); timer = 0; };
          const go = () => { stop(); if (!reduce.matches && !held && seen && !globalThis.document.hidden) timer = setTimeout(() => {
            const next = buttons.find(b => b.dataset.bhScene !== hero.dataset.bhScene); if (next) selectScene(next); go(); }, 20500); };
          buttons.forEach(button => {
            dom.on(button, 'click', () => { selectScene(button); go(); });
            dom.on(button, 'focus', () => { held = true; stop(); });
            dom.on(button, 'blur', () => { held = false; go(); });
          });
          /* Priya's ring follows the slide 2 photo (1671 x 941, background cover, centred): her face is 12.25% across, 42.5% down */
          const back = hero.querySelector('.bh-back'), priya = hero.querySelector('.bh-alt-priya');
          const placePriya = () => { if (!back || !priya) return; const b = back.getBoundingClientRect(), op = alternateScene.offsetParent; if (!b.width || !op) return;
            const pr = op.getBoundingClientRect(), a = { left: pr.left + op.clientLeft + alternateScene.offsetLeft, top: pr.top + op.clientTop + alternateScene.offsetTop };   /* untransformed: the slide sits 22px aside while hidden */
            const k = Math.max(b.width / 1671, b.height / 941), dw = 1671 * k, dh = 941 * k, x0 = b.left - a.left + (b.width - dw) / 2, y0 = b.top - a.top + (b.height - dh) / 2;
            const w = .077 * dw, h = .0896 * dw, cx = x0 + .1225 * dw, cy = y0 + .425 * dh;
            Object.assign(priya.style, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px', aspectRatio: 'auto' }); };
          /* slide 1, as on the reference: Ravi's ring sits on his face (17.35% across, 32% down the photo, head to chin) and the Attendance card just below it */
          const ravi = hero.querySelector('.bh-attendance-face'), card = hero.querySelector('.bh-callout-attendance');
          const placeRavi = () => { if (!back || !ravi || !card) return;
            const clear = () => { ['left', 'top', 'width', 'height', 'aspectRatio', 'visibility'].forEach(k => { ravi.style[k] = ''; }); ['left', 'top'].forEach(k => { card.style[k] = ''; }); };
            if (!matchMedia('(min-width: 640px)').matches) return clear();
            const b = back.getBoundingClientRect(), op = ravi.offsetParent; if (!b.width || !op) return;
            const pr = op.getBoundingClientRect(), ox = b.left - pr.left - op.clientLeft, oy = b.top - pr.top - op.clientTop;
            const k = Math.max(b.width / 1671, b.height / 941), dw = 1671 * k, dh = 941 * k, x0 = ox + (b.width - dw) / 2, y0 = oy + (b.height - dh) / 2;
            const fw = .092 * dw, fh = .11 * dw, cx = x0 + .1735 * dw, cy = y0 + .32 * dh, L = cx - fw / 2, T = cy - fh / 2, B = cy + fh / 2;
            Object.assign(ravi.style, { left: L + 'px', top: T + 'px', width: fw + 'px', height: fh + 'px', aspectRatio: 'auto', visibility: cx < fw * .3 ? 'hidden' : '' });
            const ch = card.offsetHeight, below = oy + b.height - 14 - ch >= B + 12;
            Object.assign(card.style, { left: Math.max(ox + 14, L - 6) + 'px', top: (below ? B + 12 : Math.max(oy + 74, T - 12 - ch)) + 'px' }); };
          const placeAll = () => { placePriya(); placeRavi(); };
          placeAll(); new ResizeObserver(placeAll).observe(hero); if (globalThis.document.fonts) globalThis.document.fonts.ready.then(placeRavi);
          new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; go(); }), { threshold: 0.25 }).observe(hero);
          dom.on(globalThis.document, 'visibilitychange', go);
          go();
        })();

        (() => {
          const tile = document.querySelector('#more .mf-sda'); if (!tile) return;
          const box = tile.querySelector('.sda'), cards = [...box.querySelectorAll('.sda-n')], sel = cards[0], v = sel.querySelector('video'), tapDot = box.querySelector('.sda-tap');
          const reduce = matchMedia('(prefers-reduced-motion: reduce)');
          const wait = ms => new Promise(r => setTimeout(r, ms));
          let run = 0, seen = false;
          const reset = () => { box.dataset.st = 'idle'; cards.forEach(c => c.classList.remove('in', 'sel')); v.pause(); };
          const settle = () => { box.dataset.st = 'idle'; cards.forEach(c => { c.classList.add('in'); c.classList.remove('sel'); }); };
          async function loop() {
            const id = ++run, ok = () => id === run && seen;
            if (reduce.matches) { settle(); return; }
            while (ok()) {
              reset(); await wait(500); if (!ok()) return;
              /* the four alerts arrive one after another */
              for (const c of cards) { c.classList.add('in'); await wait(650); if (!ok()) return; }
              await wait(1200); if (!ok()) return;
              /* alaro taps the after-hours alert open: its detail and clip */
              const r = sel.getBoundingClientRect(), b = box.getBoundingClientRect();
              tapDot.style.setProperty('--tx', (r.left + r.width * .5 - b.left) / b.width * 100 + '%'); tapDot.style.setProperty('--ty', (r.top + r.height * .5 - b.top) / b.height * 100 + '%');
              tapDot.classList.remove('go'); void tapDot.offsetWidth; tapDot.classList.add('go'); await wait(420); if (!ok()) return;
              sel.classList.add('sel'); box.dataset.st = 'open';
              v.preload = 'auto'; try { v.currentTime = 0; } catch (e) {} const p = v.play(); if (p) p.catch(() => {});
              await wait(6000); if (!ok()) return;
              cards.forEach(c => c.classList.remove('in')); await wait(600);
            }
          }
          new IntersectionObserver(es => es.forEach(e => { const was = seen; seen = e.isIntersecting; if (seen && !was) loop(); if (!seen) { run++; v.pause(); } }), { threshold: 0.4 }).observe(tile);
          /* keep this card's text block level with the Watch on float card beside it: both text areas take the taller one's height */
          const level = () => { const pair = [document.querySelector('#more .mf-float .mf-txt'), tile.querySelector('.mf-txt')].filter(Boolean);
            pair.forEach(e => { e.style.minHeight = ''; }); if (pair.length < 2 || innerWidth <= 760) return;
            const h = Math.max(...pair.map(e => e.offsetHeight)); pair.forEach(e => { e.style.minHeight = h + 'px'; }); };
          addEventListener('resize', level); addEventListener('load', level);
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', level); else requestAnimationFrame(level);
          if (document.fonts) document.fonts.ready.then(level);
        })();
        
  },
  // script 1
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const visible = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && !document.hidden; };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ================= Purchase configuration =================
     Product price is ₹2,999 incl. GST; MRP ₹6,000 incl. GST.
     Bundles of 2 and 4 are planned for Phase 1; their discounts are not final, so `price` stays null
     until the client confirms them. Set a number (incl. GST) and the UI picks it up everywhere. */
  const PRICING = { base: 2541.53, gstRate: 0.18, total: 2999, mrp: 6000 };
  const BUNDLES = [{"id": "1", "n": 1, "label": "1 camera", "price": 2999}, {"id": "2", "n": 2, "label": "Bundle of 2", "price": null}, {"id": "4", "n": 4, "label": "Bundle of 4", "price": null}];
  const COLOURS = { white: 'White', red: 'Red', black: 'Black' };
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const qp = new URLSearchParams(location.search);
  let MODE = qp.get('mode') === 'buy' ? 'buy' : 'prebook';   // launch state: ?mode=buy switches every CTA and the form to Buy now
  let colour = 'white', bundle = BUNDLES[0];

  /* ---------- 02 Study 16: zoom between questions ---------- */
  const zwEl = $('#zw'), zwWorld = $('#zw-world'), zwVeil = $('#zw-veil'), zwPauseBtn = $('#zw-pause');
  const IMGS = {"b-counter": "/bz/18-df33f7ba52.jpg", "b-open": "/bz/19-3879039f42.jpg", "b-help": "/bz/20-9f0b475fd5.jpg", "b-close": "/bz/21-ac4d330e27.jpg", "b-studio": "/bz/22-25bcdb4563.jpg", "b-cafe": "/bz/23-cede745873.jpg", "b-office": "/bz/24-b3bdca3a93.jpg", "u-open": "/bz/25-cb05817744.jpg", "u-desk": "/bz/26-f1810298a2.jpg", "u-familiar": "/bz/27-9f6f5bddb0.jpg", "u-quiet": "/bz/28-08324fe5b7.jpg", "u-wrap": "/bz/29-f1e2c28f71.jpg", "shop-open": "/bz/30-342d438f43.jpg"};
  $$('img[data-im]').forEach(i => { i.src = IMGS[i.dataset.im]; });
  const PH = [{"k": "u-open", "pos": "52% 40%", "z": 1}, {"k": "u-desk", "pos": "62% 45%", "z": 1}, {"k": "u-familiar", "pos": "52% 40%", "z": 1}, {"k": "u-quiet", "pos": "55% 38%", "z": 1}, {"k": "u-wrap", "pos": "45% 50%", "z": 1}, {"k": "b-counter", "pos": "52% 45%", "z": 1}, {"k": "b-open", "pos": "60% 42%", "z": 1}, {"k": "b-help", "pos": "28% 45%", "z": 1}, {"k": "shop-open", "pos": "88% 30%", "z": 1.1}, {"k": "b-counter", "pos": "12% 62%", "z": 1.1}, {"k": "u-desk", "pos": "18% 45%", "z": 1.1}, {"k": "b-help", "pos": "76% 40%", "z": 1.15}, {"k": "b-counter", "pos": "92% 45%", "z": 1.1}, {"k": "u-quiet", "pos": "20% 70%", "z": 1.2}];
  const easeIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const PATH = [[3, 2, 0], [5, 1, 1], [2, 3, 2], [1, 1, 3], [4, 3, 4]];   // the camera visits these cells in turn: [column, row, moment]
  const QS = [   // demonstration prompts (illustrative)
    { ask: 'When did we open today?', a: 'Opened at 9:02 AM', s: 'Front door · sign turned to Open' },
    { ask: 'Show me customers at the counter this morning.', a: '4 moments at the counter', s: 'Latest at 11:40 AM · front counter' },
    { ask: 'Who stopped by after lunch?', a: 'A familiar face stopped by', s: '2:15 PM · front counter' },
    { ask: 'Was the store quiet this afternoon?', a: 'Quiet from 3:00 to 4:30 PM', s: 'Top shelves restocked' },
    { ask: 'How did the day wrap up?', a: 'Closed up at 9:41 PM', s: 'Counter cleared · all quiet since' },
  ];

  const COLS = 7, ROWS = 5, AR = 844 / 1114;
  const SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  const cards = [];
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    const fixed = PATH.find(p => p[0] === c && p[1] === r), q = fixed ? QS[fixed[2]] : null;
    const ph = fixed ? PH[fixed[2]] : PH[5 + (c * 4 + r * 3 + 1) % (PH.length - 5)];
    const el = document.createElement('div'); el.className = 'zw-card';
    el.innerHTML = `<img alt="" decoding="async"><div class="zw-reply"><i>a</i><div><b></b><span></span></div></div><div class="zw-ask"><span class="zw-text"></span><button type="button" class="zw-send" tabindex="-1" aria-label="Send question">${SEND}</button></div>`;
    if (q) { $('.zw-reply b', el).textContent = q.a; $('.zw-reply span', el).textContent = q.s; }
    $('img', el).src = IMGS[ph.k]; if (ph.z) $('img', el).style.transform = `scale(${ph.z})`; $('img', el).style.objectPosition = ph.pos || '50% 50%';
    zwWorld.append(el);
    cards.push({ el, c, r, ask: $('.zw-ask', el), text: $('.zw-text', el), prompt: q ? q.ask : '', len: -1, cx: 0, cy: 0 });
  }
  const focus = PATH.map(([c, r]) => cards.find(k => k.c === c && k.r === r));
  let zgeo = null;
  function zlayout() {
    const W = zwEl.clientWidth, H = zwEl.clientHeight;
    const ch = Math.round(Math.min(.84 * H, .82 * W / AR)), cw = Math.round(ch * AR), gx = Math.round(cw * 1.14), gy = Math.round(ch * 1.1);
    cards.forEach(k => { const x = k.c * gx, y = k.r * gy + (k.c % 2 ? gy / 2 : 0); k.el.style.cssText = `left:${x}px;top:${y}px;width:${cw}px;height:${ch}px`; k.cx = x + cw / 2; k.cy = y + ch / 2; });
    zwWorld.style.width = (COLS * gx) + 'px'; zwWorld.style.height = (ROWS * gy + gy / 2) + 'px';
    zgeo = { W, H, far: Math.max(H / (3.1 * gy), W / (6 * gx)) };
  }
  zlayout();
  /* Library timing: hold 2 s with a slow push-in while the question types and sends; one 2.3 s flight to the next moment */
  const HOLD = 3800, FLY = 2300, LEG = HOLD + FLY, TYPE = 42, SEND_AT = 1500, REPLY_AT = 1750;   // the hold leaves time to read Alaro’s answer
  let clock = 0, last = 0, paused = false, shown = null, asking = null, legShown = -1;
  const easeS = x => .5 - .5 * Math.cos(Math.PI * x);
  const setText = (k, n) => { if (n === k.len) return; k.len = n; k.text.textContent = k.prompt.slice(0, n); k.ask.classList.toggle('full', n === k.prompt.length && n > 0); };
  const setFocus = k => { if (shown === k) return; shown?.el.classList.remove('focus', 'answered'); k.el.classList.add('focus'); shown = k; };
  const setAsking = k => { if (asking === k) return; asking?.el.classList.remove('asking'); k?.el.classList.add('asking'); asking = k; };
  const cam = (x, y, s, veil) => { zwWorld.style.transform = `translate3d(${(zgeo.W / 2 - x * s).toFixed(2)}px, ${(zgeo.H / 2 - y * s).toFixed(2)}px, 0) scale(${s.toFixed(5)})`; zwVeil.style.opacity = veil.toFixed(3); };
  function zframe() {
    const leg = Math.floor(clock / LEG), t = clock - leg * LEG;
    const A = focus[leg % focus.length], B = focus[(leg + 1) % focus.length], push = 1.035;
    if (leg !== legShown) { legShown = leg; cards.forEach(k => { if (k !== A) { setText(k, 0); k.ask.classList.remove('sent'); k.el.classList.remove('replied'); } }); }
    if (t < HOLD) {
      setFocus(A); setAsking(A);
      A.el.classList.add('answered');   // the moment in view carries the slow brand radiance
      setText(A, t >= REPLY_AT ? A.prompt.length : Math.max(0, Math.min(A.prompt.length, Math.floor((leg === 0 ? t - 250 : t + FLY * .38) / TYPE))));
      cam(A.cx, A.cy, 1 + (push - 1) * easeS(t / HOLD), .78);
      A.ask.classList.toggle('sent', t > SEND_AT && t < SEND_AT + 350);
      A.el.classList.toggle('replied', t >= REPLY_AT);
      return;
    }
    A.ask.classList.remove('sent');
    // the centre glides from A to B while the zoom dips out over the wall and back in, all on one curve
    const u = (t - HOLD) / FLY, p = easeIO(u), dip = Math.sin(Math.PI * easeS(u));
    const s = Math.exp(Math.log(push) * (1 - p) + Math.log(zgeo.far) * dip);
    setFocus(u < .5 ? A : B);
    if (u > .1) A.el.classList.remove('answered', 'replied');
    setAsking(u < .12 ? A : u > .56 ? B : null);
    if (u > .3) setText(B, Math.max(0, Math.min(B.prompt.length, Math.floor((t - HOLD - FLY * .62) / TYPE))));
    cam(A.cx + (B.cx - A.cx) * p, A.cy + (B.cy - A.cy) * p, s, .78 * Math.pow(1 - dip, 2));
  }
  function zstill() {   // reduced motion: the first moment at rest, its question shown
    const k = focus[0]; setFocus(k); setAsking(k); setText(k, k.prompt.length); k.el.classList.add('answered', 'replied'); cam(k.cx, k.cy, 1, .78);
  }
  if (reduce.matches) zstill(); else zframe();
  addEventListener('resize', () => { zlayout(); reduce.matches ? zstill() : zframe(); });
  // touch: tapping the wall pauses or resumes, like the button
  zwEl.addEventListener('click', e => {
    // the orange arrow sends the question: Alaro answers straight away, and the moment holds so it can be read
    const send = e.target.closest('.zw-send');
    if (send) {
      e.stopPropagation();
      const card = cards.find(k => k.el.contains(send));
      if (!card || !card.el.classList.contains('asking')) return;
      if (reduce.matches) { setText(card, card.prompt.length); card.el.classList.add('replied'); return; }
      const leg = Math.floor(clock / LEG), t = clock - leg * LEG;
      if (t < HOLD) clock = leg * LEG + SEND_AT + 1;   // the press, then the reply
      card.ask.classList.add('sent'); setTimeout(() => card.ask.classList.remove('sent'), 300);
      if (paused) zwPauseBtn.click();
      zframe(); return;
    }
    if (!reduce.matches) zwPauseBtn.click();
  });
  zwPauseBtn.addEventListener('click', e => {
    e.stopPropagation();
    paused = !paused; zwEl.classList.toggle('paused', paused);
    zwPauseBtn.setAttribute('aria-pressed', String(paused)); zwPauseBtn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    $('#zw-pause-icon').innerHTML = paused ? '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/>' : '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
  });

  /* ---------- 01 Hero: Study 02, full screen to pill (Brand Motion Library code, as in the library) ---------- */
  const vert = `
    attribute vec2 a;
    varying vec2 vUv;
    void main() { vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;

  const frag = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uMode;
    uniform vec3 uC1, uC2, uC3;
    uniform vec2 uCenter;

    const float TAU = 6.28318;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
                 mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
      return v;
    }
    // Signed distance to a stadium (pill) centred at the origin, horizontal or vertical.
    float sdPill(vec2 p, vec2 hs) {
      float r = min(hs.x, hs.y);
      vec2 q = abs(p) - hs + r;
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    }
    // Wrapped angular distance.
    float angDist(float a, float b) { return mod(a - b + 3.14159, TAU) - 3.14159; }
    // Three colours on a loop: 1 -> 2 -> 3 -> 1.
    vec3 loop3(float p) {
      p = fract(p) * 3.0;
      if (p < 1.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, p));
      if (p < 2.0) return mix(uC2, uC3, smoothstep(0.0, 1.0, p - 1.0));
      return mix(uC3, uC1, smoothstep(0.0, 1.0, p - 2.0));
    }
    // Three colours in a row: 1 -> 2 -> 3.
    vec3 ramp3(float p) {
      p = clamp(p, 0.0, 1.0);
      return p < 0.5 ? mix(uC1, uC2, smoothstep(0.0, 0.5, p)) : mix(uC2, uC3, smoothstep(0.5, 1.0, p));
    }
    // Screen-style combine, so overlapping glows never clip or seam.
    float screen(float a, float b) { return 1.0 - (1.0 - a) * (1.0 - b); }

    void main() {
      vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
      vec2 px = uv * uRes;
      vec2 c = px - uRes * 0.5;
      float h = min(uRes.x, uRes.y);   // short side: keeps every effect in proportion
      float t = uTime;
      float strength = 0.55;
      vec2 refr = vec2(0.0);           // lens offset for the glass rings
      float ringLight = 0.0;

      float depth = max(-sdPill(c, uRes * 0.5), 0.0);   // px inward from the edge
      float ang = atan(c.y, c.x);
      float n1 = fbm(uv * vec2(2.4, 1.6) + vec2(t * 0.16, -t * 0.11));
      float n2 = fbm(uv * vec2(5.0, 3.5) - vec2(t * 0.22, t * 0.09) + 7.3);
      float d = depth + n2 * n2 * h * 0.05;              // irregular inner boundary

      float g;
      vec3 tint;

      if (uMode < 0.5) {
        // Orbit: colours circulate; three swells travel round with them.
        float lobes = 0.5 + 0.5 * sin(ang * 3.0 - t * 1.0 + n1 * 2.5);
        float reach = h * (0.014 + 0.11 * lobes * lobes);
        g = exp(-d / reach);
        tint = loop3(ang / TAU - t / 14.0 + (n1 - 0.5) * 0.3);
      } else if (uMode < 1.5) {
        // Tide: a wave rolls along the bottom, a lighter echo along the top.
        float x = uv.x * TAU;
        float crest = 0.10 + 0.055 * sin(x * 1.3 - t * 1.57) + 0.03 * sin(x * 2.7 + t * 1.1) + 0.05 * (n1 - 0.5);
        float echo  = 0.05 + 0.03 * sin(x * 1.1 + t * 1.2 + 1.7) + 0.02 * sin(x * 3.0 - t * 0.8);
        float warp = n2 * n2 * 0.04;
        float low  = exp(-max(1.0 - uv.y + warp, 0.0) / max(crest, 0.02));
        float high = 0.7 * exp(-max(uv.y + warp, 0.0) / max(echo, 0.015));
        float rim  = 0.6 * exp(-d / (h * 0.02));
        g = screen(screen(low, high), rim);
        tint = ramp3(0.5 + 0.5 * sin(uv.x * 4.0 - t * 0.7 + (1.0 - uv.y) * 2.2 + n1 * 2.0));
      } else if (uMode < 2.5) {
        // Drift: three pools wander the rim at their own pace and breathe.
        float a1 = t * 0.32;
        float a2 = -t * 0.24 + 2.1;
        float a3 = t * 0.15 + 4.2 + sin(t * 0.37) * 0.9;
        float w1 = exp(-pow(angDist(ang, a1) / 0.95, 2.0));
        float w2 = exp(-pow(angDist(ang, a2) / 0.85, 2.0));
        float w3 = exp(-pow(angDist(ang, a3) / 1.05, 2.0));
        float g1 = w1 * exp(-d / (h * (0.025 + 0.10 * (0.5 + 0.5 * sin(t * 1.05)))));
        float g2 = w2 * exp(-d / (h * (0.025 + 0.10 * (0.5 + 0.5 * sin(t * 0.80 + 2.0)))));
        float g3 = w3 * exp(-d / (h * (0.025 + 0.10 * (0.5 + 0.5 * sin(t * 0.70 + 4.0)))));
        float base = 0.35 * exp(-d / (h * 0.018));
        g = screen(screen(screen(g1, g2), g3), base);
        vec3 baseTint = loop3(ang / TAU + t * 0.02);
        tint = (uC1 * g1 + uC2 * g2 + uC3 * g3 + baseTint * base * 0.5) / (g1 + g2 + g3 + base * 0.5 + 1e-4);
      } else if (uMode < 3.5) {
        // Smart recording: the rim breathes like a live light, a level-meter wave runs round it,
        // and fine ripples travel outward to the edge.
        float breathe = 0.65 + 0.35 * sin(t * 2.4);
        float meter = 0.5 + 0.5 * sin(ang * 7.0 - t * 3.0) * sin(ang * 3.0 + t * 1.3 + n1 * 3.0);
        float reach = h * (0.03 + 0.10 * breathe * (0.35 + 0.65 * meter));
        float ripple = 0.5 + 0.5 * sin(depth / h * 40.0 + t * 5.0);
        g = exp(-d / reach) * (0.72 + 0.28 * ripple);
        tint = ramp3(0.2 + 0.45 * meter);
        strength = 0.72;
      } else if (uMode < 4.5) {
        // Person recognition: glass rings ripple outward from between the two faces.
        // The rings sit on top of the photo; the photo itself is never bent or blurred.
        vec2 ctr = uCenter * uRes;
        g = 0.0;
        tint = uC1;
        for (int k = 0; k < 3; k++) {
          float s = fract(t / 4.2 + float(k) / 3.0);
          float sd = sdPill(px - ctr, uRes * 0.5 * (0.18 + 0.9 * s));
          float life = sin(3.14159 * s);
          float stroke = exp(-abs(sd) / (h * 0.004)) * life;
          float lens = exp(-abs(sd + h * 0.03) / (h * 0.03)) * life;
          float inside = (1.0 - smoothstep(-h * 0.002, h * 0.002, sd)) * life;   // frosted fill within the ring
          ringLight += stroke * 0.95 + lens * 0.12 + inside * 0.035;
        }
        strength = 0.4;
      } else {
        // Moment update: a rim that swells and sends soft ripples inward.
        float swell = 0.5 + 0.5 * sin(ang * 2.0 + t * 0.7 + n1 * 2.0);
        float reach = h * (0.05 + 0.08 * swell);
        float ripple = 0.5 + 0.5 * sin(d / h * 26.0 - t * 3.2);
        g = exp(-d / reach) * (0.6 + 0.4 * ripple);
        tint = loop3(ang / TAU + t * 0.03 + (n1 - 0.5) * 0.3);
        strength = 0.6;
      }

      float veil = pow(clamp(g, 0.0, 1.0), 1.3);

      // Frosted blur that grows toward the rim.
      vec2 suv = clamp(uv - refr / uRes, 0.0, 1.0);
      vec3 col = texture2D(uTex, suv).rgb;
      if (veil > 0.01) {
        float rad = veil * h * 0.03;
        float jit = hash(px) * TAU; // per-pixel rotation hides the sample pattern
        vec3 acc = vec3(0.0);
        for (int i = 0; i < 16; i++) {
          float fi = float(i);
          float r = sqrt((fi + 0.5) / 16.0) * rad;
          float th = fi * 2.39996 + jit;
          acc += texture2D(uTex, clamp(suv + vec2(cos(th), sin(th)) * r / uRes, 0.0, 1.0)).rgb;
        }
        col = acc / 16.0;
      }

      col = mix(col, tint, veil * strength);
      col += uC1 * ringLight * 0.6;
      gl_FragColor = vec4(col, 1.0);
    }`;
  const css = getComputedStyle(document.documentElement);
  const rgb = name => { const hex = css.getPropertyValue(name).trim().replace('#', ''); return [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255); };
  const clockTime = now => (reduce.matches ? 6.0 : now / 1000 + 6.0);
  // One WebGL edge-glow renderer per canvas. Sizes itself from the canvas's layout box.
  function createGlow(canvas, img) {
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) return null;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
    const u = name => gl.getUniformLocation(prog, name);
    const uRes = u('uRes'), uTime = u('uTime');
    gl.uniform1i(u('uTex'), 0);

    const glow = {
      ready: false,
      setCenter(x, y) { gl.uniform2f(u('uCenter'), x, y); },
      setLook(mode, colors) {
        gl.uniform1f(u('uMode'), mode);
        gl.uniform3fv(u('uC1'), rgb(colors[0]));
        gl.uniform3fv(u('uC2'), rgb(colors[1]));
        gl.uniform3fv(u('uC3'), rgb(colors[2]));
      },
      draw(now) {
        if (!glow.ready) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w; canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
        gl.uniform2f(uRes, w, h);
        gl.uniform1f(uTime, clockTime(now));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      },
    };
    let source = img;
    const tex = gl.createTexture();
    const upload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      glow.ready = true;
      glow.draw(performance.now());
      canvas.dispatchEvent(new Event('glowready'));
    };
    glow.setImage = src => { source = src; upload(); };
    if (img instanceof HTMLCanvasElement || (img.complete && img.naturalWidth)) queueMicrotask(upload);
    else img.addEventListener('load', upload, { once: true });
    return glow;
  }
  /* hero: the shop match cut (its own script, at the end of the page) */

  /* ---------- 03 Your business, always in one view ---------- */
  const ovRow = $('#ov-row'), ovCards = $$('.ov-card', ovRow), ovPrev = $('#ov-prev'), ovNext = $('#ov-next');
  const ovStep = () => ovCards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(ovRow).columnGap || 24);
  const ovEnds = () => { ovPrev.disabled = ovRow.scrollLeft < 4; ovNext.disabled = ovRow.scrollLeft > ovRow.scrollWidth - ovRow.clientWidth - 4; };
  ovPrev.addEventListener('click', () => ovRow.scrollBy({ left: -ovStep(), behavior: reduce.matches ? 'auto' : 'smooth' }));
  ovNext.addEventListener('click', () => ovRow.scrollBy({ left: ovStep(), behavior: reduce.matches ? 'auto' : 'smooth' }));
  ovRow.addEventListener('scroll', ovEnds, { passive: true }); addEventListener('resize', ovEnds); ovEnds();
  // Everyday activity and Closing play only while their own card is under the pointer; a tap toggles them on touch.
  // Leaving (or tapping another card) stops and resets that card only.
  const playCards = ovCards.filter(c => c.querySelector('.v-day, .v-recap'));
  const stopCard = c => { c.classList.remove('play'); };
  playCards.forEach(c => {
    c.dataset.play = '';
    c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') c.classList.add('play'); });
    c.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') stopCard(c); });
    c.addEventListener('pointerup', e => { if (e.pointerType === 'mouse') return; const on = !c.classList.contains('play'); playCards.forEach(stopCard); if (on) c.classList.add('play'); });
  });
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !e.target.closest('.ov-card[data-play]')) playCards.forEach(stopCard); });

  /* ---------- one clock for the page's animations ---------- */
  function tick(now) {
    const dt = last ? Math.min(50, now - last) : 0; last = now;
    if (!reduce.matches && !paused && visible(zwEl)) { clock += dt; zframe(); }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce.matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(el => io.observe(el));
  } else $$('.rv').forEach(el => el.classList.add('in'));

  })();

  },
  // script 6
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const track = document.getElementById('top'), stage = document.getElementById('bz-stage'); if (!stage) return;
  const world = document.getElementById('bz-world'), scenes = [...world.querySelectorAll('.bz-scene')], copy = document.getElementById('bz-copy');
  const big = copy.querySelector('.bz-big'), small = copy.querySelector('.bz-small'), tag = document.getElementById('bz-tag');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /* every scene was resampled so the camera head sits at the same point: centre (50.719%, 39.281%) of a 1920 x 1080 frame, 5.375% of its width */
  const MC = { x: 0.50719, y: 0.39281, d: 0.05375 };
  let shown = -1, line = 0, intro = false, timers = [];
  function layout() {
    const W = stage.clientWidth, H = stage.clientHeight; if (!W) return;
    let ww = Math.max(W / (2 * (1 - MC.x)), H * 16 / 9), wh = ww * 9 / 16;
    if (wh < H) { wh = H; ww = H * 16 / 9; }
    const left = Math.min(0, Math.max(W - ww, W / 2 - MC.x * ww)), top = Math.min(0, Math.max(H - wh, H * 0.4 - MC.y * wh));
    Object.assign(world.style, { width: ww + 'px', height: wh + 'px', left: left + 'px', top: top + 'px' });
    const d = MC.d * ww, headY = top + MC.y * wh, b = Math.min(W * 0.13, Math.max(48, d * 1.6));
    copy.style.setProperty('--bz-big', b + 'px');
    copy.style.setProperty('--bz-small', Math.max(22, Math.min(b * 0.5, W * 0.07)) + 'px');
    copy.style.top = (headY + d * 1.48 + Math.max(18, d * 0.35)) + 'px';
  }
  function show(k) { if (k === shown) return; shown = k; scenes.forEach((s, j) => s.classList.toggle('on', j === k)); tag.textContent = scenes[k].dataset.name; }
  function frame() {
    if (intro) return;
    const r = track.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - stage.clientHeight - 10)));
    const n = scenes.length - 1, i = reduce.matches ? 0 : p < 0.12 ? 0 : Math.min(n, 1 + Math.floor((p - 0.12) / (0.88 / n)));
    show(i);
    const l = !reduce.matches && p >= 0.08 ? 1 : 0;
    if (l !== line) { line = l; big.classList.toggle('on', l === 0); small.classList.toggle('on', l === 1); }
  }
  /* on load, a quick cut through the shops, then it settles on the first */
  function playIntro() {
    if (reduce.matches || scrollY > 80) { frame(); return; }
    Promise.all(scenes.map(s => (s.decode ? s.decode() : Promise.resolve()).catch(() => {}))).then(() => {
      if (scrollY > 80) return;
      intro = true; stage.classList.add('fast');
      [1, 2, 0, 1, 2, 0].forEach((k, j) => timers.push(setTimeout(() => show(k), 450 + j * 160)));
      timers.push(setTimeout(() => { intro = false; stage.classList.remove('fast'); frame(); }, 450 + 6 * 160 + 400));
    });
  }
  let tick = 0;
  addEventListener('scroll', () => { if (intro && scrollY > 80) { timers.forEach(clearTimeout); intro = false; stage.classList.remove('fast'); } if (!tick) tick = requestAnimationFrame(() => { tick = 0; frame(); }); }, { passive: true });
  addEventListener('resize', () => { layout(); frame(); });
  layout(); show(0); playIntro();
})();

  },
  // script 7
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('uses'); if (!sec) return;
  const tabs = [...sec.querySelectorAll('.uc-tabs button')], cards = [...sec.querySelectorAll('.uc-card')];
  const top = () => parseFloat(getComputedStyle(cards[0]).top) || 172;
  let raf = 0, cur = -1;
  function frame() {
    raf = 0;
    const T = top();
    let act = 0;
    cards.forEach((c, i) => {
      const next = cards[i + 1], h = c.offsetHeight;
      let p = 0;
      if (next) { const nt = next.getBoundingClientRect().top; p = Math.min(1, Math.max(0, (T + h - nt) / h)); }
      c.style.setProperty('--s', (1 - p * .06).toFixed(4)); c.style.setProperty('--dim', (p * .18).toFixed(3));
      if (c.getBoundingClientRect().top <= T + h * .5) act = i;
    });
    if (act !== cur) {
      cur = act;
      tabs.forEach((t, i) => { t.classList.toggle('on', i === act); t.setAttribute('aria-selected', String(i === act)); });
      cards.forEach((c, i) => c.classList.toggle('on', i === act));
      const t = tabs[act]; if (t && t.parentElement.scrollWidth > t.parentElement.clientWidth) t.parentElement.scrollTo({ left: t.offsetLeft - 20, behavior: 'smooth' });
    }
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  /* a tab jumps to its card: the card's place in the flow, less the height it sticks at */
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    const c = cards[i], stack = c.parentElement, y = stack.getBoundingClientRect().top + scrollY + c.offsetTop - top();
    scrollTo({ top: y + 2, behavior: 'smooth' });
  }));
  ask();
})();

  },
  // script 8
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('day-view'); if (!sec) return;
  const track = sec.querySelector('.sd-track'), stage = sec.querySelector('.sd-stage'), head = sec.querySelector('.sd-head'), foot = sec.querySelector('.sd-foot');
  const imgs = [...foot.querySelectorAll('img')], clock = foot.querySelector('.sd-time'), nightNote = foot.querySelector('.sd-night-note');
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lerp = (a, b, t) => a + (b - a) * t, cl = v => Math.min(1, Math.max(0, v));
  /* the day plays on its own: each hour fades into the next */
  let k = 0, tm = 0;
  imgs[0].classList.add('on');
  const step = () => { const prev = imgs[k]; k = (k + 1) % imgs.length; imgs.forEach(im => im.classList.remove('was')); prev.classList.remove('on'); prev.classList.add('was'); imgs[k].classList.add('on'); clock.textContent = imgs[k].dataset.t; nightNote?.classList.toggle('is-visible', k === imgs.length - 1); setTimeout(() => prev.classList.remove('was'), 950); tm = setTimeout(step, k === imgs.length - 1 ? 2600 : 1500); };
  new IntersectionObserver(es => es.forEach(e => { clearTimeout(tm); if (e.isIntersecting) tm = setTimeout(step, 1300); }), { threshold: .15 }).observe(stage);
  let raf = 0;
  function frame() {
    raf = 0;
    const W = stage.clientWidth, H = stage.clientHeight, r = track.getBoundingClientRect(), run = Math.max(1, r.height - innerHeight);
    const p = cl(-r.top / run), e = ease(cl(p / .75));
    /* where the phone sits: wide and central under the heading, held in two hands */
    const hh = head.offsetHeight, hy = Math.max(96, H * .11), gap = 40;
    const py = hy + hh + gap, pw = Math.max(300, Math.min(860, W - 300, (H - py - 60) * 2.165)), ph = pw / 2.165, px = (W - pw) / 2, pad = Math.max(6, pw * .011), pr = ph * .19;
    stage.style.setProperty('--pr', pr + 'px'); stage.style.setProperty('--pad', pad + 'px');
    stage.style.setProperty('--hy', hy + 'px');
    stage.style.setProperty('--px', px + 'px'); stage.style.setProperty('--py', py + 'px'); stage.style.setProperty('--pw', pw + 'px'); stage.style.setProperty('--phh', ph + 'px');
    /* the screen inside the phone picture */
    const sx = px + pad, sy = py + pad, sw = pw - pad * 2, sh = ph - pad * 2, sr = pr - pad;   /* exactly the CSS phone's screen */
    stage.style.setProperty('--fx', lerp(0, sx, e) + 'px'); stage.style.setProperty('--fy', lerp(0, sy, e) + 'px');
    stage.style.setProperty('--fw', lerp(W, sw, e) + 'px'); stage.style.setProperty('--fh', lerp(H, sh, e) + 'px'); stage.style.setProperty('--fr', lerp(0, sr, e) + 'px');
    const g = cl((e - .5) / .45), gh = cl((e - .8) / .2);   /* the phone comes up with the footage; the hands only at the very end */
    stage.style.setProperty('--fq', g.toFixed(3)); stage.style.setProperty('--gq', ease(g).toFixed(3)); stage.style.setProperty('--hq2', ease(gh).toFixed(3));
    stage.style.setProperty('--hq', cl((e - .7) / .3).toFixed(3));
    /* phones: the landscape phone leaves the lower half of the pinned screen empty, so the privacy card rises into it.
       Capped so the card only comes on screen once the phone has landed (the landing ends at p = .75) */
    const pull = innerWidth <= 760 ? Math.max(0, Math.min(H - (py + ph) - 72, run * .22)) : 0;
    sec.style.setProperty('--sd-pull', pull.toFixed(1) + 'px');
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
})();

  },
  // script 9
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const b = document.querySelector('#uses .ua-snd'), v = document.querySelector('#uses .ua-v'); if (!b || !v) return;
  b.addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; b.setAttribute('aria-pressed', String(!v.muted)); b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
    if (!v.muted && (v.paused || v.ended)) { try { v.currentTime = 0; } catch (x) {} const p = v.play(); if (p) p.catch(() => {}); } });
})();

  },
  // script 10
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('ask'); if (!sec) return;
  const track = sec.querySelector('.ak2-track'), stage = sec.querySelector('.ak2-stage'), head = sec.querySelector('.ak2-head'), box = sec.querySelector('.ak2-box');
  const comp = box.querySelector('.uc-ask'), v = comp.querySelector('video'), words = [...comp.querySelectorAll('.ua-txt > span')];
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lerp = (a, b, t) => a + (b - a) * t, cl = x => Math.min(1, Math.max(0, x));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  /* the story: he asks (his words light up as he speaks), then alaro shows Rajesh at the door */
  let seen = false, run = 0;
  async function loop() {
    const id = ++run, ok = () => id === run && seen;
    while (ok()) {
      comp.dataset.st = 'talk'; words.forEach(w => w.classList.remove('on'));
      try { v.currentTime = 0; } catch (e) {} const pp = v.play(); if (pp) pp.catch(() => {});
      await wait(350);
      { const typed = comp.querySelector('.ua-type .ua-txt'), Q = typed ? ((lang() === 'hi' && typed.dataset.qHi) || typed.dataset.q) : '';   /* as on the For Family page: the question types itself in */
        if (typed) { typed.textContent = ''; for (let i = 1; i <= Q.length; i++) { typed.textContent = Q.slice(0, i); await wait(Q[i - 1] === ' ' ? 90 : 55 + Math.random() * 30); if (!ok()) return; } } }
      await wait(250); if (!ok()) return;
      await wait(400); if (!ok()) return;   /* the question settles, then alaro checks on the beige panel */
      comp.dataset.st = 'think'; await wait(1500); if (!ok()) return;
      comp.dataset.st = 'res'; await wait(700); if (!ok()) return;   /* one result card, one thumbnail */
      { const cur = comp.querySelector('.ua-cur'), th = comp.querySelector('.ua-th');
        if (cur && th) {   /* the cursor comes in from the corner, moves to the thumbnail and clicks it */
          cur.style.transition = 'none'; cur.style.left = '84%'; cur.style.top = '88%'; void cur.offsetWidth; cur.style.transition = '';
          comp.dataset.st = 'aim'; await wait(150); if (!ok()) return;
          const cr = comp.getBoundingClientRect(), tr = th.getBoundingClientRect();
          cur.style.left = (tr.left - cr.left + tr.width * .5) + 'px'; cur.style.top = (tr.top - cr.top + tr.height * .5) + 'px';
          await wait(750); if (!ok()) return;
          comp.dataset.st = 'click'; await wait(350); if (!ok()) return;
        } }
      comp.dataset.st = 'seen'; await wait(5450); if (!ok()) return;   /* the moment, full frame */
    }
  }
  function lang() { try { return globalThis.localStorage.getItem('alaro-language'); } catch (x) { return 'en'; } }
  const rest = () => { run++; v.pause(); try { v.currentTime = 0; } catch (x) {} comp.dataset.st = 'talk'; words.forEach(w => w.classList.remove('on')); const tq = comp.querySelector('.ua-type .ua-txt'); if (tq) tq.textContent = ''; };
  /* plays only while at least half of the film is on screen; otherwise it rests on its first frame */
  const half = () => { const r = box.getBoundingClientRect(), vis = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); return r.height > 0 && vis / r.height >= .5; };
  let raf = 0;
  function frame() {
    raf = 0;
    const W = stage.clientWidth, H = stage.clientHeight, r = track.getBoundingClientRect(), run2 = Math.max(1, r.height - innerHeight);
    /* no full-screen-to-card move any more: the film simply sits as the card, under the heading */
    const e = 1, VH = innerHeight;
    const hy = Math.max(64, Math.min(110, VH * .09)), hh = head.offsetHeight, top = hy + hh + 36;
    const heroW = +(document.getElementById('top')?.dataset.w1 || 0);
    const bw = heroW ? Math.min(heroW, W) : Math.min(980, W - 48, Math.max(320, (VH - 200) * 16 / 9)), bh = bw * 9 / 16, bx = (W - bw) / 2;
    const bottom = matchMedia('(min-width: 1024px)').matches ? 72 : Math.max(56, Math.min(96, VH * .08));
    stage.style.height = Math.ceil(top + bh + bottom) + 'px';
    stage.style.setProperty('--hy', hy + 'px');
    stage.style.setProperty('--bx', lerp(0, bx, e) + 'px'); stage.style.setProperty('--by', lerp(0, top, e) + 'px');
    stage.style.setProperty('--bw', lerp(W, bw, e) + 'px'); stage.style.setProperty('--bh', lerp(H, bh, e) + 'px'); stage.style.setProperty('--br', lerp(0, 28, e) + 'px');
    stage.style.setProperty('--hq', cl((e - .6) / .4).toFixed(3));
    const now = half(); if (now !== seen) { seen = now; if (seen) loop(); else rest(); }
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); rest(); ask();
  document.getElementById('top')?.addEventListener('bh:w1', ask);
  const b = comp.querySelector('.ua-snd');
  if (b) b.addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; b.setAttribute('aria-pressed', String(!v.muted)); b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); });
})();

  },
  // script 11
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  /* night alarm card: the break-in film plays while its card is the one on top */
  const nc = document.getElementById('uc-alarm'), nv = nc && nc.querySelector('video');
  /* the night alarm film is now driven by its card's story (see Shop moments) */
  /* space under the Ask film: keep it at least 80px */
  const ak = document.getElementById('ask');
  if (ak) { const st = ak.querySelector('.ak2-stage'); const fix = () => { const b = ak.querySelector('.ak2-box').getBoundingClientRect(), s2 = st.getBoundingClientRect(); }; }
  /* ===== more features, with GSAP ===== */
  if (!window.gsap) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  const sec = document.getElementById('more'); if (!sec) return;
  gsap.from(sec.querySelectorAll('.mf-head > *'), { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: sec, start: 'top 75%' } });
  gsap.from(sec.querySelectorAll('.mf-tile'), { y: 80, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: .14, scrollTrigger: { trigger: sec.querySelector('.mf-grid'), start: 'top 80%' } });
  const loopWhenSeen = (el, tl) => ScrollTrigger.create({ trigger: el, start: 'top 85%', end: 'bottom 15%', onToggle: s => s.isActive ? tl.play() : tl.pause() });
  const loopPrivacyWhenSeen = (el, tl) => {
    if (!window.matchMedia('(max-width: 760px)').matches) { loopWhenSeen(el, tl); return; }
    new IntersectionObserver(([entry]) => entry.isIntersecting ? tl.play() : tl.pause(), { threshold: .15 }).observe(el);
  };
  if (rm) return;
  /* float: the live tile pops up, then glides from corner to corner as if dragged */
  { const t = sec.querySelector('.mf-float'), ph = t.querySelector('.mf-ph'), pip = t.querySelector('.mf-pip');
    const W = () => ph.clientWidth, H = () => t.querySelector('.mf-vis').clientHeight;
    gsap.set(pip, { x: () => W() - pip.offsetWidth - W() * .06, y: () => H() * .55, scale: .4, opacity: 0, transformOrigin: '100% 100%' });
    const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, paused: true, defaults: { ease: 'power3.inOut' } });
    tl.to(pip, { scale: 1, opacity: 1, duration: .7, ease: 'back.out(1.6)' })
      .to(pip, { x: () => W() * .06, y: () => H() * .14, duration: 1.1 }, '+=1.2')
      .to(pip, { x: () => W() - pip.offsetWidth - W() * .06, y: () => H() * .14, duration: 1 }, '+=1.1')
      .to(pip, { x: () => W() - pip.offsetWidth - W() * .06, y: () => H() * .55, duration: .9 }, '+=1.1')
      .to(pip, { scale: .4, opacity: 0, duration: .5, ease: 'power2.in' }, '+=1');
    loopWhenSeen(t, tl); }
  /* memories: the moments rise in one by one, sway, and settle */
  { const t = sec.querySelector('.mf-mem'), pls = t.querySelectorAll('.mf-pl');
    const tl = gsap.timeline({ repeat: -1, repeatDelay: .4, paused: true });
    tl.fromTo(pls, { y: 120, opacity: 0, rotate: i => (i - 1.5) * 6 }, { y: 0, opacity: 1, rotate: 0, duration: .9, ease: 'power3.out', stagger: .12 })
      .to(pls, { y: i => (i % 2 ? -14 : 14), duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, '+=.3')
      .to(pls, { y: -120, opacity: 0, duration: .7, ease: 'power2.in', stagger: .08 }, '+=.6');
    loopWhenSeen(t, tl); }
  /* stories: each moment plays as its bar fills */
  { const t = sec.querySelector('.mf-story'), figs = t.querySelectorAll('.mf-sv figure'), bars = t.querySelectorAll('.mf-bars b');
    const tl = gsap.timeline({ repeat: -1, paused: true });
    tl.set(bars, { width: 0 });
    figs.forEach((f, i) => { tl.set(f, { opacity: 1, scale: 1.08 }).to(f, { scale: 1, duration: 2.2, ease: 'none' }).to(bars[i], { width: '100%', duration: 2.2, ease: 'none' }, '<').set(f, { opacity: 0 }); });
    loopWhenSeen(t, tl); }
  /* privacy mode: tap the switch, the picture goes dark and says so; tap again, it's back */
  { const t = sec.querySelector('.mf-priv'), sw = t.querySelector('.mf-sw'), knob = sw.querySelector('b'), img = t.querySelector('.mf-cam img'), off = t.querySelector('.mf-off');
    const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, paused: true, defaults: { duration: .5, ease: 'power3.inOut' } });
    tl.to(knob, { x: 18 }, '+=1.4').to(sw, { backgroundColor: '#00C060' }, '<')
      .to(img, { filter: 'blur(18px) brightness(.35)', scale: 1.08, duration: .8 }, '<')
      .fromTo(off, { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, '-=.3')
      .to(knob, { x: 0 }, '+=2.2').to(sw, { backgroundColor: '#D5DAD7' }, '<')
      .to(off, { opacity: 0 }, '<').to(img, { filter: 'blur(0px) brightness(1)', scale: 1, duration: .8 }, '<');
    loopPrivacyWhenSeen(t, tl); }
})();

  },
  // script 12
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const hero = document.getElementById('top'); if (!hero || !hero.classList.contains('hx')) return;
  const stage = hero.querySelector('.hx-stage'), box = hero.querySelector('.hx-box'), ink = hero.querySelector('.hx-ink'), sub = hero.querySelector('.hx-sub');
  const rings = [...hero.querySelectorAll('.hx-rip i')], nav = document.querySelector('header.nav');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const lerp = (a, b, t) => a + (b - a) * t;
  const DUR = 1100;
  let p = 0, lastY = scrollY, auto = 0, aFrom = 0, aTo = 0, aT0 = 0, geo = null, visible = true, loop = 0;

  const start = () => hero.getBoundingClientRect().top + scrollY;
  const run = () => Math.max(1, hero.offsetHeight - stage.offsetHeight);

  function measure() {
    const W = stage.clientWidth, H = stage.clientHeight, mob = W < 640;
    const sl = stage.getBoundingClientRect().left, M = Math.max(0, 10 - sl);
    const navB = nav ? Math.max(56, Math.min(110, nav.offsetTop + nav.offsetHeight)) : 72;
    const hy = Math.round(navB + Math.max(24, Math.min(72, H * .06)));
    const hh = ink.offsetHeight || 120, sy = hy + hh + (mob ? 12 : 18), sh = sub ? sub.offsetHeight : 0;
    const top1 = sy + sh + Math.max(48, H * .07);
    /* the picture lands with room around it for the ripples */
    /* 15% larger than before, still fitting the screen */
    const tw = mob ? W - 2 * Math.max(14, 26 - sl) : Math.min(W - 2 * Math.max(56, 96 - sl), 1290, 1.15 * Math.max(W * .56, Math.min(W * .66, (H - top1 - 40) * 1.9)));
    const h1 = Math.max(200, Math.min(H - top1 - (mob ? 16 : 24), tw * (mob ? 1.2 : .58)));
    const side = (W - tw) / 2;
    /* about 120px from the bottom of the settled picture to the next section */
    hero.style.setProperty('margin-bottom', '10px', 'important');   /* 120px from the full-screen picture's bottom edge to the next section */
    /* how far the ripples may spread: never past the 120px gap below, the screen's edges or the subtext above, so nothing cuts them */
    const room = Math.max(10, Math.min(mob ? 60 : 150, side - 6 + (sl > 0 ? sl : 0)));   /* the same spread on every side, short of the screen's edges */
    geo = { W, H, M, hy, sy, top1, side, h1, tw, mob, room, rad0: mob ? 32 : Math.max(36, Math.min(48, W * .03)), rad1: mob ? Math.min(64, tw * .18) : Math.min(140, h1 * .24) };
    /* desktop: exactly the Figma frame (a 1420 x 795 card inset 10px), scaled to fit and centred in the screen */
    if (!mob) {
      const k = Math.min((W - 20) / 1420, (H - 20) / 795), t0 = 10;
      Object.assign(geo, { hy: t0 + 122 * k, top1: t0 + 276 * k, tw: 895 * k, h1: 467 * k, side: (W - 895 * k) / 2, rad1: 48 * k });
      stage.style.setProperty('--hk', k.toFixed(4));
    }
  }

  function paint(now = performance.now()) {
    if (!geo) measure(); if (!geo.W) return;
    const { W, H, M, hy, sy, top1, side, h1, mob, rad0, rad1, room } = geo;
    const e = ease(1 - p);   /* reversed: the smaller picture shows first, and the scroll opens it to full screen */
    const l = lerp(M, side, e), t = lerp(M, top1, e), b = lerp(M, H - top1 - h1, e);
    const w = W - 2 * l, h = H - t - b, rad = lerp(rad0, rad1, e);
    box.style.setProperty('--l', l + 'px'); box.style.setProperty('--r', l + 'px');
    box.style.setProperty('--t', t + 'px'); box.style.setProperty('--b', b + 'px');
    box.style.setProperty('--rad', rad + 'px');
    box.style.setProperty('--zs', lerp(1.08, 1, e).toFixed(4));
    box.style.setProperty('--ttl', (1 - clamp01(e * 1.6)).toFixed(3));
    stage.style.setProperty('--hy', hy + 'px'); stage.style.setProperty('--sy', sy + 'px'); stage.style.setProperty('--sw', W + 'px');
    stage.style.setProperty('--sub', easeOut(clamp01((e - .55) / .45)).toFixed(3));
    /* ripples: pill-shaped rings that hug the picture, fade in as it shrinks and keep travelling outward, slowly, once it has landed */
    stage.style.setProperty('--cx', (l + w / 2) + 'px'); stage.style.setProperty('--cy', (t + h / 2) + 'px');
    const appear = easeOut(clamp01((e - .25) / .6)), drift = reduce.matches ? 0 : now / 5200;
    rings.forEach((el, i) => {
      const phase = (e * 1.2 + drift + i / rings.length) % 1, pad = 6 + phase * (room - 6);
      /* the first ring, hugging the picture, shows clearly; past it each ring fades fast: the second is soft, the outer one barely there */
      const fade = Math.min(1, phase * 12) * .9 * (phase < .3 ? 1 : Math.pow((1 - phase) / .7, 3));
      el.style.width = (w + 2 * pad).toFixed(1) + 'px';
      el.style.height = (h + 2 * pad).toFixed(1) + 'px';
      el.style.borderRadius = (rad + pad).toFixed(1) + 'px';
      el.style.zIndex = String(100 - Math.round(phase * 99));
      el.style.opacity = (appear * fade).toFixed(3);
    });
    /* the edge gradient fades in as the picture lands */
    const gla = clamp01((e - .75) / .25); box.style.setProperty('--gl', gla.toFixed(3));
    if (glow && gla > 0) glow(now, rad);
    /* the orange backdrop is there while the picture sits small, and fades to white as it opens to full screen */
    stage.style.setProperty('--bga', e.toFixed(3));
    if (nav && scrollY - start() < 24) nav.classList.toggle('an-clear', e < .35 || e > .6);
    else if (nav && e >= .35) nav.classList.remove('an-clear');
  }

  /* ===== Moving edge gradient on the settled picture: the "Orbit" edge gradient from the Brand Motion Library (Study 01).
     Orange, green and pink travel round the rim in one direction, with three swells riding along that reach deeper into the
     photo as they pass. Drawn as a WebGL overlay that follows the picture's own rounded corners. ===== */
  const glowCv = box.querySelector('.hx-glow');
  const glow = (() => {
    if (!glowCv) return null;
    const gl = glowCv.getContext('webgl', { antialias: false, premultipliedAlpha: true, alpha: true });
    if (!gl) return null;
    const vs = 'attribute vec2 a; varying vec2 vUv; void main() { vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }';
    const fs = `precision highp float;
      varying vec2 vUv; uniform vec2 uRes; uniform float uTime, uRad; uniform vec3 uC1, uC2, uC3;
      const float TAU = 6.28318;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      float sdRound(vec2 p, vec2 hs, float r) { r = min(r, min(hs.x, hs.y)); vec2 q = abs(p) - hs + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      vec3 loop3(float p) { p = fract(p) * 3.0;
        if (p < 1.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, p));
        if (p < 2.0) return mix(uC2, uC3, smoothstep(0.0, 1.0, p - 1.0));
        return mix(uC3, uC1, smoothstep(0.0, 1.0, p - 2.0)); }
      void main() {
        vec2 uv = vec2(vUv.x, 1.0 - vUv.y), px = uv * uRes, c = px - uRes * 0.5;
        float h = min(uRes.x, uRes.y), t = uTime;
        float depth = max(-sdRound(c, uRes * 0.5, uRad), 0.0);
        float ang = atan(c.y, c.x);
        float n1 = fbm(uv * vec2(2.4, 1.6) + vec2(t * 0.16, -t * 0.11));
        float n2 = fbm(uv * vec2(5.0, 3.5) - vec2(t * 0.22, t * 0.09) + 7.3);
        float d = depth + n2 * n2 * h * 0.05;
        float lobes = 0.5 + 0.5 * sin(ang * 3.0 - t * 1.0 + n1 * 2.5);
        float reach = h * (0.014 + 0.11 * lobes * lobes);
        float veil = pow(clamp(exp(-d / reach), 0.0, 1.0), 1.3);
        vec3 tint = loop3(ang / TAU - t / 14.0 + (n1 - 0.5) * 0.3);
        float a = veil * 0.55;
        gl_FragColor = vec4(tint * a, a);
      }`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    try {
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
      const U = n => gl.getUniformLocation(pr, n), uRes = U('uRes'), uTime = U('uTime'), uRad = U('uRad');
      const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
      gl.uniform3fv(U('uC1'), hex('#FF6400')); gl.uniform3fv(U('uC2'), hex('#00E16C')); gl.uniform3fv(U('uC3'), hex('#FF86AB'));
      return (now, radPx) => {
        const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.max(1, Math.round(glowCv.clientWidth * dpr)), hh = Math.max(1, Math.round(glowCv.clientHeight * dpr));
        if (glowCv.width !== w || glowCv.height !== hh) { glowCv.width = w; glowCv.height = hh; gl.viewport(0, 0, w, hh); }
        gl.uniform2f(uRes, w, hh); gl.uniform1f(uRad, radPx * dpr); gl.uniform1f(uTime, reduce.matches ? 6 : now / 1000 + 6);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
    } catch (err) { return null; }
  })();

  function fromScroll() { p = clamp01((scrollY - start()) / run()); }

  /* one scroll = the whole change: the first nudge inside the hero glides the page to the end (or back to the top) */
  function glide(to) {
    if (reduce.matches) return;
    aFrom = scrollY; aTo = to; aT0 = performance.now();
    cancelAnimationFrame(auto); auto = requestAnimationFrame(stepGlide);
  }
  function stepGlide(now) {
    const k = clamp01((now - aT0) / DUR), y = lerp(aFrom, aTo, ease(k));
    window.scrollTo({ top: y, behavior: 'instant' });
    fromScroll(); paint(now);
    if (k < 1) auto = requestAnimationFrame(stepGlide); else { auto = 0; lastY = scrollY; }
  }

  addEventListener('scroll', () => {
    const y = scrollY, dy = y - lastY; lastY = y;
    fromScroll();
    if (!auto && !reduce.matches && dy !== 0) {
      const s = start(), r = run(), rel = y - s;
      if (rel > .5 && rel < r - .5) glide(dy > 0 ? s + r : (s < 40 ? 0 : s));
    }
    paint();
  }, { passive: true });
  /* while gliding, hold the wheel and finger still so the rest of that gesture doesn't fight it */
  addEventListener('wheel', ev => { if (auto) ev.preventDefault(); }, { passive: false });
  addEventListener('touchmove', ev => { if (auto) ev.preventDefault(); }, { passive: false });

  /* keep the ripples breathing while the hero is on screen */
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !loop) loop = requestAnimationFrame(tick); }).observe(stage);
  function tick(now) { loop = 0; if (!visible) return; if (!auto && p < .7 && !reduce.matches) paint(now); loop = requestAnimationFrame(tick); }

  addEventListener('resize', () => { geo = null; fromScroll(); paint(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { geo = null; paint(); });
  fromScroll(); paint(); loop = requestAnimationFrame(tick);
})();

  },
  // script 13
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('uses'); if (!sec) return;
  const G = window.gsap, reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const split = el => {
    if (!el || el.dataset.split) return [];
    el.dataset.split = '1';
    const words = el.textContent.trim().split(/\s+/); el.textContent = '';
    words.forEach((w, i) => { const o = document.createElement('span'), n = document.createElement('span'); o.className = 'uw'; n.textContent = w; o.appendChild(n); el.appendChild(o); if (i < words.length - 1) el.appendChild(document.createTextNode(' ')); });
    return [...el.querySelectorAll('.uw > span')];
  };
  const mk = (tag, cls, parent, before) => { const e = document.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); before ? parent.insertBefore(e, before) : parent.appendChild(e); return e; };

  [...sec.querySelectorAll('.uc-card')].forEach(card => {
    const pic = card.querySelector('.uc-pic'), note = pic && pic.querySelector('.uc-note'); if (!note) return;
    const vid = pic.querySelector('video.uc-vid'), wa = pic.querySelector('.uc-wa');
    const warn = card.matches('.is-warn, .is-alarm'), alarm = card.classList.contains('is-alarm');
    const shade = mk('i', 'uc-shade', pic, pic.querySelector('.uc-note'));
    const parts = n => ({ el: n, ring: mk('i', 'uc-ring', n), icon: n.querySelector('.uc-ai, .uc-wai'), meta: n.querySelector('.uc-meta'), words: split(n.querySelector('.uc-ans')) });
    const A = parts(note), W = wa ? parts(wa) : null;
    let typing = null, st = null, ticks = null;
    if (W) {
      const sent = wa.querySelector('.uc-sent'), text = [...sent.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
      [...sent.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); });
      typing = mk('span', 'uc-typing', sent); typing.innerHTML = '<i></i><i></i><i></i>';
      st = mk('span', 'uc-st', sent); st.textContent = text;
      ticks = mk('span', 'uc-ticks', sent); ticks.innerHTML = '<svg viewBox="0 0 18 11"><path d="M1 6l3.5 3.5L11 2"/><path d="M6.5 8.5l1 1L15.5 2"/></svg>';
    }
    const ticksP = ticks ? [...ticks.querySelectorAll('path')] : [];
    let tl = null;

    function rest(n) {
      G.set(n.el, { autoAlpha: 0, xPercent: -50, x: 0, y: 26, scale: .86, filter: 'blur(10px)' });
      G.set(n.icon, { scale: 0, rotate: -45 }); G.set(n.meta, { autoAlpha: 0, y: 6 }); G.set(n.words, { yPercent: 115 }); G.set(n.ring, { opacity: 0, scale: 1 });
    }
    function reset() {
      if (tl) { tl.kill(); tl = null; }
      rest(A); G.set(shade, { opacity: 0 }); note.classList.remove('live'); pic.classList.remove('flash');
      if (W) { rest(W); G.set(W.el, { y: -18, transformOrigin: '50% 0%' }); G.set(typing, { autoAlpha: 0 }); G.set(st, { autoAlpha: 0, x: -6 }); G.set(ticks, { color: '#9aa0a6', autoAlpha: 0 }); G.set(ticksP, { strokeDashoffset: 12 }); }
    }
    /* the arrival: a small blurred pill drops in, unfolds into the full notification with a soft spring,
       the icon pops, the meta line slides in and the message rises word by word */
    function arrive(t, n, at) {
      /* stays a rounded card the whole way: it rises, scales up evenly with a soft spring and comes into focus */
      t.to(n.el, { autoAlpha: 1, y: 0, duration: .55, ease: 'expo.out' }, at)
       .to(n.el, { scale: 1, filter: 'blur(0px)', duration: .9, ease: 'elastic.out(1, .8)' }, at + .02)
       .to(n.icon, { scale: 1, rotate: 0, duration: .75, ease: 'back.out(2.6)' }, at + .26)
       .to(n.meta, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, at + .36)
       .to(n.words, { yPercent: 0, duration: .62, ease: 'power3.out', stagger: .034 }, at + .42)
       .fromTo(n.ring, { opacity: .6, scale: 1 }, { opacity: 0, scale: 1.1, duration: 1.1, ease: 'power2.out' }, at + .5);
    }
    function settle() {
      reset();
      G.set([A.el], { autoAlpha: 1, xPercent: -50, y: 0, scale: 1, filter: 'none' }); G.set(A.icon, { scale: 1, rotate: 0 }); G.set(A.meta, { autoAlpha: 1, y: 0 }); G.set(A.words, { yPercent: 0 }); G.set(shade, { opacity: 1 });
      if (W) { G.set(W.el, { autoAlpha: 1, xPercent: -50, y: 0, scale: 1, filter: 'none' }); G.set(W.icon, { scale: 1, rotate: 0 }); G.set(W.meta, { autoAlpha: 1, y: 0 }); G.set(W.words, { yPercent: 0 }); G.set([st, ticks], { autoAlpha: 1, x: 0 }); G.set(ticksP, { strokeDashoffset: 0 }); G.set(ticks, { color: '#34B7F1' }); }
      note.classList.add('live');
    }
    function play() {
      reset();
      if (reduce.matches) { settle(); return; }
      if (vid) { try { vid.currentTime = 0; } catch (e) {} }
      /* let the moment happen on screen first, then alaro notices */
      tl = G.timeline({ delay: vid ? 1.5 : .9 });
      tl.to(shade, { opacity: 1, duration: .9, ease: 'power2.out' }, 0);
      arrive(tl, A, .1);
      tl.add(() => note.classList.add('live'), .7);
      if (warn) tl.fromTo(A.ring, { opacity: .75, scale: 1 }, { opacity: 0, scale: 1.13, duration: 1.15, ease: 'power2.out', repeat: 1, repeatDelay: .15 }, 1.4);
      if (alarm) {
        tl.add(() => pic.classList.add('flash'), .45)
          .to(A.el, { keyframes: { x: [0, -8, 7, -6, 5, -3, 2, 0] }, duration: .7, ease: 'none' }, 1.15)
          .to(A.icon, { keyframes: { rotate: [0, -14, 12, -8, 0] }, duration: .6, ease: 'power1.inOut' }, 1.2);
      }
      if (W) {
        /* the alert steps back, and the WhatsApp message drops in on top, types, sends and gets read */
        tl.to(A.el, { scale: .95, y: 8, autoAlpha: .9, duration: .6, ease: 'power3.inOut' }, 2.2);
        arrive(tl, W, 2.25);
        tl.to(typing, { autoAlpha: 1, duration: .25, ease: 'power1.out' }, 2.85)
          .to(typing, { autoAlpha: 0, duration: .2, ease: 'power1.in' }, 3.85)
          .to(ticks, { autoAlpha: 1, duration: .01 }, 3.9)
          .to(st, { autoAlpha: 1, x: 0, duration: .5, ease: 'power3.out' }, 3.9)
          .to(ticksP[0], { strokeDashoffset: 0, duration: .28, ease: 'power2.out' }, 4.2)
          .to(ticksP[1], { strokeDashoffset: 0, duration: .28, ease: 'power2.out' }, 4.36)
          .to(ticks, { color: '#34B7F1', duration: .4, ease: 'power1.inOut' }, 5.0)
          .fromTo(ticks, { scale: 1 }, { scale: 1.25, duration: .18, yoyo: true, repeat: 1, ease: 'power2.out' }, 5.0);
      }
    }
    function leave() {
      if (tl) { tl.kill(); tl = null; }
      G.to([A.el, W && W.el, shade].filter(Boolean), { autoAlpha: 0, duration: .25, ease: 'power1.out', onComplete: reset });
    }
    if (!G) { note.style.opacity = 1; note.style.visibility = 'visible'; if (wa) { wa.style.opacity = 1; wa.style.visibility = 'visible'; } return; }
    reset();
    let was = false;
    const sync = () => { const on = card.classList.contains('on'); if (on === was) return; was = on; on ? play() : leave(); };
    new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ['class'] }); sync();
  });
})();

  },
  // script 14
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

/* Shop moments: each card plays a short story while it is the card on top and on screen, and loops */
(() => {
  const sec = document.getElementById('uses'), G = window.gsap; if (!sec || !G) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const CHK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7.4 12.4 3 3 6.2-6.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const q = (r, s) => r.querySelector(s), qa = (r, s) => [...r.querySelectorAll(s)];
  const words = el => {
    if (!el) return [];
    if (!el.dataset.sp) {
      el.dataset.sp = '1';
      const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const o = document.createElement('span'), i = document.createElement('span'); o.className = 'msw'; i.textContent = w; o.appendChild(i); frag.appendChild(o); });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('ms-slot')) walk(n);
      });
      walk(el);
    }
    return qa(el, '.msw > span');
  };
  /* where a point of the photo lands inside the frame, for object-fit: cover at the given object-position */
  const mapper = cam => {
    const iw = +cam.dataset.iw, ih = +cam.dataset.ih, ox = +cam.dataset.ox, oy = +cam.dataset.oy;
    const W = cam.clientWidth, H = cam.clientHeight, s = (cam.dataset.fit === 'contain' ? Math.min : Math.max)(W / iw, H / ih), dw = iw * s, dh = ih * s, x0 = (W - dw) * ox, y0 = (H - dh) * oy;
    return { pt: (fx, fy) => [x0 + fx * dw, y0 + fy * dh], dw, dh, W, H };
  };
  const SPK = '<svg viewBox="0 0 24 24"><path d="M17.81 8.81L17.38 8.59 17.02 8.46 16.52 8.37 15.89 8.35 15.72 8.30 15.54 8.18 15.41 8.02 15.33 7.82 15.31 7.69 15.29 7.09 15.19 6.58 15.05 6.22 14.85 5.84 14.58 5.48 14.21 5.11 13.78 4.83 13.31 4.61 12.81 4.48 12.29 4.43 11.78 4.47 11.28 4.61 10.80 4.82 10.37 5.11 10.00 5.48 9.72 5.86 11.61 9.93 12.29 9.26 13.74 10.70ZM6.77 13.95L7.20 14.17 7.56 14.30 8.06 14.39 8.69 14.41 8.86 14.46 9.04 14.58 9.17 14.74 9.25 14.94 9.27 15.07 9.29 15.67 9.39 16.18 9.53 16.54 9.73 16.92 10.00 17.28 10.37 17.65 10.80 17.93 11.27 18.15 11.77 18.28 12.29 18.33 12.80 18.29 13.30 18.15 13.78 17.94 14.21 17.65 14.58 17.28 14.86 16.90 12.97 12.83 12.29 13.50 10.84 12.06Z" fill="#fff"/><path d="M9.27 7.72L9.23 7.89 9.15 8.04 9.01 8.20 8.86 8.29 8.66 8.35 8.07 8.37 7.63 8.45 7.13 8.62 6.68 8.87 6.33 9.14 6.02 9.46 5.77 9.83 5.57 10.23 5.41 10.72 5.34 11.24 5.34 11.52 5.37 11.82 5.49 12.32 5.70 12.80 5.98 13.24 6.34 13.62 6.77 13.95 10.84 12.06 10.17 11.38 11.61 9.93 9.72 5.86 9.50 6.29 9.36 6.72 9.28 7.16ZM14.86 16.90L15.08 16.47 15.21 16.11 15.30 15.61 15.32 14.98 15.39 14.78 15.49 14.63 15.65 14.50 15.85 14.42 15.98 14.40 16.58 14.38 17.09 14.28 17.45 14.14 17.83 13.94 18.19 13.67 18.56 13.30 18.84 12.87 19.06 12.40 19.19 11.90 19.24 11.38 19.20 10.87 19.06 10.37 18.85 9.89 18.56 9.46 18.19 9.09 17.81 8.81 13.74 10.70 14.41 11.38 12.97 12.83Z" fill="#fff" fill-opacity=".72"/></svg>';
  const box = (cam, label, time, pc, cls = '') => {
    const b = document.createElement('div'); b.className = 'ms-face ' + cls; b.style.setProperty('--pc', pc);
    b.innerHTML = '<i class="ms-ring"></i>' + (label ? `<em><i class="b${cls.includes('brand') ? ' uc-ai' : ''}">${SPK}</i><span>${label}</span>${time ? `<small>${time}</small>` : ''}</em>` : '');
    cam.appendChild(b); return b;
  };
  const place = (m, b, fx, fy, fw, fh) => { const [x, y] = m.pt(fx, fy); Object.assign(b.style, { left: x + 'px', top: y + 'px', width: fw * m.dw + 'px', height: (fh || fw) * m.dw + 'px' }); };
  const avatar = (av, cam) => {
    const [fx, fy, fw] = av.dataset.face.split(',').map(Number), iw = +cam.dataset.iw, ih = +cam.dataset.ih, src = q(cam, 'img').getAttribute('src');
    const d = av.offsetWidth || 40, k = d * .6 / (fw * iw);
    Object.assign(av.style, { backgroundImage: `url("${src}")`, backgroundSize: `${iw * k}px ${ih * k}px`, backgroundPosition: `${d / 2 - fx * iw * k}px ${d / 2 - fy * ih * k}px` });
  };
  const noteIn = (tl, n, at, from = -26) => {
    const w = words(q(n, '.tx'));
    tl.fromTo(n, { autoAlpha: 0, y: from, scale: .9, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'elastic.out(1, .78)' }, at)
      .fromTo(q(n, '.ic'), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: .7, ease: 'back.out(2.4)' }, at + .2)
      .fromTo(q(n, '.mt'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, at + .3)
      .fromTo(w, { yPercent: 115 }, { yPercent: 0, duration: .7, ease: 'power3.out', stagger: .04 }, at + .36);
    const sb = q(n, '.sb'); if (sb) tl.fromTo(sb, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .6, ease: 'power3.out' }, at + .7);
    const act = q(n, '.ms-act'); if (act) tl.fromTo(act, { autoAlpha: 0, y: 8, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .7, ease: 'back.out(1.8)' }, at + 1.0);
  };
  const typeIn = (tl, el, at) => {
    const small = q(el, '.ms-small'), bp = q(el, '.ms-big'), whole = bp.classList.contains('ms-whole'), big = whole ? [bp] : words(bp);
    tl.fromTo(el, { autoAlpha: 1 }, { autoAlpha: 1, duration: .01 }, 0)
      .fromTo(small, { autoAlpha: 0, y: 12, scale: .94 }, { autoAlpha: 1, y: 0, scale: 1, duration: .7, ease: 'power3.out' }, at);
    if (whole) tl.fromTo(bp, { autoAlpha: 0, y: 34, filter: 'blur(10px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out' }, at + .12);
    else tl.fromTo(big, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: .09 }, at + .12);
    return { el, small, big, whole };
  };
  const typeOut = (tl, t, at) => {
    if (t.whole) tl.to(t.big, { autoAlpha: 0, y: -26, scale: .94, filter: 'blur(10px)', duration: .55, ease: 'power3.in' }, at);
    else tl.to(t.big, { yPercent: -110, duration: .6, ease: 'power3.in', stagger: .05 }, at);
    return tl.to(t.small, { autoAlpha: 0, y: -10, duration: .4, ease: 'power2.in' }, at).to(t.el, { autoAlpha: 0, duration: .2 }, at + .6);
  };
  const ending = (tl, ms, at) => tl.fromTo(q(ms, '.ms-curtain'), { opacity: 0 }, { opacity: 1, duration: .7, ease: 'power2.inOut' }, at);

  const stories = {
    /* attendance: scan the staff who arrived, then show who is still missing */
    'uc-staff'(ms) {
      const cam = q(ms, '.ms-cam'), scan = q(cam, '.ms-scan'), dim = q(cam, '.ms-dim'), chip = q(ms, '.ms-count'), lbl = q(chip, '.ms-lbl'), num = q(chip, 'b'), dot = q(chip, '.ms-dot'), note = q(ms, '.ms-note');
      const staff = [['Arjun', .198, .307, '9:28', 'brand'], ['Ravi', .541, .360, '9:02', 'brand'], ['Divya', .785, .447, '9:10', 'brand']];
      const faces = staff.map(([n, , , t, c]) => box(cam, n, t, '#FF6400', c));
      const layout = () => { const m = mapper(cam); staff.forEach(([, x, y], i) => place(m, faces[i], x, y, .05, .066)); };
      const build = () => {
        const tl = G.timeline({ repeat: -1 }), cnt = { n: 0 };
        const t = typeIn(tl, q(ms, '.ms-type'), .15);
        typeOut(tl, t, 1.6);
        tl.fromTo(cam, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1 }, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, duration: .01 }, 0)
          .to(cam, { scale: 1.04, duration: 2.4, ease: 'expo.out' }, 2.0)
          .fromTo(chip, { autoAlpha: 0, y: -12, scale: .9 }, { autoAlpha: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(2)' }, 2.6)
          .call(() => { lbl.textContent = lbl.dataset.label || 'Scanning faces'; dot.style.setProperty('--dc', '#FF6400'); dot.classList.add('ping'); }, null, 2.6)
          .fromTo(scan, { yPercent: -100, opacity: 0 }, { yPercent: 420, opacity: 1, duration: 1.5, ease: 'power1.inOut' }, 2.75)
          .to(scan, { opacity: 0, duration: .3 }, 4.0)
          .fromTo(faces, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: .55, ease: 'back.out(2.2)', stagger: .22 }, 2.95)
          .fromTo(faces.map(f => q(f, 'em')), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power3.out', stagger: .22 }, 3.15)
          .fromTo(cnt, { n: 0 }, { n: 3, duration: 1.1, ease: 'power1.out', onUpdate: () => { num.textContent = Math.round(cnt.n) + '/4'; } }, 2.95)
          .call(() => { dot.style.setProperty('--dc', '#FF6400'); }, null, 4.7)
          .fromTo(num, { scale: 1 }, { scale: 1.3, duration: .18, yoyo: true, repeat: 1, ease: 'power2.out' }, 4.7)
          .to(faces, { autoAlpha: 0, scale: .85, duration: .45, ease: 'power2.in', stagger: .04 }, 5.0)
          .to(chip, { autoAlpha: 0, y: -10, duration: .4, ease: 'power2.in' }, 5.1)
          /* the café stays in view; the attendance note lands over it */
          .to(cam, { scale: 1, duration: .9, ease: 'expo.inOut' }, 5.2);
        noteIn(tl, note, 5.75, 30);
        tl.fromTo(q(note, '.ms-btn'), { boxShadow: '0 0 0 0 rgb(255 100 0 / .5)' }, { boxShadow: '0 0 0 10px rgb(255 100 0 / 0)', duration: 1.1, ease: 'power2.out', repeat: 1 }, 7.0);
        ending(tl, ms, 9.6);
        return tl;
      };
      return { layout, build };
    },
    /* customers: save Sunitha with a few notes, the card flies to her in the shop, then the personal update */
    'uc-cust'(ms) {
      const cam = q(ms, '.ms-cam'), dim = q(cam, '.ms-dim'), sh = q(ms, '.ms-sheet'), av = q(sh, '.ms-av-face'), typed = q(sh, '.ms-typed'), caret = q(sh, '.ms-caret');
      const tags = qa(sh, '.ms-tags span'), sw = q(sh, '.ms-sw'), knob = q(sw, 'i'), saved = q(sh, '.ms-saved'), note = q(ms, '.ms-note');
      const face = box(cam, 'Sunitha', 'Regular', '#FF6400'); const NAME = 'Sunitha'; let target = [0, 0];
      const layout = () => { const m = mapper(cam); place(m, face, .662, .478, .075, .1); avatar(av, cam);
        const [x, y] = m.pt(.66, .47), s = 1.04; target = [(x - m.W / 2) * s, (y - m.H / 2) * s]; };
      const build = () => {
        const tl = G.timeline({ repeat: -1 }), ch = { n: 0 };
        tl.set(typed, { textContent: '' }).set(caret, { autoAlpha: 1 })
          .fromTo(sh, { autoAlpha: 0, x: 0, y: 46, scale: .92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out' }, .15)
          .fromTo(av, { scale: 0 }, { scale: 1, duration: .8, ease: 'back.out(1.9)' }, .45)
          .fromTo(ch, { n: 0 }, { n: NAME.length, duration: .95, ease: 'none', onUpdate: () => { typed.textContent = NAME.slice(0, Math.round(ch.n)); } }, .85)
          .to(caret, { autoAlpha: 0, duration: .2 }, 2.0)
          .fromTo(tags, { autoAlpha: 0, scale: .7, y: 6 }, { autoAlpha: 1, scale: 1, y: 0, duration: .55, ease: 'back.out(2.2)', stagger: .12 }, 1.9)
          .fromTo(knob, { x: 0 }, { x: 16, duration: .45, ease: 'power3.inOut' }, 2.55)
          .fromTo(sw, { backgroundColor: '#D9D3CE' }, { backgroundColor: '#FF6400', duration: .45, ease: 'power2.inOut' }, 2.55)
          .fromTo(saved, { autoAlpha: 0, scale: .6 }, { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(2.4)' }, 3.0)
          .fromTo(cam, { autoAlpha: 0, scale: 1.22 }, { autoAlpha: 1, scale: 1.04, duration: 1.6, ease: 'expo.out' }, 3.55)
          .to(sh, { x: () => target[0], y: () => target[1], scale: .1, duration: .95, ease: 'power4.inOut' }, 3.6)
          .to(sh, { autoAlpha: 0, duration: .3, ease: 'power1.in' }, 4.25)
          .fromTo(face, { autoAlpha: 0, scale: .4 }, { autoAlpha: 1, scale: 1, duration: .7, ease: 'back.out(1.8)' }, 4.35)
          .fromTo(q(face, 'em'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power3.out' }, 4.6)
          .fromTo(dim, { opacity: 0 }, { opacity: 1, duration: .7 }, 5.0)
          .to(cam, { scale: 1.1, duration: 4, ease: 'power1.out' }, 5.0);
        const arrival = q(note, '.tx');
        arrival.textContent = arrival.dataset.arrivalText || `${NAME} is here.`;
        noteIn(tl, note, 5.15, 30);
        ending(tl, ms, 9.6);
        return tl;
      };
      return { layout, build };
    },
    /* night alarm: the clock turns to 2:14, the camera opens on the dark shop, someone comes in, the alarm rings */
    'uc-alarm'(ms) {
      const cam = q(ms, '.ms-cam'), vid = q(cam, 'video'), red = q(cam, '.ms-red'), chip = q(ms, '.ms-arm'), lbl = q(chip, '.ms-lbl'), dot = q(chip, '.ms-dot');
      const slot = qa(ms, '.ms-slot span'), al = q(ms, '.ms-alarm'), bell = q(al, '.ms-bell');
      const mo = box(cam, 'Someone at the counter', '2:14 AM', '#FF3B30');
      const layout = () => { const m = mapper(cam); place(m, mo, .83, .335, .115, .31); mo.classList.add('end'); };
      const vplay = () => { if (!vid) return; vid.defaultPlaybackRate = .5; vid.playbackRate = .5; try { vid.currentTime = 0; } catch (e) {} const p = vid.play(); if (p) p.catch(() => {}); };
      const build = () => {
        const tl = G.timeline({ repeat: -1 });
        const t = typeIn(tl, q(ms, '.ms-type'), .15);
        tl.fromTo(slot, { yPercent: 0 }, { yPercent: -100, duration: .7, ease: 'expo.inOut' }, 1.35);
        typeOut(tl, t, 2.1);
        tl.call(vplay, null, 2.1)
          .fromTo(cam, { autoAlpha: 0, clipPath: 'circle(0% at 50% 50%)', scale: 1.2 }, { autoAlpha: 1, clipPath: 'circle(75% at 50% 50%)', duration: 1.3, ease: 'expo.inOut' }, 2.25)
          .to(cam, { scale: 1.03, duration: 2, ease: 'expo.out' }, 2.7)
          .call(() => { chip.classList.remove('hot'); lbl.textContent = lbl.dataset.alarmSetText || 'Alarm set'; dot.classList.add('ping'); }, null, 2.7)
          .fromTo(chip, { autoAlpha: 0, y: -12, scale: .9 }, { autoAlpha: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(2)' }, 2.75)
          .fromTo(mo, { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 1, scale: 1, duration: .6, ease: 'back.out(2)' }, 4.1)
          .fromTo(q(mo, 'em'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power3.out' }, 4.3)
          .call(() => { chip.classList.add('hot'); lbl.textContent = 'Alarm ringing'; }, null, 4.7)
          .fromTo(chip, { scale: 1 }, { scale: 1.08, duration: .16, yoyo: true, repeat: 1 }, 4.7)
          .fromTo(red, { opacity: 0 }, { opacity: 1, duration: .42, ease: 'sine.inOut', yoyo: true, repeat: 7 }, 4.7)
          .fromTo(al, { autoAlpha: 0, yPercent: 120 }, { autoAlpha: 1, yPercent: 0, duration: .9, ease: 'expo.out' }, 5.0)
          .fromTo(bell, { scale: 0 }, { scale: 1, duration: .6, ease: 'back.out(2.6)' }, 5.25)
          .to(bell, { keyframes: { rotate: [0, -18, 16, -12, 10, -6, 0] }, duration: .8, ease: 'none', repeat: 2, repeatDelay: .35 }, 5.7)
          .fromTo(bell, { boxShadow: '0 0 0 0 rgb(255 59 48 / .6)' }, { boxShadow: '0 0 0 16px rgb(255 59 48 / 0)', duration: 1, ease: 'power2.out', repeat: 3 }, 5.6)
          .fromTo(qa(al, 'p'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .6, ease: 'power3.out', stagger: .1 }, 5.35);
        ending(tl, ms, 9.6);
        return tl;
      };
      return { layout, build, stop: () => vid && vid.pause() };
    },
    /* blocklist: the list, then the doorway, a spotlight on the person who just came in, and the alert */
    'uc-block'(ms) {
      const cam = q(ms, '.ms-cam'), spot = q(cam, '.ms-spot'), list = q(ms, '.ms-list'), rows = qa(list, '.ms-row'), hit = q(list, '.ms-hit'), note = q(ms, '.ms-note');
      const who = box(cam, 'On your blocklist', '4:40 PM', '#FF6400', 'label-right'); let sx = '50%', sy = '50%', sr = 120;
      const layout = () => { const m = mapper(cam); place(m, who, .18, .45, .075, .2); avatar(q(hit, '.ms-av'), cam);
        const [x, y] = m.pt(.18, .45); sx = x + 'px'; sy = y + 'px'; sr = .2 * m.dw; };
      const build = () => {
        const tl = G.timeline({ repeat: -1 });
        tl.fromTo(list, { autoAlpha: 0, y: 40, scale: .93, filter: 'blur(0px)' }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out' }, .15)
          .fromTo(rows, { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: .6, ease: 'power3.out', stagger: .12 }, .5)
          .fromTo(hit, { '--hl': 0 }, { '--hl': 1, duration: .5, ease: 'power2.out' }, 1.55)
          .fromTo(q(hit, '.ms-av'), { '--ring': '0px' }, { '--ring': '3px', duration: .4, ease: 'back.out(3)' }, 1.6)
          .fromTo(hit, { scale: 1 }, { scale: 1.03, duration: .25, yoyo: true, repeat: 1, ease: 'power2.out' }, 1.6)
          .to(list, { autoAlpha: 0, scale: .9, y: -16, filter: 'blur(8px)', duration: .6, ease: 'power3.in' }, 2.55)
          .fromTo(cam, { autoAlpha: 0, scale: 1.18 }, { autoAlpha: 1, scale: 1.03, duration: 1.6, ease: 'expo.out' }, 2.75)
          .fromTo(spot, { opacity: 0, '--r': '900px', '--x': () => sx, '--y': () => sy }, { opacity: 1, '--r': () => sr + 'px', duration: 1.3, ease: 'expo.inOut' }, 3.3)
          .fromTo(who, { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: .6, ease: 'back.out(2)' }, 4.0)
          .fromTo(q(who, 'em'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power3.out' }, 4.25)
          .to(cam, { scale: 1.1, duration: 4, ease: 'power1.out' }, 4.3);
        noteIn(tl, note, 4.75, 30);
        ending(tl, ms, 9.6);
        return tl;
      };
      return { layout, build };
    },
  };

  qa(sec, '.uc-card').forEach(card => {
    const ms = q(card, '.ms'), make = stories[card.id]; if (!ms || !make) return;
    ms.classList.add('ms-ready'); const st = make(ms); let tl = null, seen = false;
    const settle = () => { /* reduced motion: show the finished moment, still */
      st.layout(); const t = st.build(); t.pause(); t.seek(8.8, false); };
    const go = () => {
      const want = card.classList.contains('on') && seen;
      if (want && !tl) { st.layout(); if (reduce.matches) { settle(); return; } tl = st.build(); }
      else if (!want && tl) { tl.progress(0).kill(); tl = null; G.set(q(ms, '.ms-curtain'), { opacity: 0 }); if (st.stop) st.stop(); }
    };
    new MutationObserver(go).observe(card, { attributes: true, attributeFilter: ['class'] });
    new IntersectionObserver(es => { seen = es[0].isIntersecting; go(); }, { threshold: .25 }).observe(ms);
    let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (tl) st.layout(); }, 150); });
    st.layout(); if (reduce.matches) settle();
  });
})();

  },
  // script 15
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('uses'); if (!sec) return;
  const cards = [...sec.querySelectorAll('.uc-card')];
  let raf = 0;
  const frame = () => {
    raf = 0;
    const T = parseFloat(getComputedStyle(cards[0]).top) || 0;
    /* how far each later card has travelled onto the stack, 0 to 1 */
    const arr = cards.map(c => { const h = c.offsetHeight, top = c.getBoundingClientRect().top - (parseFloat(c.style.getPropertyValue('--ty')) || 0);
      return Math.min(1, Math.max(0, (T + h * .9 - top) / (h * .9))); });
    cards.forEach((c, i) => {
      let d = 0; for (let j = i + 1; j < cards.length; j++) d += arr[j];
      const e = Math.min(d, 2.4);
      c.style.setProperty('--sc', (1 - .05 * e).toFixed(4));
      c.style.setProperty('--ty', (-30 * e).toFixed(2) + 'px');
      c.style.setProperty('--sh', (Math.min(d, 2) * .045).toFixed(3));
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
})();

  },
  // script 16
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('top'), stage = document.getElementById('bh-stage'); if (!sec || !stage) return;
  if (sec.classList.contains('bh-static')) { sec.classList.add('in'); return; }
  const boxes = [...stage.querySelectorAll('.bh-box')], h1 = stage.querySelector('.bh-h'), nav = document.querySelector('header.nav');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
  const IW = 1630, IH = 965, HEAD_TOP = 444 / IH, R = IW / IH;
  const clamp01 = v => Math.min(1, Math.max(0, v)), lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let mx = 0, my = 0, tx = 0, ty = 0, raf = 0, geo = null, loop = 0;
  const glowEl = stage.querySelector('.bh-glow'), ringEls = [...stage.querySelectorAll('.bh-rip i')];
  /* ripples: pill-shaped rings hugging the card, fading in as it lands and travelling slowly outward */
  function rings(now) {
    if (!geo) return;
    const { Wd, Hd, rad, p, room } = geo, appear = Math.min(1, Math.max(0, (p - .35) / .55)), drift = reduce.matches ? 0 : now / 5200;
    ringEls.forEach((el, i) => {
      const phase = (drift + i / ringEls.length) % 1, pad = 6 + phase * (room - 6);
      const fade = Math.min(1, phase * 12) * .9 * (phase < .3 ? 1 : Math.pow((1 - phase) / .7, 3));
      el.style.width = (Wd + 2 * pad).toFixed(1) + 'px'; el.style.height = (Hd + 2 * pad).toFixed(1) + 'px';
      el.style.borderRadius = (rad + pad).toFixed(1) + 'px'; el.style.zIndex = String(100 - Math.round(phase * 99));
      el.style.opacity = (appear * fade).toFixed(3);
    });
  }
  function tick(now) { loop = 0; if (!geo || geo.p <= .25) return; rings(now); if (!reduce.matches) loop = requestAnimationFrame(tick); }
  /* where the top of the camera lands for a box of this size (object-fit cover, anchored to the bottom, image box 6% larger) */
  const headTop = (t, w, h) => { const iw = w * 1.06, ih = h * 1.06, s = Math.max(iw / IW, ih / IH); return t - h * .03 + (ih - IH * s) + HEAD_TOP * IH * s; };
  function frame() {
    raf = 0;
    const W = stage.clientWidth, H = stage.clientHeight, mob = W < 640;
    const run = Math.max(1, sec.offsetHeight - H), p = ease(clamp01((scrollY - (sec.getBoundingClientRect().top + scrollY)) / run));
    const hh = h1.offsetHeight, fs = parseFloat(getComputedStyle(h1).fontSize);
    const navB = nav ? Math.max(56, Math.min(110, nav.offsetTop + nav.offsetHeight)) : 80;
    /* start: full screen, the title's second line tucked behind the top of the camera */
    const M0 = 10, l0 = M0, t0 = M0, w0 = W - 2 * M0, h0 = H - 2 * M0, R0 = Math.min(34, Math.max(22, W * .022));   /* the opening view sits in a card inset 10px, like the product page hero */
    /* the opening title sits at the same height as the family page's: up in the open space, clear of the nav */
    const hy0 = Math.min(headTop(t0, w0, h0) - hh + fs * .12, Math.max(navB + 64, H * .207));
    /* end: the picture as a card in the middle, the title above it */
    const hy1 = navB + Math.max(20, H * .04), top1 = hy1 + hh + Math.max(28, H * .045);
    /* the same settled size as the family hero: 68.6% of the width (at most 1240px), 1.85 : 1, shrunk only if the height runs out */
    let w1 = mob ? W - 28 : Math.min(W * .686, 1240), h1b = mob ? Math.min(w1 * 1.05, H - top1 - 24) : w1 / 1.85;
    const hmax = H - top1 - Math.max(24, H * .05); if (!mob && h1b > hmax) { h1b = hmax; w1 = h1b * 1.85; }
    const l1 = (W - w1) / 2;
    if (sec.dataset.w1 !== String(w1)) { sec.dataset.w1 = String(w1); sec.dispatchEvent(new Event('bh:w1')); }
    const L = lerp(l0, l1, p), T = lerp(t0, top1, p), Wd = lerp(w0, w1, p), Hd = lerp(h0, h1b, p), rad = lerp(R0, mob ? 24 : 40, p);
    boxes.forEach(b => { b.style.setProperty('--l', L + 'px'); b.style.setProperty('--t', T + 'px'); b.style.setProperty('--w', Wd + 'px'); b.style.setProperty('--h', Hd + 'px'); b.style.setProperty('--rad', rad + 'px'); });
    h1.style.setProperty('--hy', lerp(hy0, hy1, p) + 'px');
    geo = { L, T, Wd, Hd, rad, p, room: Math.max(10, Math.min(mob ? 40 : 110, l1 - 8)) };
    stage.style.setProperty('--cx', (L + Wd / 2) + 'px'); stage.style.setProperty('--cy', (T + Hd / 2) + 'px');
    glowEl.style.setProperty('--gl', Math.min(1, Math.max(0, (p - .7) / .3)).toFixed(3));
    rings(performance.now());
    if (p > .25 && !loop) loop = requestAnimationFrame(tick);
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  /* the title, as in Variation 1: each word rises out of a blur on arrival, and the letter under the cursor lifts, leaving a soft wave */
  h1.setAttribute('aria-label', 'The camera that makes you a smarter business owner.');
  const letters = [];
  [...h1.childNodes].forEach(n => {
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(word => {
      if (!word) return; if (/^\s+$/.test(word)) { frag.append(word); return; }
      const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      for (const c of word) { const ch = document.createElement('span'); ch.className = 'ch'; ch.textContent = c; w.append(ch); letters.push(ch); }
      frag.append(w);
    });
    n.replaceWith(frag);
  });
  [...h1.querySelectorAll('.w')].forEach((w, i) => { w.style.transitionDelay = (.75 + i * .17).toFixed(2) + 's'; });
  requestAnimationFrame(() => requestAnimationFrame(() => sec.classList.add('in')));
  if (!reduce.matches) {
    let wraf = 0, inside = false, px = 0;
    const wave = () => {
      wraf = 0; let live = false;
      const fs = parseFloat(getComputedStyle(h1).fontSize) || 72;
      letters.forEach(c => {
        let target = 0;
        if (inside) { const r = c.getBoundingClientRect(), dx = (r.left + r.width / 2 - px) / fs; target = -0.1 * fs * Math.exp(-(dx * dx) / (2 * 0.26 * 0.26)); }
        c.cur = (c.cur || 0) + (target - (c.cur || 0)) * 0.16;
        if (Math.abs(c.cur) < 0.04 && !target) { if (c.cur) { c.cur = 0; c.style.transform = ''; } return; }
        live = true; c.style.transform = `translateY(${c.cur.toFixed(2)}px)`;
      });
      if (live) wraf = requestAnimationFrame(wave);
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = h1.getBoundingClientRect(), padY = r.height * 0.2;
      inside = e.clientX >= r.left - 10 && e.clientX <= r.right + 10 && e.clientY >= r.top - padY && e.clientY <= r.bottom + padY;
      px = e.clientX; if (!wraf) wraf = requestAnimationFrame(wave);
    }, { passive: true });
    document.addEventListener('pointerleave', () => { inside = false; if (!wraf) wraf = requestAnimationFrame(wave); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ask);
  ask();
})();

  },
  // script 17
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  document.querySelectorAll('#uses .ms').forEach(ms => {
    const cam = ms.querySelector('.ms-cam'); if (!cam) return;
    const img = cam.querySelector('img'), vid = cam.querySelector('video');
    const src = (img && (img.currentSrc || img.getAttribute('src'))) || (vid && vid.getAttribute('poster')); if (!src) return;
    ms.style.setProperty('--poster', `url("${src}")`);
    if (!ms.querySelector(':scope > .ms-poster')) { const p = document.createElement('i'); p.className = 'ms-poster'; p.setAttribute('aria-hidden', 'true'); ms.prepend(p); }
  });
})();

  }
];

export const BUSINESS_B_BEHAVIOURS: DomBehaviour[] = [
  // script 2
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const row = document.getElementById('fs-row');
  const cards = [...document.querySelectorAll('#fs-row .fs-card')];
  if (!row || !cards.length) return;
  /* auto-play: every 4s the next story opens; paused while the pointer or keyboard focus is on the row, or it is off screen */
  const STEP = 4000;
  let auto = 0, inView = false, hovering = false, focused = false;
  const setOn = (card) => cards.forEach(c => { const on = c === card; c.classList.toggle('on', on); c.setAttribute('aria-expanded', String(on)); });
  const stop = () => { clearTimeout(auto); auto = 0; };
  const next = () => { const i = cards.findIndex(c => c.classList.contains('on')); setOn(cards[(i + 1) % cards.length]); schedule(); };
  const schedule = () => { stop(); if (inView && !hovering && !focused && !document.hidden) auto = setTimeout(next, STEP); };
  cards.forEach(card => {
    const open = () => { setOn(card); schedule(); };
    let hoverT = 0; card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || (!e.movementX && !e.movementY) || card.classList.contains('on')) return; clearTimeout(hoverT); hoverT = setTimeout(open, 60); }); card.addEventListener('pointerleave', () => clearTimeout(hoverT)); card.addEventListener('focus', open); card.addEventListener('click', open);
  });
  row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; stop(); } });
  row.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  row.addEventListener('focusin', () => { focused = true; stop(); });
  row.addEventListener('focusout', e => { if (!row.contains(e.relatedTarget)) { focused = false; schedule(); } });
  dom.on(globalThis.document, 'visibilitychange', schedule);
  new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; schedule(); }), { threshold: .3 }).observe(row);
})();

  }
];
