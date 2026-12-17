// @ts-nocheck
/* The family page scripts, from ../_original-static-site/for-home.html (generated), each run through useDomBehaviour():
   `document` only sees the section's own markup, and every listener, timer, frame and observer is removed on unmount.
   Left out: the old nav, cart, sticky bar, pre-book sheet, colour picker and FAQ (the storefront has its own). */
import type {DomBehaviour} from '~/lib/useDomBehaviour';

export const FAMILY_A_BEHAVIOURS: DomBehaviour[] = [
  // script 0
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

      (() => {
        const tile = document.querySelector('#more .mf-mem'); if (!tile) return;
        const vis = tile.querySelector('.mf-vis'), b = tile.querySelector('.mc-v'), sv = tile.querySelector('.mc-sv'), v = sv.querySelector('video'),
          bar = sv.querySelector('.mc-prog b'), tapDot = tile.querySelector('.mc-tap'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
        const wait = ms => new Promise(r => setTimeout(r, ms));
        let run = 0, open = false, seen = false, raf = 0;
        const progress = () => { bar.style.setProperty('--pr', v.duration ? Math.min(1, v.currentTime / v.duration).toFixed(4) : 0); if (open) raf = requestAnimationFrame(progress); };
        const close = () => { open = false; cancelAnimationFrame(raf); v.pause(); vis.dataset.st = 'idle'; };
        /* open from the memory's own place in the grid, play the clip once to the end, then close back to the grid */
        async function play(withTap) {
          if (open) return; const id = ++run;
          const r = b.getBoundingClientRect(), box = vis.getBoundingClientRect();
          const x = (r.left + r.width / 2 - box.left) / box.width * 100, y = (r.top + r.height / 2 - box.top) / box.height * 100;
          sv.style.setProperty('--ox', x + '%'); sv.style.setProperty('--oy', y + '%');
          if (withTap && !reduce.matches) { tapDot.style.setProperty('--tx', x + '%'); tapDot.style.setProperty('--ty', y + '%'); tapDot.classList.remove('go'); void tapDot.offsetWidth; tapDot.classList.add('go'); await wait(420); if (id !== run) return; }
          open = true; bar.style.setProperty('--pr', 0); vis.dataset.st = 'open';
          v.preload = 'auto'; try { v.currentTime = 0; } catch (e) {}
          const p = v.play(); if (p) p.catch(() => { if (id === run) setTimeout(() => { if (id === run && v.paused) close(); }, 1500); });
          raf = requestAnimationFrame(progress);
        }
        v.addEventListener('ended', () => { bar.style.setProperty('--pr', 1); setTimeout(close, 350); });
        b.addEventListener('click', () => play(false));
        /* runs on a loop while the card is in view, like the For Business alerts card: the memories arrive one after another,
           the pillow-fort memory is tapped open full screen and plays once, then they fold away and it starts again */
        const tiles = [...tile.querySelectorAll('.mf-col > .mc')];
        let lp = 0;
        async function loop() {
          const id = ++lp, ok = () => id === lp && seen;
          if (reduce.matches) { tiles.forEach(t => t.classList.add('in')); return; }
          while (ok()) {
            tiles.forEach(t => t.classList.remove('in')); await wait(500); if (!ok()) return;
            for (const t of tiles) { t.classList.add('in'); await wait(320); if (!ok()) return; }
            await wait(1100); if (!ok()) return;
            await play(true); await wait(600);
            while (open && ok()) await wait(200);
            if (!ok()) return;
            await wait(1400); if (!ok()) return;
          }
        }
        new IntersectionObserver(es => es.forEach(e => {
          const was = seen; seen = e.isIntersecting;
          if (seen && !was) loop();
          if (!seen) { lp++; run++; if (open) close(); }
        }), { threshold: 0.6 }).observe(vis);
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

  /* ---------- 01 Study 02: full screen to pill (library code) ---------- */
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
  /* Hero: static Figma frame (no scroll motion) */

  /* ---------- 02 Study 16: zoom between questions ---------- */
  const zwEl = $('#zw'), zwWorld = $('#zw-world'), zwVeil = $('#zw-veil'), zwPauseBtn = $('#zw-pause');
  const PH = [{"src": "/fhp/26-9ceacb385f.jpg", "pos": "50% 40%"}, {"src": "/fhp/27-e1b628d3bd.jpg", "pos": "45% 50%"}, {"src": "/fhp/28-98215b63a4.jpg", "pos": "52% 55%"}, {"src": "/fhp/29-5b5809eb52.jpg", "pos": "50% 45%"}, {"src": "/fhp/30-5cd48f6e7f.jpg", "pos": "50% 50%"}, {"src": "/fhp/31-0478654160.jpg", "pos": "50% 50%"}, {"src": "/fhp/32-ddedf5fa65.jpg", "pos": "55% 60%"}, {"src": "/fhp/33-6b60c6c843.jpg", "pos": "50% 40%"}, {"src": "/fhp/34-b984b59c67.jpg", "pos": "50% 40%"}, {"src": "/fhp/35-e72ccd90f7.jpg", "pos": "50% 50%"}, {"src": "/fhp/36-bac7c497b4.jpg", "pos": "50% 40%"}, {"src": "/fhp/37-68c8cbc2a0.jpg", "pos": "50% 50%"}];
  const easeIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const PATH = [[3, 2, 0], [5, 1, 1], [2, 3, 2], [1, 1, 3], [4, 3, 4]];   // the camera visits these cells in turn: [column, row, moment]
  const QS = [   // demonstration prompts
    { ask: 'Show me when the baby woke up.', a: 'Woke up at 6:42 AM', s: 'Bedroom · with Mumma' },
    { ask: 'Did Grandma take her afternoon walk?', a: 'Back from her walk at 4:40 PM', s: 'Now story time with Myra' },
    { ask: 'Show me Milo’s playtime today.', a: '3 playtime moments today', s: 'Latest at 2:15 PM · living room' },
    { ask: 'Who came to the front door?', a: 'Papa and Aarav came home', s: '6:10 PM · front door' },
    { ask: 'Show me the kids’ playtime today', a: 'Superhero practice in the living room', s: '4:30 PM · Myra and Aarav' },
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
    $('img', el).src = ph.src; $('img', el).style.objectPosition = ph.pos || '50% 50%';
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

  /* ---------- 03a Study 14: highlight pill (library shader), played when the card comes into view ---------- */
  const hl = $('#hl'), hlImg = $('#hl-img'), hlCanvas = $('#hl-canvas');
  const HL_W = 900, HL_H = 1125, HL_BOX = { cx: 455, cy: 405, w: 560, h: 330 };
  let hlDraw = () => {}, hlClock = 0, hlP = reduce.matches ? 1 : 0, hlGeo = null, hlStart = null, hlPaused = false;
  function sdPillJs(x, y, hx, hy) { const r = Math.min(hx, hy), qx = Math.abs(x) - hx + r, qy = Math.abs(y) - hy + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; }
  function hlLayout() {
    const W = hl.clientWidth, H = hl.clientHeight, sc = Math.max(W / HL_W, H / HL_H);
    const ox = (W - HL_W * sc) / 2, oy = (H - HL_H * sc) / 2, cx = ox + HL_BOX.cx * sc, cy = oy + HL_BOX.cy * sc, hx = HL_BOX.w * sc / 2, hy = HL_BOX.h * sc / 2;
    const glowBand = Math.min(hx, hy) * .5; let k = 1;
    while ([[0, 0], [W, 0], [0, H], [W, H]].some(([x, y]) => sdPillJs(x - cx, y - cy, hx * k, hy * k) > -glowBand * k)) k *= 1.08;
    hlGeo = { W, H, sc, ox, oy, cx, cy, hx, hy, kStart: k };
  }
  const hlGl = hlCanvas.getContext('webgl', { antialias: false });
    if (hlGl) {
    const gl = hlGl;
    const vs = `attribute vec2 a; varying vec2 vUv; void main() { vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;
    const fs = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTex;
      uniform vec2 uRes, uImg, uOff, uC, uHs;
      uniform float uScale, uTime, uP;
      uniform vec3 uC1, uC2, uC3;
      const float TAU = 6.28318;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      float sdPill(vec2 p, vec2 hs) { float r = min(hs.x, hs.y); vec2 q = abs(p) - hs + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      vec3 loop3(float p) {
        p = fract(p) * 3.0;
        if (p < 1.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, p));
        if (p < 2.0) return mix(uC2, uC3, smoothstep(0.0, 1.0, p - 1.0));
        return mix(uC3, uC1, smoothstep(0.0, 1.0, p - 2.0));
      }
      void main() {
        vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
        vec2 tuv = (px - uOff) / (uImg * uScale);
        vec3 col = texture2D(uTex, tuv).rgb;
        float t = uTime;
        vec2 c = px - uC;
        float r = min(uHs.x, uHs.y);
        float d = sdPill(c, uHs);
        float ang = atan(c.y, c.x);
        float n1 = fbm(tuv * vec2(2.4, 1.6) * 3.0 + vec2(t * 0.16, -t * 0.11));
        float n2 = fbm(tuv * vec2(5.0, 3.5) * 3.0 - vec2(t * 0.22, t * 0.09) + 7.3);

        // Outside the ring: black and white, a touch darker and contrastier.
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        vec3 bw = vec3(clamp((l - 0.5) * 1.08 + 0.5, 0.0, 1.0) * 0.8);
        float outside = smoothstep(-r * 0.04, r * 0.04, d);
        vec3 outCol = bw;

        // Inside the ring: Type 1 (Orbit) gradient creeping in from the rim.
        float depth = max(-d, 0.0) + n2 * n2 * r * 0.1;
        float lobes = 0.5 + 0.5 * sin(ang * 3.0 - t * 1.0 + n1 * 2.5);
        float reach = r * (0.03 + 0.22 * lobes * lobes);
        float g = pow(exp(-depth / reach), 1.3);
        vec3 tint = loop3(ang / TAU - t / 14.0 + (n1 - 0.5) * 0.3);
        vec3 inCol = mix(col, tint, g * 0.55);

        vec3 o = mix(inCol, outCol, outside);
        // Thin white rim on the ring itself.
        o = mix(o, vec3(1.0), exp(-abs(d) / 1.3) * 0.85 * smoothstep(0.0, 0.08, uP));
        gl_FragColor = vec4(o, 1.0);
      }`;
    const sh = (type, src) => {
      const o = gl.createShader(type);
      gl.shaderSource(o, src);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      return o;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    gl.uniform3fv(U('uC1'), rgb('--orange'));
    gl.uniform3fv(U('uC2'), rgb('--mint'));
    gl.uniform3fv(U('uC3'), rgb('--pink'));
    let ready = false;
    const boot = () => {
      if (ready || !hlImg.naturalWidth) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, hlImg);
      ready = true;
      hl.classList.add('gl');
    };
    if (hlImg.complete) boot(); else hlImg.addEventListener('load', boot, { once: true });
    hlDraw = () => {
      boot();
      if (!ready || !hlGeo) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(hlGeo.W * dpr), h = Math.round(hlGeo.H * dpr);
      if (hlCanvas.width !== w || hlCanvas.height !== h) { hlCanvas.width = w; hlCanvas.height = h; gl.viewport(0, 0, w, h); }
      const k = Math.exp(Math.log(hlGeo.kStart) * (1 - hlP));   // eases the ring in at a steady visual pace
      gl.uniform2f(U('uRes'), w, h);
      gl.uniform2f(U('uImg'), HL_W * dpr, HL_H * dpr);
      gl.uniform1f(U('uScale'), hlGeo.sc);
      gl.uniform2f(U('uOff'), hlGeo.ox * dpr, hlGeo.oy * dpr);
      gl.uniform2f(U('uC'), hlGeo.cx * dpr, hlGeo.cy * dpr);
      gl.uniform2f(U('uHs'), hlGeo.hx * k * dpr, hlGeo.hy * k * dpr);
      gl.uniform1f(U('uP'), hlP);
      gl.uniform1f(U('uTime'), hlClock / 1000 + 6);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  }
  hlLayout();
  const capIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); if (e.target === hl && hlStart == null) hlStart = 0; } }), { threshold: .45 });
  [hl, $('#nm'), $('#sp')].forEach(el => capIO.observe(el));
  /* Speaks only when it counts: the quiet updates arrive, fold away, then the one that matters comes through */
  const sp = $('#sp'); let spT = null;
  const spLoop = () => { if (reduce.matches) { sp.classList.add('go', 'fold'); return; } sp.classList.remove('fold'); spT = setTimeout(() => { if (!sp.classList.contains('paused')) sp.classList.add('fold'); spT = setTimeout(spLoop, 4200); }, 2400); };
  new IntersectionObserver(es => { if (es[0].isIntersecting && !spT) spLoop(); }, { threshold: .45 }).observe(sp);
  $$('.cap-pause').forEach(b => b.addEventListener('click', () => {
    const v = b.closest('.cap-vis'), on = !v.classList.contains('paused'); v.classList.toggle('paused', on);
    if (v === hl) hlPaused = on;
    b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Play animation' : 'Pause animation');
    b.innerHTML = on ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  }));
  addEventListener('resize', hlLayout);

  /* ---------- one clock for the page's animations ---------- */
  function tick(now) {
    const dt = last ? Math.min(50, now - last) : 0; last = now;
    if (!reduce.matches && !paused && visible(zwEl)) { clock += dt; zframe(); }
    if (visible(hl) && !hlPaused) {
      if (!reduce.matches) hlClock += dt;
      if (hlStart != null && hlP < 1 && !reduce.matches) { hlStart += dt; hlP = easeIO(clamp01(hlStart / 2600)); }
      hl.style.setProperty('--p', hlP.toFixed(3)); hl.classList.toggle('landed', hlP > .96); hlDraw();
    }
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
  // script 7
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('day-view'); if (!sec) return;
  const track = sec.querySelector('.sd-track'), stage = sec.querySelector('.sd-stage'), head = sec.querySelector('.sd-head'), foot = sec.querySelector('.sd-foot');
  const imgs = [...foot.querySelectorAll('img')], clock = foot.querySelector('.sd-time');
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lerp = (a, b, t) => a + (b - a) * t, cl = v => Math.min(1, Math.max(0, v));
  /* the day plays on its own: each hour fades into the next */
  let k = 0, tm = 0;
  imgs[0].classList.add('on');
  const step = () => { const prev = imgs[k]; k = (k + 1) % imgs.length; imgs.forEach(im => im.classList.remove('was')); prev.classList.remove('on'); prev.classList.add('was'); imgs[k].classList.add('on'); clock.textContent = imgs[k].dataset.t; setTimeout(() => prev.classList.remove('was'), 950); tm = setTimeout(step, k === imgs.length - 1 ? 2600 : 1500); };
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
    sec.style.setProperty('--sd-gap', Math.max(0, H - py - ph) + 'px');   /* empty space under the phone; the privacy card below tucks up into it */
    /* the screen inside the phone picture */
    const sx = px + pad, sy = py + pad, sw = pw - pad * 2, sh = ph - pad * 2, sr = pr - pad;   /* exactly the CSS phone's screen */
    stage.style.setProperty('--fx', lerp(0, sx, e) + 'px'); stage.style.setProperty('--fy', lerp(0, sy, e) + 'px');
    stage.style.setProperty('--fw', lerp(W, sw, e) + 'px'); stage.style.setProperty('--fh', lerp(H, sh, e) + 'px'); stage.style.setProperty('--fr', lerp(0, sr, e) + 'px');
    const g = cl((e - .5) / .45), gh = cl((e - .8) / .2);   /* the phone comes up with the footage; the hands only at the very end */
    stage.style.setProperty('--fq', g.toFixed(3)); stage.style.setProperty('--gq', ease(g).toFixed(3)); stage.style.setProperty('--hq2', ease(gh).toFixed(3));
    stage.style.setProperty('--hq', cl((e - .7) / .3).toFixed(3));
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
})();

  },
  // script 8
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
  // script 9
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const sec = document.getElementById('ask'); if (!sec) return;
  const track = sec.querySelector('.ak2-track'), stage = sec.querySelector('.ak2-stage'), head = sec.querySelector('.ak2-head'), box = sec.querySelector('.ak2-box');
  const comp = box.querySelector('.uc-ask'), v = comp.querySelector('video'), words = [...comp.querySelectorAll('.ua-txt > span')];
  const typed = comp.querySelector('.ua-type .ua-txt'), Q = typed ? typed.dataset.q : '';
  const thinkingIcon = comp.querySelector('.ua-thinking-icon'), resultIcon = comp.querySelector('.ua-result-icon'), answerIcon = comp.querySelector('.ua-note .uc-ai svg');
  if (answerIcon) {
    if (thinkingIcon) thinkingIcon.append(answerIcon.cloneNode(true));
    if (resultIcon) resultIcon.append(answerIcon.cloneNode(true));
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lerp = (a, b, t) => a + (b - a) * t, cl = x => Math.min(1, Math.max(0, x));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  /* the story: Kabir's question types in, a result card appears, then the matching clip plays */
  let seen = false, run = 0;
  async function loop() {
    const id = ++run, ok = () => id === run && seen;
    while (ok()) {
      comp.dataset.st = 'talk'; words.forEach(w => w.classList.remove('on'));
      try { v.currentTime = 0; } catch (e) {} const pp = v.play(); if (pp) pp.catch(() => {});
      await wait(350);
      if (typed) {   /* typed, letter by letter, and the answer follows at once */
        typed.textContent = '';
        for (let i = 1; i <= Q.length; i++) { typed.textContent = Q.slice(0, i); await wait(Q[i - 1] === ' ' ? 90 : 55 + Math.random() * 30); if (!ok()) return; }
        await wait(250); if (!ok()) return;
      } else {
        for (const w of words) { w.classList.add('on'); await wait(260); if (!ok()) return; }
        await new Promise(r => { if (v.ended) return r(); const f = () => { v.removeEventListener('ended', f); r(); }; v.addEventListener('ended', f); setTimeout(r, 3400); });
        if (!ok()) return;
      }
      await wait(400); if (!ok()) return;   /* the question settles, then alaro checks on the beige panel */
      comp.dataset.st = 'think'; await wait(1500); if (!ok()) return;
      comp.dataset.st = 'res'; await wait(2700); if (!ok()) return;   /* one result card, one thumbnail, held so the answer can be read */
      { const cur = comp.querySelector('.ua-cur'), th = comp.querySelector('.ua-th');
        if (cur && th) {   /* the cursor comes in from the corner, moves to the thumbnail and clicks it */
          cur.style.transition = 'none'; cur.style.left = '84%'; cur.style.top = '88%'; void cur.offsetWidth; cur.style.transition = '';
          comp.dataset.st = 'aim'; await wait(150); if (!ok()) return;
          const cr = comp.getBoundingClientRect(), tr = th.getBoundingClientRect();
          cur.style.left = (tr.left - cr.left + tr.width * .5) + 'px'; cur.style.top = (tr.top - cr.top + tr.height * .5) + 'px';
          await wait(750); if (!ok()) return;
          comp.dataset.st = 'click'; await wait(350); if (!ok()) return;
        } }
      comp.dataset.st = 'seen'; await wait(5450); if (!ok()) return;   /* the clip, full frame, with its place and time */
      /* a clean reset before the next round: the whole film fades out, everything goes back to the start while hidden, then fades back in */
      comp.classList.add('ua-clear'); await wait(500); if (!ok()) return;
      comp.dataset.st = 'talk'; words.forEach(w => w.classList.remove('on')); if (typed) typed.textContent = '';
      try { v.pause(); v.currentTime = 0; } catch (e) {}
      await wait(800); if (!ok()) return;
      comp.classList.remove('ua-clear');
    }
  }
  const rest = () => { run++; v.pause(); try { v.currentTime = 0; } catch (x) {} comp.classList.remove('ua-clear'); comp.dataset.st = 'talk'; words.forEach(w => w.classList.remove('on')); if (typed) typed.textContent = ''; };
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
    stage.style.height = Math.ceil(top + bh + Math.max(56, Math.min(96, VH * .08))) + 'px';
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
  // script 10
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  /* night alarm card: the break-in film plays while its card is the one on top */
  const nc = document.getElementById('uc-alarm'), nv = nc && nc.querySelector('video');
  if (nv) new MutationObserver(() => { if (nc.classList.contains('on')) { nv.preload = 'auto'; try { nv.currentTime = 0; } catch (e) {} const p = nv.play(); if (p) p.catch(() => {}); } else nv.pause(); }).observe(nc, { attributes: true, attributeFilter: ['class'] });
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
    loopWhenSeen(t, tl); }
})();

  },
  // script 11
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

/* family cards: a card's film plays while that card is on top */
document.querySelectorAll('#uses .uc-card').forEach(c => { const v = c.querySelector('video.uc-vid'); if (!v) return;
  const sync = () => { if (c.classList.contains('on')) { v.preload = 'auto'; const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); };
  new MutationObserver(sync).observe(c, { attributes: true, attributeFilter: ['class'] }); sync(); });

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
    hero.style.setProperty('margin-bottom', '110px', 'important');   /* 120px from the full-screen picture's bottom edge to the next section */
    /* how far the ripples may spread: never past the 120px gap below, the screen's edges or the subtext above, so nothing cuts them */
    const room = Math.max(10, Math.min(mob ? 60 : 150, side - 6 + (sl > 0 ? sl : 0)));   /* the same spread on every side, short of the screen's edges */
    geo = { W, H, M, hy, sy, top1, side, h1, tw, mob, room, rad0: mob ? 32 : Math.max(36, Math.min(48, W * .03)), rad1: mob ? Math.min(64, tw * .18) : Math.min(140, h1 * .24) };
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
    if (nav && scrollY - start() < 24) nav.classList.toggle('an-clear', e < .35);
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

(() => {
  const card = document.getElementById('uc-care'), G = window.gsap; if (!card) return;
  const pic = card.querySelector('.uc-pic'), al = pic.querySelector('.fd-alert'); if (!al) return;
  const more = al.querySelector('.fd-more'), th = al.querySelector('.fd-th'), full = pic.querySelector('.fd-full'), tap = pic.querySelector('.fd-tap');
  const cap = full.querySelector('.fd-cap'), btn = full.querySelector('.fd-play'), bg = pic.querySelector('.fd-bg'), wa = pic.querySelector('.uc-wa');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!G) { [al, full, wa, cap].forEach(e => e && (e.style.opacity = 1, e.style.visibility = 'visible')); more.style.height = 'auto'; return; }
  /* WhatsApp parts: words that rise, a typing bubble, then "told" with ticks that draw and turn blue */
  const split = el => { const words = el.textContent.trim().split(/\s+/); el.textContent = ''; words.forEach((w, i) => { const o = document.createElement('span'), n = document.createElement('span'); o.className = 'uw'; n.textContent = w; o.appendChild(n); el.appendChild(o); if (i < words.length - 1) el.appendChild(document.createTextNode(' ')); }); return [...el.querySelectorAll('.uw > span')]; };
  const mk = (cls, parent, html) => { const e = document.createElement('span'); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (html) e.innerHTML = html; parent.appendChild(e); return e; };
  const wIcon = wa.querySelector('.uc-wai'), wMeta = wa.querySelector('.uc-meta'), wWords = split(wa.querySelector('.uc-ans')), sent = wa.querySelector('.uc-sent');
  const text = [...sent.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim(); [...sent.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); });
  const typing = mk('uc-typing', sent, '<i></i><i></i><i></i>'), st = mk('uc-st', sent); st.textContent = text;
  const ticks = mk('uc-ticks', sent, '<svg viewBox="0 0 18 11"><path d="M1 6l3.5 3.5L11 2"/><path d="M6.5 8.5l1 1L15.5 2"/></svg>'), tp = [...ticks.querySelectorAll('path')];
  const wRing = mk('uc-ring', wa);
  let tl = null;

  function reset() {
    if (tl) { tl.kill(); tl = null; }
    G.killTweensOf([tap, al, th]);
    G.set(bg, { scale: 1.05 });
    G.set(al, { autoAlpha: 0, xPercent: -50, yPercent: -50, y: 16, scale: .9, filter: 'blur(8px)' }); al.classList.remove('live');
    G.set(more, { height: 0 }); G.set(more.children, { autoAlpha: 0, y: -6 });
    G.set(full, { autoAlpha: 0, left: 0, top: 0, width: '100%', height: '100%', borderRadius: 0 }); G.set([cap, btn], { autoAlpha: 0, scale: .9 });
    G.set(tap, { opacity: 0, scale: 1 });
    G.set(wa, { autoAlpha: 0, xPercent: -50, y: 24, scale: .88, filter: 'blur(10px)' }); G.set(wIcon, { scale: 0, rotate: -45 }); G.set(wMeta, { autoAlpha: 0, y: 6 }); G.set(wWords, { yPercent: 115 });
    G.set(typing, { autoAlpha: 0 }); G.set(st, { autoAlpha: 0, x: -6 }); G.set(ticks, { autoAlpha: 0, color: '#9aa0a6', scale: 1 }); G.set(tp, { strokeDashoffset: 12 }); G.set(wRing, { opacity: 0, scale: 1 });
  }
  function settle() {
    reset();
    G.set(bg, { scale: 1 }); G.set(full, { autoAlpha: 1 }); G.set([cap, btn], { autoAlpha: 1, scale: 1 });
    G.set(wa, { autoAlpha: 1, y: 0, scale: 1, filter: 'none' }); G.set(wIcon, { scale: 1, rotate: 0 }); G.set(wMeta, { autoAlpha: 1, y: 0 }); G.set(wWords, { yPercent: 0 });
    G.set([st, ticks], { autoAlpha: 1, x: 0 }); G.set(tp, { strokeDashoffset: 0 }); G.set(ticks, { color: '#34B7F1' });
  }
  /* a finger press: the dot lands on the target, presses it in a touch, then lifts away */
  const press = el => () => {
    const p = pic.getBoundingClientRect(), r = el.getBoundingClientRect();
    G.set(tap, { left: r.left - p.left + r.width / 2, top: r.top - p.top + r.height / 2 });
    G.timeline()
      .fromTo(tap, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: .28, ease: 'power3.out' })
      .to(tap, { scale: .82, duration: .12, ease: 'power2.in' })
      .to(el, { scale: .975, duration: .12, ease: 'power2.in' }, '<')
      .to(el, { scale: 1, duration: .35, ease: 'back.out(3)' })
      .to(tap, { opacity: 0, scale: 1.6, duration: .4, ease: 'power2.out' }, '<');
  };
  function play() {
    reset();
    if (reduce.matches) { settle(); return; }
    tl = G.timeline();
    tl.to(bg, { scale: 1, duration: 4, ease: 'power2.out' }, 0)
      /* 1. the urgent alert drops in from the top, already rounded, coming into focus */
      .to(al, { autoAlpha: 1, y: 0, duration: .6, ease: 'expo.out' }, .4)
      .to(al, { scale: 1, filter: 'blur(0px)', duration: .9, ease: 'elastic.out(1, .8)' }, .42)
      .add(() => al.classList.add('live'), 1.0)
      /* 2. a tap opens it in place: the card grows downward, the details and the still fade in */
      .add(press(al), 2.2)
      .to(more, { height: 'auto', duration: .75, ease: 'power3.inOut' }, 2.55)
      .to(more.children, { autoAlpha: 1, y: 0, duration: .5, ease: 'power2.out', stagger: .1 }, 2.8)
      /* 3. a tap on the still: it grows out of the card to fill the frame, and the footage takes over */
      .add(press(th), 4.3)
      .add(() => {
        const p = pic.getBoundingClientRect(), r = th.getBoundingClientRect();
        G.set(full, { autoAlpha: 1, left: r.left - p.left, top: r.top - p.top, width: r.width, height: r.height, borderRadius: 14 });
        G.to(full, { left: 0, top: 0, width: pic.clientWidth, height: pic.clientHeight, borderRadius: 0, duration: .9, ease: 'expo.inOut', onComplete: () => G.set(full, { width: '100%', height: '100%' }) });
      }, 4.75)
      .to(al, { autoAlpha: 0, y: -10, scale: .96, duration: .45, ease: 'power2.in' }, 4.8)
      .to(cap, { autoAlpha: 1, scale: 1, duration: .45, ease: 'back.out(2)' }, 5.55)
      .to(btn, { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(2.2)' }, 5.65)
      /* 4. WhatsApp confirms: the message rises in, types, sends, and is read */
      .to(wa, { autoAlpha: 1, y: 0, duration: .55, ease: 'expo.out' }, 6.4)
      .to(wa, { scale: 1, filter: 'blur(0px)', duration: .9, ease: 'elastic.out(1, .8)' }, 6.42)
      .to(wIcon, { scale: 1, rotate: 0, duration: .75, ease: 'back.out(2.6)' }, 6.65)
      .to(wMeta, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, 6.75)
      .to(wWords, { yPercent: 0, duration: .62, ease: 'power3.out', stagger: .034 }, 6.8)
      .fromTo(wRing, { opacity: .6, scale: 1 }, { opacity: 0, scale: 1.1, duration: 1.1, ease: 'power2.out' }, 6.9)
      .to(typing, { autoAlpha: 1, duration: .25 }, 7.25)
      .to(typing, { autoAlpha: 0, duration: .2 }, 8.2)
      .to(ticks, { autoAlpha: 1, duration: .01 }, 8.25)
      .to(st, { autoAlpha: 1, x: 0, duration: .5, ease: 'power3.out' }, 8.25)
      .to(tp[0], { strokeDashoffset: 0, duration: .28, ease: 'power2.out' }, 8.55)
      .to(tp[1], { strokeDashoffset: 0, duration: .28, ease: 'power2.out' }, 8.7)
      .to(ticks, { color: '#34B7F1', duration: .4 }, 9.3)
      .fromTo(ticks, { scale: 1 }, { scale: 1.25, duration: .18, yoyo: true, repeat: 1, ease: 'power2.out' }, 9.3);
    tl.time(.3);   /* start right at the alert's entrance: no empty first frame */
  }
  function leave() { if (tl) { tl.kill(); tl = null; } G.to([al, full, wa], { autoAlpha: 0, duration: .25, onComplete: reset }); }
  reset();
  /* start as soon as the card comes into view (not only once it reaches the top of the stack); stop when it leaves the view */
  let playing = false;
  const start = () => { if (playing) return; playing = true; play(); };
  const stop = () => { if (!playing) return; playing = false; leave(); };
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? start() : stop()), { threshold: 0.15 }).observe(pic);
  new MutationObserver(() => { if (card.classList.contains('on')) start(); }).observe(card, { attributes: true, attributeFilter: ['class'] });
  if (card.classList.contains('on')) start();
})();

  },
  // script 15
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const card = document.getElementById('uc-door'), G = window.gsap; if (!card || !G) return;
  const pic = card.querySelector('.uc-pic'), scene = pic.querySelector('.pr-scene'); if (!scene) return;
  const img = scene.querySelector('img'), cv = scene.querySelector('canvas'), grain = scene.querySelector('.pr-grain');
  const tag = pic.querySelector('.pr-tag'), first = pic.querySelector('.uc-note:not(.pr-note)'), note = pic.querySelector('.pr-note'), vid = pic.querySelector('video');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /* where Priya stands in the photo (1672 x 941): the pill that settles around her */
  const IW = 1672, IH = 941, BOX = { cx: 748, cy: 585, w: 330, h: 690 };
  const st = { p: 0 };
  let geo = null, draw = () => {}, glReady = false, raf = 0, t0 = performance.now();

  const sdPill = (x, y, hx, hy) => { const r = Math.min(hx, hy), qx = Math.abs(x) - hx + r, qy = Math.abs(y) - hy + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };
  function layout() {
    const W = scene.clientWidth, H = scene.clientHeight; if (!W) return;
    const sc = Math.max(W / IW, H / IH), ox = (W - IW * sc) / 2, oy = (H - IH * sc) / 2;
    const cx = ox + BOX.cx * sc, cy = oy + BOX.cy * sc, hx = BOX.w * sc / 2, hy = Math.min(BOX.h * sc / 2, H * .46);
    let k = 1; const band = Math.min(hx, hy) * .5;
    while ([[0, 0], [W, 0], [0, H], [W, H]].some(([x, y]) => sdPill(x - cx, y - cy, hx * k, hy * k) > -band * k)) k *= 1.08;
    geo = { W, H, sc, ox, oy, cx, cy, hx, hy, kStart: k };
    /* the name tag sits just right of the pill, near her shoulders; it flips left if there is no room */
    const right = cx + hx + 14, tw = tag.offsetWidth || 90;
    G.set(tag, { left: right + tw < W - 12 ? right : cx - hx - 14 - tw, top: Math.max(14, cy - hy * .62) });
  }
  const gl = cv.getContext('webgl', { antialias: false });
  if (gl) {
    const vs = 'attribute vec2 a; varying vec2 vUv; void main() { vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }';
    const fs = `precision highp float;
      varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uRes, uImg, uOff, uC, uHs; uniform float uScale, uTime, uP; uniform vec3 uC1, uC2, uC3;
      const float TAU = 6.28318;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      float sdPill(vec2 p, vec2 hs) { float r = min(hs.x, hs.y); vec2 q = abs(p) - hs + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      vec3 loop3(float p) { p = fract(p) * 3.0; if (p < 1.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, p)); if (p < 2.0) return mix(uC2, uC3, smoothstep(0.0, 1.0, p - 1.0)); return mix(uC3, uC1, smoothstep(0.0, 1.0, p - 2.0)); }
      void main() {
        vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
        vec2 tuv = (px - uOff) / (uImg * uScale);
        vec3 col = texture2D(uTex, tuv).rgb;
        float t = uTime; vec2 c = px - uC; float r = min(uHs.x, uHs.y); float d = sdPill(c, uHs); float ang = atan(c.y, c.x);
        float n1 = fbm(tuv * vec2(2.4, 1.6) * 3.0 + vec2(t * 0.16, -t * 0.11));
        float n2 = fbm(tuv * vec2(5.0, 3.5) * 3.0 - vec2(t * 0.22, t * 0.09) + 7.3);
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        vec3 bw = vec3(clamp((l - 0.5) * 1.08 + 0.5, 0.0, 1.0) * 0.8);
        float outside = smoothstep(-r * 0.04, r * 0.04, d);
        float depth = max(-d, 0.0) + n2 * n2 * r * 0.1;
        float lobes = 0.5 + 0.5 * sin(ang * 3.0 - t * 1.0 + n1 * 2.5);
        float reach = r * (0.03 + 0.22 * lobes * lobes);
        float g = pow(exp(-depth / reach), 1.3);
        vec3 tint = loop3(ang / TAU - t / 14.0 + (n1 - 0.5) * 0.3);
        vec3 o = mix(mix(col, tint, g * 0.55), bw, outside);
        o = mix(o, vec3(1.0), exp(-abs(d) / 1.3) * 0.85 * smoothstep(0.0, 0.08, uP));
        gl_FragColor = vec4(o, 1.0);
      }`;
    try {
      const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
      const U = n => gl.getUniformLocation(pr, n), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
      gl.uniform3fv(U('uC1'), hex('#8BC2FF')); gl.uniform3fv(U('uC2'), hex('#FFAEC7')); gl.uniform3fv(U('uC3'), hex('#FFC199'));
      const boot = () => {
        if (glReady || !img.naturalWidth) return;
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); glReady = true;
      };
      if (img.complete) boot(); else img.addEventListener('load', boot, { once: true });
      draw = now => {
        boot(); if (!glReady) return; if (!geo) layout(); if (!geo) return;
        const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(geo.W * dpr), h = Math.round(geo.H * dpr);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
        const k = Math.exp(Math.log(geo.kStart) * (1 - st.p));
        gl.uniform2f(U('uRes'), w, h); gl.uniform2f(U('uImg'), IW * dpr, IH * dpr); gl.uniform1f(U('uScale'), geo.sc);
        gl.uniform2f(U('uOff'), geo.ox * dpr, geo.oy * dpr); gl.uniform2f(U('uC'), geo.cx * dpr, geo.cy * dpr);
        gl.uniform2f(U('uHs'), geo.hx * k * dpr, geo.hy * k * dpr); gl.uniform1f(U('uP'), st.p);
        gl.uniform1f(U('uTime'), reduce.matches ? 6 : (now - t0) / 1000 + 6);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
    } catch (e) { draw = () => {}; }
  }
  /* the second notification: same rounded arrival as the first */
  const split = el => { const words = el.textContent.trim().split(/\s+/); el.textContent = ''; words.forEach((w, i) => { const o = document.createElement('span'), n = document.createElement('span'); o.className = 'uw'; n.textContent = w; o.appendChild(n); el.appendChild(o); if (i < words.length - 1) el.appendChild(document.createTextNode(' ')); }); return [...el.querySelectorAll('.uw > span')]; };
  const nIcon = note.querySelector('.uc-ai'), nMeta = note.querySelector('.uc-meta'), nWords = split(note.querySelector('.uc-ans'));
  const nRing = document.createElement('i'); nRing.className = 'uc-ring'; note.appendChild(nRing);
  let tl = null;
  const loop = now => { raf = 0; if (!card.classList.contains('on')) return; draw(now); raf = requestAnimationFrame(loop); };
  function reset() {
    if (tl) { tl.kill(); tl = null; }
    st.p = 0; G.set(scene, { autoAlpha: 0, scale: 1.06 }); G.set(grain, { opacity: 0 }); G.set(tag, { autoAlpha: 0, x: -8, scale: .9 });
    G.set(note, { autoAlpha: 0, xPercent: -50, y: -24, scale: .86, filter: 'blur(10px)' }); G.set(nIcon, { scale: 0, rotate: -45 }); G.set(nMeta, { autoAlpha: 0, y: 6 }); G.set(nWords, { yPercent: 115 }); G.set(nRing, { opacity: 0, scale: 1 });
  }
  function play() {
    reset(); geo = null; layout();
    if (!raf) raf = requestAnimationFrame(loop);
    const fin = () => { st.p = 1; G.set(scene, { autoAlpha: 1, scale: 1 }); G.set(grain, { opacity: .5 }); G.set(tag, { autoAlpha: 1, x: 0, scale: 1 }); G.set(note, { autoAlpha: 1, y: 0, scale: 1, filter: 'none' }); G.set(nIcon, { scale: 1, rotate: 0 }); G.set(nMeta, { autoAlpha: 1, y: 0 }); G.set(nWords, { yPercent: 0 }); if (first) G.set(first, { autoAlpha: 0 }); };
    if (reduce.matches) { fin(); return; }
    /* the night-vision clip and its "unknown face" alert play first (about 4.5s); then the daytime moment */
    tl = G.timeline({ delay: 6 });
    if (first) tl.to(first, { autoAlpha: 0, y: 12, scale: .96, duration: .45, ease: 'power2.in' }, 0);
    tl.to(scene, { autoAlpha: 1, duration: .6, ease: 'power1.out' }, .2)
      .to(scene, { scale: 1, duration: 1.6, ease: 'power3.out' }, .2)
      .add(() => { if (vid) vid.pause(); }, .9)
      /* the pill closes in from beyond the edges and settles around her; the scene outside turns black and white */
      .to(st, { p: 1, duration: 1.9, ease: 'power2.inOut' }, 1.0)
      .to(grain, { opacity: .5, duration: 1.4, ease: 'power1.inOut' }, 1.2)
      .to(tag, { autoAlpha: 1, x: 0, scale: 1, duration: .6, ease: 'back.out(2.2)' }, 2.75)
      /* the notification: rounded the whole way, it rises, scales up with a soft spring and comes into focus */
      .to(note, { autoAlpha: 1, y: 0, duration: .55, ease: 'expo.out' }, 3.1)
      .to(note, { scale: 1, filter: 'blur(0px)', duration: .9, ease: 'elastic.out(1, .8)' }, 3.12)
      .to(nIcon, { scale: 1, rotate: 0, duration: .75, ease: 'back.out(2.6)' }, 3.36)
      .to(nMeta, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, 3.46)
      .to(nWords, { yPercent: 0, duration: .62, ease: 'power3.out', stagger: .034 }, 3.52)
      .fromTo(nRing, { opacity: .6, scale: 1 }, { opacity: 0, scale: 1.1, duration: 1.1, ease: 'power2.out' }, 3.6);
  }
  function leave() { if (tl) { tl.kill(); tl = null; } G.to([scene, tag, note], { autoAlpha: 0, duration: .25, onComplete: reset }); }
  reset();
  let was = false;
  const sync = () => { const on = card.classList.contains('on'); if (on === was) return; was = on; on ? play() : leave(); };
  new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ['class'] }); sync();
  addEventListener('resize', () => { geo = null; layout(); });
})();

  },
  // script 16
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

/* Ask (family): show the result card, then play Kabir's clip after its thumbnail click animation */
(() => {
  const box = document.querySelector('#ask .uc-ask'), v = box && box.querySelector('video.ua-i'); if (!v) return;
  const sync = () => {
    if (box.dataset.st === 'clicking') { v.preload = 'auto'; try { v.currentTime = 0; } catch (e) {} v.pause(); }
    else if (box.dataset.st === 'seen') { const p = v.play(); if (p) p.catch(() => {}); }
    else v.pause();
  };
  new MutationObserver(sync).observe(box, { attributes: true, attributeFilter: ['data-st'] }); sync();
})();

  },
  // script 17
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const track = document.getElementById('top'), stage = document.getElementById('fh5-stage'); if (!track || !stage || !track.classList.contains('fh5')) return;
  const film = document.getElementById('fh5-film'), canvas = document.getElementById('fh5-cv'), ctx = canvas.getContext('2d', { alpha: false });
  const front = document.getElementById('fh5-front'), canvas2 = document.getElementById('fh5-cv2'), ctx2 = canvas2.getContext('2d');
  const CAMS = [[0.509,0.4057,0.0599],[0.5089,0.4049,0.0594],[0.5086,0.4036,0.0589],[0.5086,0.4021,0.0583],[0.5087,0.4002,0.0573],[0.5087,0.3994,0.0573],[0.5088,0.3977,0.0557],[0.5089,0.397,0.0557],[0.5091,0.3958,0.0547],[0.5091,0.3945,0.0542],[0.5093,0.393,0.0526],[0.5095,0.3923,0.0526],[0.5094,0.3904,0.051],[0.5095,0.3901,0.0505],[0.5094,0.3892,0.0495],[0.5094,0.3883,0.049],[0.5092,0.3871,0.0479],[0.509,0.3866,0.0474],[0.5086,0.3857,0.0464],[0.5085,0.3852,0.0458],[0.5083,0.3846,0.0453],[0.508,0.384,0.0448],[0.5076,0.3831,0.0438],[0.5075,0.3827,0.0432],[0.5068,0.3816,0.0422],[0.5067,0.3814,0.0417],[0.5064,0.3809,0.0411],[0.5061,0.3803,0.0406],[0.5059,0.3796,0.0401],[0.5058,0.3791,0.0401],[0.5055,0.378,0.0391],[0.5054,0.3777,0.0391],[0.5052,0.3769,0.038],[0.5049,0.3762,0.038],[0.5046,0.3749,0.037],[0.5046,0.3743,0.037],[0.5044,0.3728,0.0359],[0.5044,0.3725,0.0359],[0.5044,0.3718,0.0354],[0.5045,0.371,0.0344],[0.5046,0.3701,0.0344],[0.5047,0.3693,0.0339],[0.5052,0.3682,0.0333],[0.5054,0.3674,0.0333],[0.5059,0.3664,0.0328],[0.5067,0.3653,0.0323],[0.5084,0.3627,0.0318],[0.5092,0.3615,0.0318],[0.5116,0.3579,0.0307],[0.5121,0.3573,0.0307],[0.5131,0.3563,0.0307],[0.5129,0.3563,0.0307],[0.5126,0.3578,0.0302],[0.5125,0.358,0.0302],[0.5122,0.3592,0.0297],[0.5121,0.3595,0.0297],[0.5119,0.361,0.0292],[0.5117,0.361,0.0292],[0.5115,0.3621,0.0286],[0.5113,0.3624,0.0286],[0.511,0.3637,0.0281],[0.5109,0.364,0.0286],[0.5105,0.3657,0.0276],[0.5104,0.3659,0.0276],[0.5102,0.3674,0.0271],[0.5099,0.3676,0.0271],[0.5096,0.3688,0.0266],[0.5096,0.3694,0.026],[0.5093,0.3705,0.0255],[0.5092,0.3709,0.026],[0.509,0.3724,0.0255],[0.5089,0.3727,0.0255],[0.5086,0.3738,0.025],[0.5084,0.3741,0.025],[0.5083,0.376,0.0245],[0.508,0.3762,0.024],[0.5078,0.3775,0.024],[0.5078,0.3781,0.0234],[0.5076,0.3794,0.0229],[0.5075,0.3799,0.0229],[0.5073,0.3814,0.0224],[0.5071,0.3815,0.0224],[0.5068,0.3829,0.0219],[0.5067,0.3833,0.0219],[0.5065,0.3846,0.0214],[0.5063,0.3848,0.0214],[0.5059,0.3863,0.0208],[0.5059,0.3869,0.0203],[0.5057,0.3882,0.0203],[0.5057,0.3886,0.0198],[0.5054,0.3902,0.0198],[0.5054,0.3905,0.0198],[0.5053,0.3916,0.0193],[0.5053,0.3919,0.0193],[0.5051,0.3932,0.0188],[0.5052,0.3935,0.0188],[0.505,0.3945,0.0182],[0.5049,0.3946,0.0181],[0.505,0.3957,0.018],[0.5048,0.396,0.018],[0.5047,0.3968,0.0179],[0.5047,0.3968,0.0178],[0.5047,0.3982,0.0177],[0.5045,0.3984,0.0177],[0.5044,0.3997,0.0176],[0.5042,0.4001,0.0175],[0.504,0.4011,0.0174],[0.5038,0.4014,0.0174],[0.5038,0.4025,0.0173],[0.5038,0.4028,0.0172],[0.5038,0.4039,0.0171],[0.5039,0.4043,0.017],[0.5038,0.4052,0.017],[0.5038,0.4054,0.0169],[0.5036,0.4063,0.0168],[0.5036,0.4065,0.0167],[0.5034,0.4072,0.0167],[0.5035,0.4074,0.0166],[0.5034,0.4081,0.0165],[0.5035,0.4086,0.0164],[0.5036,0.4094,0.0164],[0.5035,0.4094,0.0163],[0.5035,0.4105,0.0162],[0.5035,0.4109,0.0161],[0.5032,0.4119,0.016],[0.5032,0.4123,0.016],[0.5031,0.4134,0.0159],[0.5031,0.4138,0.0158],[0.503,0.4147,0.0157],[0.5029,0.4148,0.0157],[0.5029,0.4158,0.0156],[0.5028,0.4161,0.0155],[0.5028,0.417,0.0154],[0.5028,0.4173,0.0154],[0.5027,0.4186,0.0153],[0.5027,0.4189,0.0152],[0.5026,0.4199,0.0151],[0.5026,0.4201,0.015],[0.5025,0.4211,0.015],[0.5025,0.4214,0.0149],[0.5024,0.4225,0.0148],[0.5023,0.4227,0.0147],[0.5022,0.4236,0.0147],[0.5022,0.4239,0.0146],[0.5021,0.4249,0.0145],[0.5021,0.4251,0.0144],[0.5019,0.4263,0.0143],[0.5019,0.4265,0.0143],[0.5019,0.4272,0.0142],[0.5019,0.4274,0.0141],[0.5018,0.4282,0.014],[0.5019,0.4285,0.014],[0.5017,0.429,0.0139],[0.5017,0.4292,0.0138],[0.5016,0.4295,0.0137],[0.5017,0.4296,0.0137],[0.5016,0.4301,0.0136],[0.5016,0.4302,0.0135],[0.5016,0.4307,0.0134],[0.5016,0.4308,0.0133],[0.5015,0.4312,0.0133],[0.5016,0.4314,0.0132],[0.5016,0.4318,0.0131],[0.5016,0.4319,0.013],[0.5016,0.4323,0.013],[0.5017,0.4324,0.0129],[0.5016,0.4328,0.0128],[0.5017,0.4329,0.0127],[0.5016,0.4332,0.0127],[0.5016,0.4332,0.0126],[0.5016,0.4336,0.0125]];
  const glowEl = document.getElementById('fh5-glow'), edgeCv = document.getElementById('fh5-edge'), rip = document.getElementById('fh5-rip'), rings = [...rip.querySelectorAll('i')], title = document.getElementById('hero-title');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const N = 171, K = N - 1, AR = 16 / 9;
  const clamp01 = v => Math.min(1, Math.max(0, v)), lerp = (a, b, f) => a + (b - a) * f;
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, easeOut = x => 1 - Math.pow(1 - x, 3);
  /* the title's words rise in on arrival, as in the Variation 1 hero */
  title.setAttribute('aria-label', 'Every camera sees, Alaro understands.');
  /* exactly as on the business hero (and Variation 1): each word rises out of a blur on arrival, and the letter under the cursor lifts */
  const letters = [];
  [...title.childNodes].forEach(n => { if (n.nodeType !== 3) return; const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.append(w); return; } const sp = document.createElement('span'); sp.className = 'w'; sp.setAttribute('aria-hidden', 'true');
      for (const ch of w) { const c = document.createElement('span'); c.className = 'ch'; c.textContent = ch; sp.append(c); letters.push(c); } f.append(sp); });
    n.replaceWith(f); });
  [...title.querySelectorAll('.w')].forEach((w, i) => { w.style.transitionDelay = (.75 + i * .17).toFixed(2) + 's'; });
  if (!reduce.matches) {
    let wraf = 0, inside = false, px = 0;
    const wave = () => {
      wraf = 0; let live = false; const fs = parseFloat(getComputedStyle(title).fontSize) || 72;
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
      const r = title.getBoundingClientRect(), padY = r.height * 0.2;
      inside = e.clientX >= r.left - 10 && e.clientX <= r.right + 10 && e.clientY >= r.top - padY && e.clientY <= r.bottom + padY;
      px = e.clientX; if (!wraf) wraf = requestAnimationFrame(wave);
    }, { passive: true });
    document.addEventListener('pointerleave', () => { inside = false; if (!wraf) wraf = requestAnimationFrame(wave); });
  }
  requestAnimationFrame(() => requestAnimationFrame(() => track.classList.add('in')));

  /* ----- the film's frames: the opening first, then the rest from coarse to fine ----- */
  const frames = new Array(N).fill(null), srcOf = i => '/hero5/f' + String(i).padStart(3, '0') + '.webp';
  let next = 0, loading = false, drawn = -1, want = 0;
  const order = []; for (let i = 0; i < 24; i++) order.push(i); order.push(K);
  for (let st = 16; st >= 1; st >>= 1) for (let i = 24; i < N; i += st) if (!order.includes(i)) order.push(i);
  function loadOne() { if (next >= order.length) return; const i = order[next++], im = new Image(); im.decoding = 'async';
    im.onload = () => { frames[i] = im; if (drawn < 0 || Math.abs(i - want) <= Math.abs(drawn - want)) draw(want, true); loadOne(); }; im.onerror = loadOne; im.src = srcOf(i); }
  function startLoad() { if (loading) return; loading = true; for (let n = 0; n < 6; n++) loadOne(); }
  function draw(k, force) { want = k; let i = -1;
    for (let d = 0; d < N; d++) { if (k - d >= 0 && frames[k - d]) { i = k - d; break; } if (k + d < N && frames[k + d]) { i = k + d; break; } }
    if (i < 0 || (i === drawn && !force)) return; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(frames[i], 0, 0, canvas.width, canvas.height); drawn = i;
    /* the camera head of this frame, cut out as a circle onto the top layer */
    const c = CAMS[i], cw = canvas2.width, ch = canvas2.height, rr = c[2] * cw * .56;
    ctx2.clearRect(0, 0, cw, ch); ctx2.save(); ctx2.beginPath(); ctx2.arc(c[0] * cw, c[1] * ch, rr, 0, Math.PI * 2); ctx2.clip();
    ctx2.drawImage(frames[i], 0, 0, cw, ch); ctx2.restore(); }

  /* ----- the moving edge gradient round the frame (the same Orbit shader as Variation 5) ----- */
  const edge = (() => {
    const gl = edgeCv.getContext('webgl', { antialias: false, premultipliedAlpha: true, alpha: true }); if (!gl) return null;
    const vs = 'attribute vec2 a; varying vec2 vUv; void main() { vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }';
    const fs = `precision highp float;
      varying vec2 vUv; uniform vec2 uRes; uniform float uTime, uRad; uniform vec3 uC1, uC2, uC3;
      const float TAU = 6.28318;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      float sdRound(vec2 p, vec2 hs, float r) { r = min(r, min(hs.x, hs.y)); vec2 q = abs(p) - hs + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      vec3 loop3(float p) { p = fract(p) * 3.0; if (p < 1.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, p)); if (p < 2.0) return mix(uC2, uC3, smoothstep(0.0, 1.0, p - 1.0)); return mix(uC3, uC1, smoothstep(0.0, 1.0, p - 2.0)); }
      void main() {
        vec2 uv = vec2(vUv.x, 1.0 - vUv.y), px = uv * uRes, c = px - uRes * 0.5;
        float h = min(uRes.x, uRes.y), t = uTime;
        float depth = max(-sdRound(c, uRes * 0.5, uRad), 0.0), ang = atan(c.y, c.x);
        float n1 = fbm(uv * vec2(2.4, 1.6) + vec2(t * 0.16, -t * 0.11)), n2 = fbm(uv * vec2(5.0, 3.5) - vec2(t * 0.22, t * 0.09) + 7.3);
        float d = depth + n2 * n2 * h * 0.04;
        float lobes = 0.5 + 0.5 * sin(ang * 3.0 - t * 1.0 + n1 * 2.5);
        float reach = h * (0.012 + 0.07 * lobes * lobes);
        float veil = pow(clamp(exp(-d / reach), 0.0, 1.0), 1.3);
        vec3 tint = loop3(ang / TAU - t / 14.0 + (n1 - 0.5) * 0.3);
        float inside = 1.0 - smoothstep(-1.0, 1.0, sdRound(c, uRes * 0.5, uRad));
        float a = veil * 0.5 * inside;
        gl_FragColor = vec4(tint * a, a);
      }`;
    const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    try {
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
      const U = n => gl.getUniformLocation(pr, n), hex = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255);
      gl.uniform3fv(U('uC1'), hex('#FF6400')); gl.uniform3fv(U('uC2'), hex('#00E16C')); gl.uniform3fv(U('uC3'), hex('#FF86AB'));
      return (now, radPx) => {
        const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.max(1, Math.round(edgeCv.clientWidth * dpr)), h = Math.max(1, Math.round(edgeCv.clientHeight * dpr));
        if (edgeCv.width !== w || edgeCv.height !== h) { edgeCv.width = w; edgeCv.height = h; gl.viewport(0, 0, w, h); }
        gl.uniform2f(U('uRes'), w, h); gl.uniform1f(U('uRad'), radPx * dpr); gl.uniform1f(U('uTime'), reduce.matches ? 6 : now / 1000 + 6);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
    } catch (e) { return null; }
  })();

  /* ----- ripples: soft cream rings in the frame's shape, spreading out behind it as it settles, then breathing slowly ----- */
  let fx = null, fxLoop = 0;
  function paintFx(now) {
    if (!fx) return;
    const { w, h, r, sp, room, roomY } = fx;
    const drift = reduce.matches ? 0 : now / 5200, appear = clamp01((sp - .35) / .55);
    rings.forEach((el, i) => {
      const phase = (drift + i / rings.length) % 1, pad = 6 + phase * (room - 6), padY = pad;
      const f = Math.min(1, phase * 12) * .9 * (phase < .3 ? 1 : Math.pow((1 - phase) / .7, 3));
      el.style.width = (w + 2 * pad).toFixed(1) + 'px'; el.style.height = (h + 2 * padY).toFixed(1) + 'px';
      el.style.borderRadius = (r + pad).toFixed(1) + 'px'; el.style.zIndex = String(100 - Math.round(phase * 99));
      el.style.opacity = (appear * f).toFixed(3);
    });
  }
  const fxTick = now => { fxLoop = 0; if (!fx || fx.sp <= .25 || track.getBoundingClientRect().bottom < 0) return; paintFx(now); fxLoop = requestAnimationFrame(fxTick); };

  /* the settled frame, centred below the nav with the title above it */
  function rectGeo(W, H) {
    const mob = W < 640, tf = Math.min(72, Math.max(38, 16 + W * .042)), gap = mob ? 24 : 36, nav = mob ? 64 : 76, margin = mob ? 40 : 56;
    const extra = tf * 2.04 + gap;
    let rw = mob ? W - 40 : Math.min(W * .686, 1240), rh = mob ? Math.min(rw * 1.05, H - nav - margin - extra) : rw / 1.85;
    if (!mob && rh > H - nav - margin - extra) { rh = H - nav - margin - extra; rw = rh * 1.85; }
    const top = nav + (H - nav - (extra + rh)) / 2;
    if (track.dataset.w1 !== String(rw)) { track.dataset.w1 = String(rw); track.dispatchEvent(new Event('bh:w1')); }
    return { rw, rh, rx: (W - rw) / 2, ry: top + extra, rr: mob ? 36 : 56, mob, tf, gap };
  }
  let ww = 0, wh = 0;
  function layout() {
    const W = stage.clientWidth, H = stage.clientHeight;
    ww = W; wh = W / AR; if (wh < H) { wh = H; ww = H * AR; }
    Object.assign(film.style, { width: ww + 'px', height: wh + 'px' }); Object.assign(front.style, { width: ww + 'px', height: wh + 'px' });
    const dpr = Math.min(devicePixelRatio || 1, 2), cw = Math.max(2, Math.round(Math.min(ww * dpr, 2560)));
    canvas.width = canvas2.width = cw; canvas.height = canvas2.height = Math.round(cw / AR); drawn = -1; draw(want, true);
  }
  /* scroll sets a target; the film eases towards it every frame, so it glides instead of stepping */
  let cur = -1, tgt = 0, loopR = 0;
  const target = () => reduce.matches ? 1 : clamp01(-track.getBoundingClientRect().top / Math.max(1, track.offsetHeight - stage.clientHeight));
  function step() { loopR = 0; if (cur < 0) cur = tgt; cur += (tgt - cur) * .14; if (Math.abs(tgt - cur) < .0003) cur = tgt; render(cur); if (cur !== tgt) loopR = requestAnimationFrame(step); }
  function update(force) { tgt = target(); if (force) { cur = tgt; render(cur); return; } if (!loopR) loopR = requestAnimationFrame(step); }
  function render(raw) {
    const W = stage.clientWidth, H = stage.clientHeight;
    /* scrolling plays the film frame by frame across the track */
    const kf = clamp01(raw / .9) * K; draw(Math.round(kf)); startLoad();
    /* the first part of the scroll closes the full-screen film into the rounded frame */
    const sp = ease(clamp01(raw / .14)), g = rectGeo(W, H);
    /* the opening view sits in a card inset 10px with soft corners, like the product page hero */
    const M0 = 10, R0 = Math.min(34, Math.max(22, W * .022));
    const x = lerp(M0, g.rx, sp), y = lerp(M0, g.ry, sp), w = lerp(W - 2 * M0, g.rw, sp), h = lerp(H - 2 * M0, g.rh, sp), r = lerp(R0, g.rr, sp);
    const s = lerp(1, Math.max(g.rw / ww, g.rh / wh), sp);
    const focus = lerp(.5, .74, ease(clamp01((kf - 84) / 34)));
    const fw = ww * s, fh = wh * s;
    const L = Math.min(x, Math.max(x + w - fw, x + w / 2 - focus * fw)), T = Math.min(y, Math.max(y + h - fh, y + h / 2 - fh / 2));
    Object.assign(film.style, { left: L.toFixed(1) + 'px', top: T.toFixed(1) + 'px', transformOrigin: '0 0', transform: `scale(${s.toFixed(5)})` });
    const lx = (x - L) / s, ly = (y - T) / s, lw = w / s, lh = h / s;
    film.style.clipPath = `inset(${ly.toFixed(1)}px ${(ww - lx - lw).toFixed(1)}px ${(wh - ly - lh).toFixed(1)}px ${lx.toFixed(1)}px round ${(r / s).toFixed(1)}px)`;
    Object.assign(front.style, { left: film.style.left, top: film.style.top, transformOrigin: '0 0', transform: film.style.transform, clipPath: film.style.clipPath });
    Object.assign(glowEl.style, { left: x.toFixed(1) + 'px', top: y.toFixed(1) + 'px', width: w.toFixed(1) + 'px', height: h.toFixed(1) + 'px', borderRadius: r.toFixed(1) + 'px', opacity: clamp01((sp - .7) / .3).toFixed(3) });
    /* the title: large and white over the film, then it rises out above the frame in ink */
    const fs = parseFloat(getComputedStyle(title).fontSize) || 72, th = title.offsetHeight || fs * 2.04;
    const c0 = CAMS[0], headTop = T + (c0[1] * wh - c0[2] * ww * .56) * s;
    const ty0 = Math.max(90, headTop - th + fs * .3), ty1 = y - g.gap - th;
    title.style.transform = `translate(-50%, ${lerp(ty0, ty1, sp).toFixed(1)}px)`;
    const cc = Math.round(lerp(255, 17, clamp01((sp - .35) / .5)));
    title.style.color = `rgb(${cc} ${cc} ${cc})`; title.style.textShadow = 'none';
    rip.style.left = (x + w / 2) + 'px'; rip.style.top = (y + h / 2) + 'px';
    fx = { w, h, r, sp, room: Math.max(10, Math.min(g.mob ? 40 : 110, g.rx - 8)), roomY: 0 };
    paintFx(performance.now()); if (!fxLoop) fxLoop = requestAnimationFrame(fxTick);
  }
  let tick = false;
  addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; update(); }); }, { passive: true });
  addEventListener('resize', () => { layout(); update(true); });
  layout(); startLoad(); update(true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => update(true));
})();

  }
];

export const FAMILY_B_BEHAVIOURS: DomBehaviour[] = [
  // script 2
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  const cards = [...document.querySelectorAll('#fs-row .fs-card')];
  cards.forEach(card => {
    const open = () => cards.forEach(c => { const on = c === card; c.classList.toggle('on', on); c.setAttribute('aria-expanded', String(on)); });
    let hoverT = 0; card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || (!e.movementX && !e.movementY) || card.classList.contains('on')) return; clearTimeout(hoverT); hoverT = setTimeout(open, 60); }); card.addEventListener('pointerleave', () => clearTimeout(hoverT)); card.addEventListener('focus', open); card.addEventListener('click', open);
  });
})();

  }
];
