// @ts-nocheck
/* The story page scripts, from ../_original-static-site/about.html (generated), each run through useDomBehaviour():
   `document` only sees the section's own markup, and every listener, timer, frame and observer is removed on unmount.
   Left out: the old nav, cart, sticky bar, pre-book sheet, colour picker and FAQ (the storefront has its own). */
import type {DomBehaviour} from '~/lib/useDomBehaviour';

export const STORY_A_BEHAVIOURS: DomBehaviour[] = [
  // script 2
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, ms));

  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.as .rv').forEach(el => reduce ? el.classList.add('in') : io.observe(el));

  /* the hero headline: words rise in one after another */
  const hh = document.querySelector('.as-q1-h');
  if (hh) { hh.querySelectorAll('.wd').forEach((w, i) => { w.style.transitionDelay = (0.15 + i * 0.08) + 's'; }); requestAnimationFrame(() => requestAnimationFrame(() => { hh.classList.add('in'); hh.closest('.as-q1').classList.add('in-pic'); })); }

  /* the day at home plays on its own while in view: each hour fades into the next (as on For Family) */
  const feed = document.getElementById('as-feed');
  if (feed && feed.querySelectorAll('img').length > 1) {
    const imgs = [...feed.querySelectorAll('img')], clock = feed.querySelector('.as-time'); let k = 0, tm = 0;
    imgs[0].classList.add('on');
    const step = () => { const prev = imgs[k]; k = (k + 1) % imgs.length; imgs.forEach(im => im.classList.remove('was')); prev.classList.remove('on'); prev.classList.add('was'); imgs[k].classList.add('on'); clock.textContent = imgs[k].dataset.t; setTimeout(() => prev.classList.remove('was'), 950); tm = setTimeout(step, k === imgs.length - 1 ? 2600 : 1500); };
    if (!reduce) new IntersectionObserver(es => es.forEach(e => { clearTimeout(tm); if (e.isIntersecting) tm = setTimeout(step, 1300); }), { threshold: .15 }).observe(feed);
  }

  /* the entrance alert: highlight the person, then reveal the notification, as in the homepage's kept moment */
  if (feed && feed.querySelector('.as-feed-target')) {
    let run = 0, seen = false;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    async function loop() {
      const id = ++run, ok = () => id === run && seen;
      while (ok()) {
        feed.dataset.st = 'idle';
        await wait(700);
        if (!ok()) return;
        feed.dataset.st = 'ring';
        await wait(1600);
        if (!ok()) return;
        feed.dataset.st = 'done';
        await wait(7200);
      }
    }
    dom.on(feed, 'pointerenter', e => {
      if (e.pointerType === 'touch' || reduce) return;
      seen = true;
      loop();
    });
    new IntersectionObserver(es => es.forEach(e => {
      const was = seen;
      seen = e.isIntersecting;
      if (reduce) {
        feed.dataset.st = 'done';
        return;
      }
      if (seen && !was) loop();
      if (!seen) run++;
    }), {threshold: .35}).observe(feed);
  }

  /* What we build: the fly-in, as on the homepage */
  const fly = document.getElementById('as-fly');
  if (fly) {
    const box = document.getElementById('as-fly-box'), stage = fly.firstElementChild, vid = box.querySelector('video');
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lerp = (a, b, t) => a + (b - a) * t;
    let raf = 0;
    const frame = () => {
      raf = 0; if (reduce) return;
      const W = document.documentElement.clientWidth, H = innerHeight, r = fly.getBoundingClientRect(), st = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - H))), e = ease(Math.min(1, p / .82)), eh = ease(Math.min(1, p / .6));
      const gx = parseFloat(getComputedStyle(document.querySelector('main.as')).getPropertyValue('--gx')) || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pad-x')) || 40;
      const cw = Math.min(W, 1920), bw = cw - 2 * Math.min(gx, cw * .08), M = 10;
      const yTop = M + Math.min(150, Math.max(80, H * .13)), oh = stage.querySelector('.as-fly-out'), hh0 = oh ? oh.offsetHeight : 160;
      const y2 = Math.max(100, yTop * .8), ybox = y2 + hh0 * .8 + Math.max(24, H * .035);
      const fh = Math.max(220, Math.min(bw * 9 / 16, H - ybox - 16));
      const sideL = (st.width - bw) / 2, sideR = sideL, colL = Math.max(0, (W - 1920) / 2), l0 = colL + M - st.left, r0 = M - (W - colL - st.right);
      box.style.setProperty('--l', lerp(l0, sideL, e) + 'px'); box.style.setProperty('--r', lerp(r0, sideR, e) + 'px');
      box.style.setProperty('--t', lerp(0, ybox, eh) + 'px'); box.style.setProperty('--b', lerp(M, H - ybox - fh, eh) + 'px');
      box.style.setProperty('--rad', lerp(32, 28, e) + 'px'); box.style.setProperty('--ttl', (1 - e).toFixed(3));
      stage.style.setProperty('--hy', lerp(yTop, y2, e).toFixed(1) + 'px'); stage.style.setProperty('--hs', lerp(1, .78, e).toFixed(4)); stage.style.setProperty('--sw', st.width + 'px');
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); frame();
    new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { vid.preload = 'auto'; const pl = vid.play(); if (pl) pl.catch(() => {}); } else vid.pause(); }), { threshold: .05 }).observe(box);
  }

  /* Where we are: the homepage's "Get alaro" match cut. Every scene was shot so the camera head sits at the same point
     (50.719%, 39.281% of a 1920 x 1080 frame, 5.375% of its width); the world is sized so that point stays centred, and scroll cuts between scenes */
  const mcT = document.getElementById('as-mc');
  if (mcT) {
    const stage = document.getElementById('as-mc-stage'), world = document.getElementById('as-mc-world'), copy = document.getElementById('as-mc-copy');
    const scenes = [...world.querySelectorAll('.mc-scene')], tag = stage.querySelector('.mc-tag span'), MC = { x: 0.50719, y: 0.39281, d: 0.05375 };
    let shown = 0;
    const layout = () => {
      const W = stage.clientWidth, H = stage.clientHeight; if (!W) return;
      let ww = Math.max(W / (2 * (1 - MC.x)), H * 16 / 9), wh = ww * 9 / 16;
      if (wh < H) { wh = H; ww = H * 16 / 9; }
      const left = Math.min(0, W / 2 - MC.x * ww), top = Math.min(0, Math.max(H - wh, H * 0.4 - MC.y * wh));
      Object.assign(world.style, { width: ww + 'px', height: wh + 'px', left: left + 'px', top: top + 'px' });
      const d = MC.d * ww, headY = top + MC.y * wh;
      const want = headY + d * 1.48 + Math.max(18, d * 0.35), room = H - copy.offsetHeight - Math.max(60, H * 0.08);
      copy.style.top = Math.max(headY + d * 1.1, Math.min(want, room)) + 'px';   // under the camera, but never into the place tag
    };
    const frame = () => {
      const r = mcT.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - stage.clientHeight))), n = scenes.length - 1;
      const i = reduce ? 0 : p < 0.1 ? 0 : Math.min(n, 1 + Math.floor((p - 0.1) / (0.9 / n)));
      if (i !== shown) { scenes[shown].classList.remove('on'); scenes[i].classList.add('on'); tag.textContent = scenes[i].dataset.name; shown = i; }
    };
    scenes.forEach(im => { im.loading = 'eager'; });
    layout(); frame();
    addEventListener('resize', () => { layout(); frame(); });
    let tk = false; addEventListener('scroll', () => { if (tk) return; tk = true; requestAnimationFrame(() => { frame(); tk = false; }); }, { passive: true });
  }

  /* hero variations: keep the lens ripples over the camera, wherever object-fit: cover crops the photo */
  document.querySelectorAll('.as-rings').forEach(rg => {
    const sec = rg.parentElement, im = sec.querySelector('figure img'), py = parseFloat(rg.dataset.py || '.55');
    const place = () => {
      const W = sec.clientWidth, H = sec.clientHeight, iw = im.naturalWidth || 2048, ih = im.naturalHeight || 1156;
      const k = Math.max(W / iw, H / ih), w = iw * k, h = ih * k;
      Object.assign(rg.style, { width: w + 'px', height: h + 'px', left: (W - w) * .5 + 'px', top: (H - h) * py + 'px' });
    };
    place(); im.addEventListener('load', place); addEventListener('resize', place);
  });

  /* the turn: each word lights up as the sentence crosses the middle of the screen; "answer" in orange */
  const turn = document.getElementById('as-turn');
  if (turn) {
    turn.innerHTML = turn.textContent.trim().split(/\s+/).map(w => `<span class="w${/^answer/i.test(w) ? ' hot' : ''}">${w}</span>`).join(' ');
    const ws = [...turn.querySelectorAll('.w')];
    if (reduce) ws.forEach(w => w.classList.add('on'));
    else {
      const paint = () => { const r = turn.getBoundingClientRect(), vh = innerHeight; const p = Math.min(1, Math.max(0, (vh * .78 - r.top) / (r.height + vh * .3))); const n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); };
      addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); paint();
    }
  }

  /* gentle parallax on the large pictures */
  if (!reduce) {
    const par = [...document.querySelectorAll('.as [data-par]')];
    let tick = false;
    const move = () => { tick = false; const vh = innerHeight; par.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; const k = parseFloat(el.dataset.par) || 0; el.style.translate = `0 ${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px`; }); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true }); move();
  }

  /* ask it in plain words: each question is asked, alaro thinks for a moment, then answers */
  document.querySelectorAll('.as-ask').forEach(ask => {
    const a = ask.querySelector('.as-a .as-ans'), txt = a.textContent;
    if (reduce) { ask.classList.add('q-on', 'a-on'); return; }
    new IntersectionObserver(async (es, obs) => {
      if (!es[0].isIntersecting) return; obs.disconnect();
      await wait(250); ask.classList.add('q-on'); await wait(750);
      a.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>'; ask.classList.add('a-on'); await wait(1000);
      a.textContent = txt;
    }, { threshold: .55 }).observe(ask);
  });
})();

  },
  // script 3
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

/* Our Story hero: the homepage hero's edge glow (same shader and colours), toned down and weighted to the bottom edge */
(() => {
  const cv = document.getElementById('as-glow'); if (!cv) return;
  const hero = cv.closest('section'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); if (!gl) return;
  const vs = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }';
  const fs = `
    precision highp float;
    uniform vec2 uRes; uniform float uTime, uRad; uniform vec3 uC1, uC2, uC3;
    const float TAU = 6.28318;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
    float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
    float sdRound(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    float angDist(float a, float b) { return mod(a - b + 3.14159, TAU) - 3.14159; }
    void main() {
      vec2 px = gl_FragCoord.xy, c = px - uRes * 0.5, uv = px / uRes;
      float h = min(uRes.x, uRes.y), t = uTime;
      float depth = max(-sdRound(c, uRes * 0.5, uRad), 0.0);
      float n1 = fbm(uv * vec2(2.4, 1.6) + vec2(t * 0.05, -t * 0.04));
      float n2 = fbm(uv * vec2(5.0, 3.5) - vec2(t * 0.07, t * 0.03) + 7.3);
      float d = depth + n2 * n2 * h * 0.06;
      float ang = atan(c.y / uRes.y, c.x / uRes.x);
      float a1 = t * 0.11 + sin(t * 0.13) * 1.3;
      float a2 = -t * 0.08 + 2.1 + sin(t * 0.07 + 1.0) * 1.6;
      float a3 = t * 0.05 + 4.2 + sin(t * 0.17 + 2.0) * 1.1;
      float g1 = exp(-pow(angDist(ang, a1) / 0.8, 2.0)) * exp(-d / (h * (0.045 + 0.09 * (0.5 + 0.5 * sin(t * 0.50)))));
      float g2 = exp(-pow(angDist(ang, a2) / 0.7, 2.0)) * exp(-d / (h * (0.045 + 0.09 * (0.5 + 0.5 * sin(t * 0.37 + 2.0)))));
      float g3 = exp(-pow(angDist(ang, a3) / 0.9, 2.0)) * exp(-d / (h * (0.045 + 0.09 * (0.5 + 0.5 * sin(t * 0.43 + 4.0)))));
      float g = 1.0 - (1.0 - g1) * (1.0 - g2) * (1.0 - g3);
      vec3 tint = (uC1 * g1 + uC2 * g2 + uC3 * g3) / (g1 + g2 + g3 + 1e-4);
      float side = mix(1.0, 0.3, smoothstep(0.0, 0.75, uv.y));   /* full strength at the bottom edge, about a third at the top */
      float alpha = pow(clamp(g, 0.0, 1.0), 1.3) * (0.3 + 0.06 * n1) * side;
      gl_FragColor = vec4(tint * alpha, alpha);
    }`;
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  gl.uniform3fv(U('uC1'), hex('#FF6400')); gl.uniform3fv(U('uC2'), hex('#00E16C')); gl.uniform3fv(U('uC3'), hex('#FF86AB'));
  let visible = true;
  const draw = now => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(U('uRes'), w, h);
    gl.uniform1f(U('uRad'), parseFloat(getComputedStyle(hero).borderTopLeftRadius) * dpr);
    gl.uniform1f(U('uTime'), reduce.matches ? 18.0 : now / 1000 + 18.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  (function loop(now) { if (visible && !reduce.matches) draw(now); requestAnimationFrame(loop); })(performance.now());
  draw(performance.now());
  setTimeout(() => cv.classList.add('on'), reduce.matches ? 0 : 1200);
  addEventListener('resize', () => draw(performance.now()));
})();

  },
  // script 4
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

/* Hero, Version 2: scroll-linked and eased, with a little inertia so it glides the same way up and down.
   Line one scales from its opening size to a small heading and rises; the question rises in below it, out of a soft blur. */
(() => {
  const sec = document.getElementById('as-q2'); if (!sec || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = sec.querySelector('.as-q2-card'), a = sec.querySelector('.as-q2-a'), b = sec.querySelector('.as-q2-b');
  const c01 = v => Math.min(1, Math.max(0, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, mix = (x, y, t) => x + (y - x) * t;
  let hA = 0, hB = 0, s = .36, top0 = 0, cur = null, raf = 0;
  const measure = () => {
    const i = document.createElement('i'); i.style.cssText = 'position:absolute;visibility:hidden;height:var(--top)'; card.appendChild(i); top0 = i.getBoundingClientRect().height; i.remove();
    hA = a.offsetHeight; hB = b.offsetHeight; s = parseFloat(getComputedStyle(a).getPropertyValue('--s')) || .36;
  };
  const target = () => {
    const r = sec.getBoundingClientRect(), vh = innerHeight, run = Math.max(1, sec.offsetHeight - vh);
    return { enter: c01((vh - r.top) / vh), p: c01(-r.top / run) };
  };
  const paint = ({ enter, p }) => {
    const H = card.clientHeight, room = H - top0;
    const t = ease(c01((p - .06) / .62));                     /* line one: scale and rise */
    const q = ease(c01((p - .3) / .5));                       /* the question: overlaps the end of line one's move, so it reads as one motion */
    const intro = ease(c01((enter - .15) / .7));              /* line one settles in as the card arrives */
    const gap = Math.max(18, hA * s * .45), endH = hA * s;
    const endTop = top0 + (room - (endH + gap + hB)) / 2, startTop = top0 + (room - hA) / 2;
    const sc = mix(1, s, t), y = mix(startTop, endTop, t) + (1 - intro) * 40;
    a.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
    a.style.opacity = (intro * mix(1, .9, t)).toFixed(3);
    b.style.transform = `translate3d(0, ${(endTop + endH + gap + (1 - q) * 56).toFixed(2)}px, 0)`;
    b.style.opacity = q.toFixed(3);
    b.style.filter = q < 1 ? `blur(${((1 - q) * 8).toFixed(2)}px)` : 'none';
    card.style.setProperty('--p', (p * .7 + t * .3).toFixed(4));
  };
  /* a touch of inertia: the drawn state eases toward the scroll position, so motion stays smooth in both directions */
  const loop = () => {
    raf = 0; const tg = target();
    if (!cur) cur = { ...tg };
    cur.enter += (tg.enter - cur.enter) * .2; cur.p += (tg.p - cur.p) * .16;
    paint(cur);
    if (Math.abs(tg.p - cur.p) > .0005 || Math.abs(tg.enter - cur.enter) > .0005) raf = requestAnimationFrame(loop);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(loop); };
  a.style.top = b.style.top = '0px';
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { measure(); cur = null; ask(); });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { measure(); cur = null; ask(); });
  measure(); cur = target(); paint(cur);
})();

  }
];

export const STORY_B_BEHAVIOURS: DomBehaviour[] = [

];
