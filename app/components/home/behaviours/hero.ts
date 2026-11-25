// @ts-nocheck
/* Ported from the static site's vanilla JS (hero: layout, parallax, edge glow, 3D camera head, talking camera, hero film, title wave).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';
import * as THREE from 'three-legacy';

export default function initHero(dom: DomScope) {
  const {document, window} = dom;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /* ---------- Hero ---------- */
  // The world box is the photo at its natural 2000 x 1125 proportion, sized to cover the hero.
  // The words and the camera live inside it, so the camera always sits exactly on the sideboard.
  const hero = document.getElementById('hero');
  const world = document.getElementById('world');
  const title = document.getElementById('title');
  const AR = 2000 / 1125,
    CAM_X0 = 1016.5 / 2000,
    HEAD_Y0 = 443.5 / 1125; // head centre in the original shot
  const HV_DX = -18 / 2000,
    HV_DY = -16 / 1125; // the film's sideboard sits a touch left and higher than the photo's
  let CAM_X = CAM_X0,
    HEAD_Y = HEAD_Y0;
  let resizeHead3d = () => {};
  function layoutHero() {
    const W = hero.clientWidth,
      H = hero.clientHeight;
    const hvOn = document.documentElement.classList.contains('hv');
    CAM_X = CAM_X0 + (hvOn ? HV_DX : 0);
    HEAD_Y = HEAD_Y0 + (hvOn ? HV_DY : 0);
    let ww = W,
      wh = W / AR;
    if (wh < H) {
      wh = H;
      ww = H * AR;
    }
    // Keep the camera near the centre when the sides are cropped (phones), and the shelf in view vertically.
    const left = Math.min(0, Math.max(W - ww, W / 2 - CAM_X * ww));
    const top = Math.min(0, Math.max(H - wh, (H - wh) * 0.45));
    Object.assign(world.style, {
      width: ww + 'px',
      height: wh + 'px',
      left: left + 'px',
      top: top + 'px'
    });
    world.style.setProperty('--hvdx', (hvOn ? HV_DX * ww : 0).toFixed(2) + 'px');
    world.style.setProperty('--hvdy', (hvOn ? HV_DY * wh : 0).toFixed(2) + 'px');
    // The words: as wide as the design on desktop, never wider than the screen on phones.
    const fs = Math.min(ww * 0.092, W * 0.19);
    title.style.fontSize = fs + 'px';
    // Baseline a little below the lens, so the camera head covers the lower half of the letters.
    title.style.top = HEAD_Y * wh - fs * 0.975 + 'px'; // the words ride higher, mostly clear of the camera
    // The camera stays exactly where it stands in the original shot, which is the middle of the screen.
    // The words are placed so the camera sits in the gap between them.
    const [w1, w2] = title.querySelectorAll('.w');
    const gapFromCentre = (w1.offsetLeft + w1.offsetWidth + w2.offsetLeft) / 2 - title.offsetWidth / 2;
    title.style.left = CAM_X * ww - gapFromCentre + 'px';
    resizeHead3d(); // set once the 3D head exists
  }
  layoutHero();
  window.__layoutHero = layoutHero;
  dom.on(window, 'resize', layoutHero);
  dom.requestAnimationFrame(() => dom.requestAnimationFrame(() => hero.classList.add('in')));
  // Parallax: the room and the camera move together, a little slower than the page;
  // the words rise faster, sliding up out from behind the camera.
  let heroTick = false;
  const parallax = () => {
    if (document.documentElement.classList.contains('v5')) {
      heroTick = false;
      return;
    } // Variation 5 drives the hero itself
    const y = Math.min(hero.clientHeight, Math.max(0, scrollY));
    world.style.transform = `translate3d(0, ${(y * 0.28).toFixed(1)}px, 0)`;
    title.style.transform = `translate3d(0, ${(-y * 0.3).toFixed(1)}px, 0)`;
    heroTick = false;
  };
  dom.on(window, 'scroll', () => {
    if (heroTick || reduce.matches) return;
    heroTick = true;
    dom.requestAnimationFrame(parallax);
  }, {
    passive: true
  });

  // A very subtle brand edge gradient: three warm pools wander the inside edge of the hero at random.
  const glowCanvas = document.getElementById('hero-glow');
  const gl = glowCanvas.getContext('webgl', {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false
  });
  let glowOn = true,
    glowVisible = true;
  if (gl) {
    const vs = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }';
    const fs = `
        precision highp float;
        uniform vec2 uRes;
        uniform float uTime, uRad;
        uniform vec3 uC1, uC2, uC3;
        const float TAU = 6.28318;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
        }
        float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
        float sdRound(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
        float angDist(float a, float b) { return mod(a - b + 3.14159, TAU) - 3.14159; }
        void main() {
          vec2 px = gl_FragCoord.xy, c = px - uRes * 0.5, uv = px / uRes;
          float h = min(uRes.x, uRes.y), t = uTime;
          float depth = max(-sdRound(c, uRes * 0.5, uRad), 0.0);
          float n1 = fbm(uv * vec2(2.4, 1.6) + vec2(t * 0.05, -t * 0.04));
          float n2 = fbm(uv * vec2(5.0, 3.5) - vec2(t * 0.07, t * 0.03) + 7.3);
          float d = depth + n2 * n2 * h * 0.06;            // irregular, wavy inner boundary
          float ang = atan(c.y / uRes.y, c.x / uRes.x);    // even spread round a wide frame
          // Three pools drifting at their own pace, wandering back and forth so the pattern never repeats exactly.
          float a1 = t * 0.11 + sin(t * 0.13) * 1.3;
          float a2 = -t * 0.08 + 2.1 + sin(t * 0.07 + 1.0) * 1.6;
          float a3 = t * 0.05 + 4.2 + sin(t * 0.17 + 2.0) * 1.1;
          float g1 = exp(-pow(angDist(ang, a1) / 0.8, 2.0)) * exp(-d / (h * (0.045 + 0.09 * (0.5 + 0.5 * sin(t * 0.50)))));
          float g2 = exp(-pow(angDist(ang, a2) / 0.7, 2.0)) * exp(-d / (h * (0.045 + 0.09 * (0.5 + 0.5 * sin(t * 0.37 + 2.0)))));
          float g3 = exp(-pow(angDist(ang, a3) / 0.9, 2.0)) * exp(-d / (h * (0.045 + 0.09 * (0.5 + 0.5 * sin(t * 0.43 + 4.0)))));
          float g = 1.0 - (1.0 - g1) * (1.0 - g2) * (1.0 - g3);
          vec3 tint = (uC1 * g1 + uC2 * g2 + uC3 * g3) / (g1 + g2 + g3 + 1e-4);
          float alpha = pow(clamp(g, 0.0, 1.0), 1.3) * (0.42 + 0.08 * n1);
          gl_FragColor = vec4(tint * alpha, alpha);
        }`;
    const sh = (type, src) => {
      const o = gl.createShader(type);
      gl.shaderSource(o, src);
      gl.compileShader(o);
      return o;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
    gl.uniform3fv(U('uC1'), hex('#FF6400')); // Orbit: orange
    gl.uniform3fv(U('uC2'), hex('#00E16C')); // mint
    gl.uniform3fv(U('uC3'), hex('#FF86AB')); // pink
    const draw = now => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.round(glowCanvas.clientWidth * dpr),
        h = Math.round(glowCanvas.clientHeight * dpr);
      if (glowCanvas.width !== w || glowCanvas.height !== h) {
        glowCanvas.width = w;
        glowCanvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(U('uRes'), w, h);
      gl.uniform1f(U('uRad'), parseFloat(getComputedStyle(hero).borderTopLeftRadius) * dpr);
      gl.uniform1f(U('uTime'), reduce.matches ? 18.0 : now / 1000 + 18.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    new dom.IntersectionObserver(([e]) => {
      glowVisible = e.isIntersecting;
    }).observe(hero);
    (function loop(now) {
      if (glowOn && glowVisible && !reduce.matches) draw(now);
      dom.requestAnimationFrame(loop);
    })(performance.now());
    draw(performance.now());
    dom.setTimeout(() => glowCanvas.classList.add('on'), reduce.matches ? 0 : 1600);
    dom.on(window, 'resize', () => draw(performance.now()));
  }
  // The camera head follows the cursor: it turns left, right, up and down towards it, with the lens sliding
  // inside the glass and a soft highlight moving the other way. Everything eases, so it never snaps.
  // With no cursor (phones, or the mouse resting) it looks gently around the room by itself.
  const camEl = document.getElementById('cam');
  const camHead = document.getElementById('cam-head');
  const camLens = document.getElementById('cam-lens');
  const camSheen = document.getElementById('cam-sheen');
  const look = {
      x: 0,
      y: 0
    },
    aim = {
      x: 0,
      y: 0
    };

  // The whole camera as one real-time 3D model, built to the proportions of the product renders: a cylinder
  // head lying on its side with the glass face on the front (our photo of the face) and the speaker grille
  // on its left, a short neck, and a round base with a lid. The head pans on the base and tilts on its neck.
  // 1 unit = the head's diameter.
  const FACE3D = '/assets/inline/5253eae6dc.webp';
  const buildHead3d = () => {
    const T = THREE,
      canvas = document.getElementById('cam-3d');
    if (!T || reduce.matches) return null;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        premultipliedAlpha: true
      });
    } catch (e) {
      return null;
    }
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const scene = new T.Scene();
    const R = 0.5,
      LZ = 1.1; // head radius, and head depth (about 1.1 diameters in the side view)
    const GAP = 0.15,
      BASE_H = 0.58; // neck gap under the head, and base height, as in the original shot
    const FOV = 14,
      YC = -0.275; // camera field of view, and the model height at the middle of the canvas
    const view = new T.PerspectiveCamera(FOV, 1, 0.1, 60);
    const cream = new T.Color('#f1ece6').convertSRGBToLinear(); // warm white, like the product in the room
    // Speaker grille: a block of small holes on the head's left side
    const gc = document.createElement('canvas');
    gc.width = 1024;
    gc.height = 256;
    const g = gc.getContext('2d');
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, 1024, 256);
    g.fillStyle = '#3a332e';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
      g.beginPath();
      g.arc(768 - 50 + i * 20, 128 - 40 + j * 20, 4.2, 0, Math.PI * 2);
      g.fill();
    }
    const sideTex = new T.CanvasTexture(gc);
    sideTex.encoding = T.sRGBEncoding;
    sideTex.anisotropy = 4;
    const satin = new T.MeshStandardMaterial({
      color: cream,
      map: sideTex,
      roughness: 0.55,
      metalness: 0
    });
    const plain = new T.MeshStandardMaterial({
      color: cream,
      roughness: 0.55,
      metalness: 0,
      side: T.DoubleSide
    });

    // Base: a round body with a slightly wider lid on top, soft edges
    const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 128);
    const baseGeo = lathe([[0, 0], [0.40, 0], [0.44, 0.008], [0.472, 0.03], [0.494, 0.07], [0.503, 0.12], [0.505, 0.44], [0.508, 0.456], [0.514, 0.468], [0.516, 0.49], [0.51, 0.512], [0.494, 0.525], [0.47, 0.527], [0, 0.527]]);
    baseGeo.scale(1.07, BASE_H / 0.527, 1.07); // width and height measured from the original shot
    const bc = [],
      bp = baseGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const y = bp.getY(i),
        k = Math.min(1, Math.max(0, y / 0.17));
      const f = 0.9 + 0.1 * (k * k * (3 - 2 * k)); // a touch darker and warmer towards the foot
      bc.push(f, f * 0.97, f * 0.94);
    }
    baseGeo.setAttribute('color', new T.Float32BufferAttribute(bc, 3));
    const base = new T.Mesh(baseGeo, new T.MeshStandardMaterial({
      color: cream,
      vertexColors: true,
      roughness: 0.6,
      metalness: 0,
      side: T.DoubleSide
    }));
    base.position.y = -R - GAP - BASE_H - 0.02;
    scene.add(base);

    // Head and neck: the pan group turns on the base; the head group nods on its hinge
    const pan = new T.Group();
    scene.add(pan);
    const neck = new T.Mesh(new T.CylinderGeometry(0.07, 0.075, GAP + 0.18, 40), plain);
    neck.position.set(0, -R - GAP / 2 + 0.02, -0.2);
    pan.add(neck);
    const hinge = new T.Mesh(new T.CylinderGeometry(0.115, 0.125, 0.07, 48), plain);
    hinge.position.set(0, -R - 0.005, -0.2);
    pan.add(hinge);
    const head = new T.Group();
    pan.add(head);
    const FILLET = 0.055; // the back edge is rounded, as on the product
    const body = new T.Mesh(new T.CylinderGeometry(R, R, LZ - FILLET, 128, 1, true), satin);
    body.rotation.x = Math.PI / 2;
    body.position.z = FILLET / 2;
    head.add(body);
    const edge = new T.Mesh(new T.TorusGeometry(R - FILLET, FILLET, 24, 128), plain);
    edge.position.z = -LZ / 2 + FILLET;
    head.add(edge);
    const back = new T.Mesh(new T.CircleGeometry(R - FILLET, 128), plain);
    back.position.z = -LZ / 2;
    back.rotation.y = Math.PI;
    head.add(back);
    const faceTex = new T.TextureLoader().load(FACE3D, () => {
      ready = true;
      draw();
    });
    faceTex.encoding = T.sRGBEncoding;
    faceTex.anisotropy = 4;
    // Mostly the photo itself (emissive), with a little gloss so the glass catches the light as it turns.
    const face = new T.Mesh(new T.CircleGeometry(R, 128), new T.MeshStandardMaterial({
      color: 0x080808,
      map: faceTex,
      emissive: 0xffffff,
      emissiveMap: faceTex,
      emissiveIntensity: 0.96,
      roughness: 0.2,
      metalness: 0
    }));
    face.position.z = LZ / 2 + 0.002;
    head.add(face);
    const rim = new T.Mesh(new T.TorusGeometry(R - 0.006, 0.012, 12, 128), new T.MeshStandardMaterial({
      color: cream,
      roughness: 0.32
    }));
    rim.position.z = LZ / 2;
    head.add(rim);
    scene.add(new T.HemisphereLight(0xfffbf6, 0x8f6544, 0.3)); // soft room light above, warm wood bounce below
    const key = new T.DirectionalLight(0xfffbf6, 0.95); // the sun, from the left and a little above, as in the room
    key.position.set(-3, 1.4, 1.8);
    scene.add(key);
    const bounce = new T.DirectionalLight(0xb9794d, 0.55); // light thrown back by the sideboard onto the right and underside
    bounce.position.set(2.8, -1.0, 1.4);
    scene.add(bounce);
    let ready = false,
      lastKey = '';
    function size() {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      view.aspect = w / h;
      // Put the face plane at exactly one head-diameter of screen pixels per unit, so the model matches its box.
      const D = camEl.offsetWidth * 0.9930;
      const dist = h / D / (2 * Math.tan(FOV * Math.PI / 360));
      const EL = 4 * Math.PI / 180; // the original shot looks down on the camera a little, so the base sits on the table in an ellipse
      view.position.set(0, YC + dist * Math.sin(EL), LZ / 2 + dist * Math.cos(EL));
      view.lookAt(0, YC, LZ / 2);
      view.updateProjectionMatrix();
      lastKey = '';
      draw();
    }
    function draw() {
      if (!ready) return;
      renderer.render(scene, view);
    }
    size();
    dom.on(window, 'resize', size);
    resizeHead3d = size;
    camEl.classList.add('is-3d'); // from here on the photo camera is never shown
    return {
      size,
      set(x, y) {
        const k = x.toFixed(4) + y.toFixed(4) + canvas.clientWidth;
        if (k === lastKey) return;
        lastKey = k;
        if (canvas.width !== Math.round(canvas.clientWidth * renderer.getPixelRatio())) size();
        pan.rotation.y = x * 0.62; // up to about 35 degrees left or right
        head.rotation.x = y * 0.34; // up to about 20 degrees up or down
        draw();
      }
    };
  };
  let head3d = null;
  try {
    head3d = buildHead3d();
  } catch (e) {
    console.error(e);
  }
  let camIdle = true,
    lastPointer = -1e9,
    camLast = 0,
    heroOnScreen = true;
  const talkState = {
    speaking: false,
    look: null
  };
  const v5Story = {
    on: false,
    anchor: null
  }; // Variation 5: the story drives the camera's speech while the film plays   // talking camera: set while it speaks, and where it is looking
  // Point the head at a spot on the screen.
  const aimAt = (cx, cy) => {
    const r = camEl.getBoundingClientRect();
    const hx = r.left + r.width * 0.4988,
      hy = r.top + r.height * 0.2857;
    aim.x = Math.max(-1, Math.min(1, (cx - hx) / (innerWidth * 0.42)));
    aim.y = Math.max(-1, Math.min(1, (cy - hy) / (innerHeight * 0.42)));
  };
  window.__alaroLook = (x, y) => {
    aim.x = x;
    aim.y = y;
    lastPointer = performance.now();
  };
  dom.on(window, 'pointermove', e => {
    if (e.pointerType === 'touch' || reduce.matches || window.__alaroWebcam) return;
    aimAt(e.clientX, e.clientY);
    lastPointer = performance.now();
  }, {
    passive: true
  });
  dom.on(document.documentElement, 'pointerleave', () => {
    lastPointer = -1e9;
  });
  new dom.IntersectionObserver(([e]) => {
    heroOnScreen = e.isIntersecting;
  }).observe(hero);
  (function camLoop(now) {
    dom.requestAnimationFrame(camLoop);
    const dt = camLast ? Math.min(64, now - camLast) / 1000 : 0;
    camLast = now;
    if (!heroOnScreen || reduce.matches) return;
    const hvL = window.__hvAim && window.__hvAim();
    if (hvL && now - lastPointer > 1200) {
      const c = toClient(hvL[0], hvL[1]);
      aimAt(c[0], c[1]); // the film: following Kabir, then Miso
    } else if (talkState.look && now - lastPointer > 1200) {
      aimAt(talkState.look[0], talkState.look[1]); // looking at something it is about to talk about
    } else if (now - lastPointer > 2600) {
      // Idle: a slow, wandering look around the room.
      const t = now / 1000;
      aim.x = camIdle ? Math.sin(t * 0.42) * 0.45 + Math.sin(t * 0.17 + 1.3) * 0.2 : 0;
      aim.y = camIdle ? Math.sin(t * 0.31 + 0.6) * 0.18 : 0;
    }
    const k = 1 - Math.exp(-dt * 4.2); // smooth, frame-rate independent easing
    look.x += (aim.x - look.x) * k;
    look.y += (aim.y - look.y) * k;
    if (head3d) head3d.set(look.x, look.y + (talkState.speaking ? Math.sin(now / 140) * 0.05 : 0)); // a small nod while it talks
    else {
      const w = camEl.offsetWidth || 50;
      camHead.style.transform = `perspective(${(w * 4).toFixed(1)}px) rotateY(${(look.x * 32).toFixed(2)}deg) rotateX(${(-look.y * 22).toFixed(2)}deg)`;
    }
  })(performance.now());

  /* ---------- Talking camera (Variation 1) ----------
     The camera notices what the cursor is near and says so now and then. With nobody around it looks at things
     by itself. To revert: delete this block, the .talk / .see-ring markup and CSS, and the three "talkState" hooks. */
  const talkEl = document.getElementById('talk'),
    talkText = document.getElementById('talk-text'),
    talkBubble = document.getElementById('talk-bubble');
  const talkMeasure = document.getElementById('talk-measure'),
    measText = document.getElementById('talk-measure-text');
  const talkSr = document.getElementById('talk-sr'),
    talkBtn = document.getElementById('talk-toggle');
  const seeRing = document.getElementById('see-ring');
  const html = document.documentElement;
  // Things in the room, in plate pixels (the photo is 2000 x 1125). `box` is where the cursor counts as "near" it; `ring` is what it outlines.
  const FAMILY_ZONES = [{
    id: 'camera',
    c: '--orange',
    head: [1016.5, 443.5, 150],
    lines: ["Hello there. I can see you right here.", "Oh, you found me. Hi!", "You're close. I like the company."],
    idle: []
  }, {
    id: 'speaker',
    c: '--red',
    box: [1925, 290, 2000, 570],
    ring: [1900, 280, 2012, 580],
    lines: ["That speaker looks vintage. Does it still play?", "I think that speaker wants some music."],
    idle: ["I keep eyeing that old speaker. Music?", "That speaker has seen some good evenings."]
  }, {
    id: 'bowl',
    c: '--sun',
    box: [1330, 455, 1630, 570],
    ring: [1318, 446, 1642, 580],
    lines: ["That bowl hasn't moved in days. I'd notice.", "Is that bowl empty? Just noticing."],
    idle: ["The bowl is exactly where it was. Reassuring.", "I like that bowl. Very calm energy."]
  }, {
    id: 'painting',
    c: '--pink',
    box: [1460, 0, 2000, 85],
    ring: [1450, -30, 2012, 98],
    lines: ["I like that painting. Good taste.", "That painting has the best view in the room."],
    idle: ["I look at that painting a lot. So warm.", "That painting catches the light nicely."]
  }, {
    id: 'plant',
    c: '--mint',
    box: [0, 0, 510, 545],
    ring: [-60, -40, 520, 560],
    lines: ["I see you moving near the plant. It looks happy.", "That leaf is leaning towards the window again.", "Careful, that plant is a friend."],
    idle: ["That plant keeps leaning towards the window. Same.", "That plant has great posture."]
  }, {
    id: 'shadow',
    c: '--sky',
    box: [0, 545, 380, 1125],
    ring: [-60, 560, 392, 1160],
    lines: ["Those leaf shadows creep across the wall all day.", "You're by the shadows. They were longer earlier."],
    idle: ["The shadows are moving again. Slowly, as always.", "I could watch these shadows all afternoon."]
  }, {
    id: 'light',
    c: '--sun',
    box: [560, 90, 1330, 450],
    lines: ["The sunlight is lovely right now.", "I see you in the sunbeams. Good spot."],
    idle: ["The sunbeams creep across this wall all day.", "Good light today."]
  }, {
    id: 'doors',
    c: '--orange',
    box: [381, 545, 2000, 1125],
    lines: ["I can't see in the cabinet. Your secrets are safe.", "Those cabinet doors haven't opened all day."],
    idle: []
  }];
  const FAMILY_GENERIC = {
    fast: ["Whoa, that was quick. I'm keeping up!", "Careful, you'll make me dizzy."],
    still: ["You've gone still. Everything okay?", "Taking a moment? Me too."],
    idle: ["All calm here. Watching the little things.", "Quiet moment. Those are my favourite."],
    nudge: ["Psst. Move your cursor around. I'll follow.", "Don't be shy. Move around, I'll say what I see."],
    nudgeTouch: ["Psst. Tap around the room. I'll look.", "Don't be shy. Tap anywhere, I'll say what I see."]
  };
  const FAMILY_WELCOME = {
    hover: "Hi, I'm alaro. Move around, I'll say what I see.",
    touch: "Hi, I'm alaro. Tap around, I'll say what I see."
  };
  // When someone comes back up to the top after reading further down, by how far they went.
  const FAMILY_RETURNS = [["Welcome back. Still here, still watching."], ["Welcome back. Find a use that fits you?", "Back already? The family tab is my favourite."], ["Welcome back. Like the camera up close?", "Oh, hello again. I kept the room warm."], ["All the way down and back. Impressed. Pre-order?", "Ready to bring me home? Pre-order anytime."]];

  const ZONES = FAMILY_ZONES,
    GENERIC = FAMILY_GENERIC,
    WELCOME = FAMILY_WELCOME,
    RETURNS = FAMILY_RETURNS;
  // Each topic's colours: a lead colour with two companions from the palette's gradient trios.
  const TRIOS = {
    '--orange': ['--orange', '--mint', '--pink'],
    '--red': ['--red', '--orange', '--pink'],
    '--sun': ['--sun', '--orange', '--pink'],
    '--pink': ['--pink', '--orange', '--sun'],
    '--mint': ['--mint', '--sun', '--sky'],
    '--sky': ['--sky', '--pink', '--sun']
  };
  const GENERIC_COLOURS = ['--orange', '--pink', '--sky', '--mint'];
  const turn = {};
  const pickLine = (src, key, id) => {
    const list = src[key];
    const k = id + key;
    turn[k] = ((turn[k] ?? -1) + 1) % list.length;
    return list[turn[k]];
  };
  const toPlate = (cx, cy) => {
    const r = world.getBoundingClientRect();
    return [(cx - r.left) / r.width * 2000, (cy - r.top) / r.height * 1125];
  };
  const toClient = (px, py) => {
    const r = world.getBoundingClientRect();
    return [r.left + px / 2000 * r.width, r.top + py / 1125 * r.height];
  };
  const inBox = (x, y, b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
  const zoneAt = (x, y) => ZONES.find(z => z.head ? Math.hypot(x - z.head[0], y - z.head[1]) < z.head[2] : inBox(x, y, z.box)) || null;
  const centre = z => z.head ? [z.head[0], z.head[1]] : [(z.box[0] + z.box[2]) / 2, (z.box[1] + z.box[3]) / 2];
  let talkOn = true,
    talkTimers = [],
    nextAllowed = performance.now() + 600,
    lastActive = performance.now(),
    speakScroll = 0;
  let welcomed = false,
    everMoved = false,
    maxDepth = 0,
    away = false,
    awaySince = 0,
    returnPending = false,
    lastScrollAt = 0;
  const returnIdx = [0, 0, 0, 0],
    touchy = matchMedia('(hover: none)').matches;
  try {
    talkOn = localStorage.getItem('alaro-talk') !== 'off';
  } catch (e) {}
  talkBtn.setAttribute('aria-pressed', String(talkOn));
  const later2 = (ms, fn) => {
    const id = dom.setTimeout(fn, ms);
    talkTimers.push(id);
    return id;
  };

  // Always below the camera. The bubble's left edge is fixed for the whole message, so it grows rightwards and
  // downwards as it types and nothing slides around.
  function placeTalk(w) {
    if (w) talkEl._w = w;else w = talkEl._w || talkBubble.offsetWidth; /* remember the width it was placed for, so scrolling keeps it centred */
    const hr = hero.getBoundingClientRect();
    if (v5Story.on && v5Story.anchor) {
      // the camera in the film: speak from just under it
      const a = v5Story.anchor;
      talkEl.style.left = Math.min(hr.width - w - 14, Math.max(14, a.x - hr.left - w / 2)) + 'px';
      talkEl.style.top = (a.below ? a.y - hr.top + 12 : Math.max(86, Math.min(hr.height - 96, a.y - hr.top + 12))) + 'px';
      return;
    }
    const cr = camEl.getBoundingClientRect();
    const cx = cr.left + cr.width * 0.4988 - hr.left;
    talkEl.style.left = Math.min(hr.width - w - 14, Math.max(14, cx - w / 2)) + 'px';
    talkEl.style.top = Math.max(86, Math.min(hr.height - 96, cr.bottom - hr.top + 14)) + 'px';
  }
  // Lines are decided up front, about six words to a line, so words never jump from one line to the next while typing.
  function splitLines(text) {
    const w = text.split(' '),
      n = w.length;
    if (n <= 6) return [text];
    let k = 6;
    if (n - k < 3) k = n - 3; // never leave one or two words alone on the second line
    if (n > 12) k = Math.ceil(n / 2);
    return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
  }
  const lnA = talkText.children[0],
    lnB = talkText.children[1],
    mA = measText.children[0],
    mB = measText.children[1];
  function stopTalk(keepGap) {
    talkTimers.forEach(dom.clearTimeout);
    talkTimers = [];
    talkEl.classList.remove('on', 'thinking', 'done');
    seeRing.classList.remove('on');
    talkState.speaking = false;
    talkState.look = null;
    if (keepGap) nextAllowed = performance.now() + 1500 + Math.random() * 1000;
  }
  let genericColour = 0;
  function say(text, zone, opts = {}) {
    stopTalk();
    talkState.speaking = true;
    speakScroll = scrollY;
    talkSr.textContent = text;
    const trio = TRIOS[zone && zone.c ? zone.c : GENERIC_COLOURS[genericColour++ % GENERIC_COLOURS.length]] || TRIOS['--orange'];
    trio.forEach((tok, k) => talkEl.style.setProperty('--c' + (k + 1), `var(${tok})`));
    const lines = splitLines(text),
      l1 = lines[0].length;
    // the size of the finished bubble, so its left edge can stay put while it types
    mA.textContent = lines[0];
    mB.textContent = lines[1] || '';
    const fw = Math.ceil(talkMeasure.getBoundingClientRect().width) + 1;
    // 1. a small pill with dots while it thinks (the gradient is on)
    talkBubble.style.transition = 'none';
    talkBubble.style.width = '';
    talkBubble.style.height = '';
    lnA.textContent = '';
    lnB.textContent = '';
    talkEl.classList.add('thinking');
    const w0 = talkBubble.offsetWidth,
      h0 = talkBubble.offsetHeight;
    talkBubble.style.width = w0 + 'px';
    talkBubble.style.height = h0 + 'px';
    talkEl.style.transition = 'none';
    placeTalk(w0);
    void talkEl.offsetWidth;
    talkEl.style.transition = '';
    void talkBubble.offsetWidth;
    talkBubble.style.transition = '';
    if (zone && zone.ring) {
      const r = zone.ring;
      Object.assign(seeRing.style, {
        left: r[0] / 20 + '%',
        top: r[1] / 11.25 + '%',
        width: (r[2] - r[0]) / 20 + '%',
        height: (r[3] - r[1]) / 11.25 + '%'
      });
      seeRing.classList.add('on');
    }
    if (opts.look && zone) {
      const c = centre(zone);
      talkState.look = toClient(c[0], c[1]);
    }
    talkEl.classList.add('on');
    // 2. it types into the two fixed lines, and the bubble grows to fit what has been typed (the hidden twin measures it).
    //    The gradient stays on while it writes and fades once the message is complete.
    later2(750, () => {
      talkEl.classList.remove('thinking');
      placeTalk(fw); // slide to the final position once, as it starts to write
      let i = 0;
      const typeNext = () => {
        i++;
        const a = text.slice(0, Math.min(i, l1)),
          b = i > l1 ? text.slice(l1 + 1, i) : '';
        lnA.textContent = a;
        lnB.textContent = b;
        mA.textContent = a;
        mB.textContent = b;
        const r = talkMeasure.getBoundingClientRect();
        talkBubble.style.width = Math.ceil(r.width) + 1 + 'px';
        talkBubble.style.height = Math.ceil(r.height) + 'px';
        if (i < text.length) {
          later2(38 + Math.random() * 16, typeNext);
          return;
        }
        later2(350, () => talkEl.classList.add('done'));
        later2(opts.hold || Math.max(2600, text.length * 52), () => stopTalk(true));
      };
      typeNext();
    });
  }

  // Pointer, in screen pixels, with a smoothed speed.
  const tp = {
    x: 0,
    y: 0,
    t: 0,
    inHero: false,
    speed: 0,
    lastMove: 0
  };
  dom.on(window, 'pointermove', e => {
    if (e.pointerType === 'touch') return;
    const now = performance.now(),
      hr = hero.getBoundingClientRect();
    if (tp.t) tp.speed = tp.speed * 0.75 + Math.hypot(e.clientX - tp.x, e.clientY - tp.y) / Math.max(8, now - tp.t) * 1000 * 0.25;
    tp.x = e.clientX;
    tp.y = e.clientY;
    tp.t = now;
    tp.inHero = e.clientX >= hr.left && e.clientX <= hr.right && e.clientY >= hr.top && e.clientY <= hr.bottom;
    if (tp.inHero) {
      tp.lastMove = now;
      everMoved = true;
    }
  }, {
    passive: true
  });
  dom.on(hero, 'pointerleave', () => {
    tp.inHero = false;
  });
  // Touch: tap somewhere and the camera looks there and says what it sees.
  dom.on(hero, 'pointerdown', e => {
    if (e.pointerType !== 'touch' || !talkOn || reduce.matches) return;
    const now = performance.now();
    aimAt(e.clientX, e.clientY);
    lastPointer = now;
    everMoved = true;
    if (talkState.speaking || now < nextAllowed - 1000 || e.target.closest('button')) return;
    const [px, py] = toPlate(e.clientX, e.clientY),
      z = zoneAt(px, py);
    if (z) say(pickLine(z, 'lines', z.id), z);
  });
  let curZone = null,
    zoneSince = 0,
    lastZoneId = '',
    fastAt = -1e9,
    stillAt = -1e9,
    idleN = 0;
  const spokeAt = {};
  let IDLE_ZONES = ZONES.filter(z => z.idle.length);
  function talkTick() {
    const now = performance.now();
    const off = !talkOn || reduce.matches || hero.classList.contains('paused') || !heroOnScreen || html.classList.contains('v3') || v5Story.on; /* Variation 2 now opens with this hero, so alaro talks there too */
    if (off) {
      if (talkState.speaking && !v5Story.on) stopTalk();
      return;
    }
    if (html.classList.contains('hv')) return; // the film drives what it says (below)
    if (talkState.speaking) return;
    // Someone has read further down and come back up to the top: a different message, by how far they went.
    if (returnPending && now - lastScrollAt > 700 && scrollY < hero.clientHeight * 0.35) {
      returnPending = false;
      const d = Math.min(maxDepth, 3),
        list = RETURNS[d];
      say(list[returnIdx[d]++ % list.length], null, {
        hold: 3400
      });
      return;
    }
    if (now < nextAllowed) return;
    if (scrollY > hero.clientHeight * 0.5) return;
    // The first thing on arriving: invite them to move around.
    if (!welcomed && now - lastScrollAt > 700) {
      welcomed = true;
      if (!(tp.inHero && now - tp.lastMove < 450)) {
        say(touchy ? WELCOME.touch : WELCOME.hover, null, {
          hold: 3800
        });
        return;
      }
    }
    const moving = tp.inHero && now - tp.lastMove < 450;
    if (moving) {
      lastActive = now;
      if (tp.speed > 2400 && now - fastAt > 10000) {
        fastAt = now;
        say(pickLine(GENERIC, 'fast', 'g'), null);
        return;
      }
      const [px, py] = toPlate(tp.x, tp.y),
        z = zoneAt(px, py);
      if (z !== curZone) {
        curZone = z;
        zoneSince = now;
      }
      if (z && now - zoneSince > 500 && z.id !== lastZoneId && now - (spokeAt[z.id] ?? -1e9) > 9000) {
        lastZoneId = z.id;
        spokeAt[z.id] = now;
        say(pickLine(z, 'lines', z.id), z);
      }
      return;
    }
    if (tp.inHero) {
      // the cursor is here but still
      lastActive = Math.max(lastActive, tp.lastMove);
      if (now - tp.lastMove > 2000 && now - stillAt > 12000) {
        stillAt = now;
        say(pickLine(GENERIC, 'still', 'g'), null);
      }
      return;
    }
    if (now - lastActive > 3500) {
      // nobody around: it looks at things and talks to itself
      lastActive = now;
      const n = idleN++;
      if (!everMoved) say(pickLine(GENERIC, touchy ? 'nudgeTouch' : 'nudge', 'g'), null); // they have not moved yet: a gentle nudge
      else if (n % 4 === 3) say(pickLine(GENERIC, 'idle', 'g'), null);else {
        const z = IDLE_ZONES[n % IDLE_ZONES.length];
        say(pickLine(z, 'idle', z.id), z, {
          look: true
        });
      }
    }
  }
  dom.setInterval(talkTick, 250);

  /* ---------- Variation 1 film: alaro notices Kabir running past with his plane, then Miso and the bowl ----------
     The video replaces the room photo. A canvas over the camera redraws the boy from the same video frame through a
     pre-computed matte (videos/hero-v1-matte.webp), so he passes in front of the camera and the words. */
  (() => {
    const vid = document.getElementById('hv-vid'),
      occ = document.getElementById('hv-occ');
    if (!vid || !occ) return;
    const FPS = 24,
      M0 = 3,
      M1 = 50,
      COLS = 8,
      MW = 480,
      MH = 270,
      RW = 1920,
      RH = 1080; // matte: one 480x270 cell per frame, whole picture
    const KID = [null, null, null, [44, 288], [54, 277], [60, 310], [79, 328], [112, 337], [149, 340], [191, 331], [245, 328], [299, 325], [312, 315], [270, 299], [252, 284], [251, 274], [261, 268], [298, 266], [339, 267], [374, 269], [420, 271], [477, 274], [510, 275], [541, 275], [621, 283], [678, 284], [738, 286], [804, 292], [881, 298], [970, 299], [1061, 301], [1153, 299], [1251, 296], [1347, 294], [1426, 292], [1508, 291], [1578, 290], [1609, 293], [1601, 302], [1578, 312], [1505, 333], [1331, 374], [1183, 416], [1229, 417], [1392, 427], [1535, 455], [1693, 467], [1717, 484], [1887, 480], [1971, 445], null, null, null, null, null, null, null, null]; // where the boy is, frame by frame (plate pixels)
    const CAT = [[4.9, 1760, 560], [5.4, 1440, 300], [6.15, 1410, 560], [6.5, 1430, 760], [6.9, 1310, 330], [7.6, 1250, 230], [8.3, 1200, 210], [10.1, 1200, 210]];
    const LINES = {
      kid: ["Kabir just zoomed past with his plane.", "Kabir's flying his plane again.", "There goes Kabir, cleared for take-off."],
      cat: ["Miso, not the bowl…", "Careful, Miso…", "Miso. Leave the bowl."],
      bowl: ["Too late. Bowl's down. Clip saved.", "And the bowl's down. Clip saved.", "There goes the bowl. Clip saved."]
    };
    const EVENTS = [[0.3, 'kid', 1500], [4.75, 'cat', 900], [6.8, 'bowl', 800]]; // video seconds: the line starts thinking here
    const octx = occ.getContext('2d');
    vid.muted = true;
    vid.defaultMuted = true;
    let playing = false,
      ready = false;
    // Download the whole film first and play it from memory, so it never stalls half way (the cat comes at 5s).
    (() => {
      const url = vid.canPlayType('video/webm; codecs="vp9"') ? "/videos/hero-v1.webm" : "/videos/hero-v1b.mp4";
      const fallback = () => {
        if (ready) return;
        ready = true;
        vid.preload = 'auto';
        vid.load();
      };
      fetch(url).then(r => r.ok ? r.blob() : Promise.reject(r.status)).then(b => {
        if (ready) return;
        vid.src = URL.createObjectURL(b);
        ready = true;
        vid.load();
      }).catch(fallback);
      dom.setTimeout(fallback, 20000); // very slow connection: stream it instead
    })();
    let maskCv = null,
      maskLoading = false,
      started = false,
      lastT = -1,
      loopN = 0,
      occOn = false;
    function loadMask() {
      // the boy's matte, frame by frame, as alpha (whole picture, so he is never cut at a box edge)
      if (maskLoading) return;
      maskLoading = true;
      const im = new Image();
      im.onload = () => {
        maskCv = im;
      };
      im.src = "/videos/hero-v1-matte.webp";
    }
    const lerpKeys = (keys, t) => {
      if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
      for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
        const a = keys[i - 1],
          b = keys[i],
          u = (t - a[0]) / (b[0] - a[0]),
          e = u * u * (3 - 2 * u);
        return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
      }
      const z = keys[keys.length - 1];
      return [z[1], z[2]];
    };
    window.__hvAim = () => {
      if (!html.classList.contains('hv') || vid.paused) return null;
      const t = vid.currentTime;
      if (t < 2.4) {
        let f = Math.min(KID.length - 1, Math.round(t * FPS)),
          c = null;
        while (f >= 0 && !(c = KID[f])) f--;
        return c || (t < 0.5 ? [60, 300] : [1971, 445]);
      }
      if (t >= 4.9) return lerpKeys(CAT, t);
      return null;
    };
    function draw(t) {
      const f = Math.floor(t * FPS + 0.02); // the frame on screen at time t
      if (!maskCv || f < M0 || f >= M1) {
        if (occOn) {
          occ.style.visibility = 'hidden';
          occOn = false;
          hero.classList.remove('hv-pass');
        }
        return;
      }
      const i = f - M0;
      octx.globalCompositeOperation = 'copy';
      octx.drawImage(vid, 0, 0, RW, RH);
      octx.globalCompositeOperation = 'destination-in';
      octx.drawImage(maskCv, i % COLS * MW, Math.floor(i / COLS) * MH, MW, MH, 0, 0, RW, RH);
      if (!occOn) {
        occ.style.visibility = 'visible';
        occOn = true;
        hero.classList.add('hv-pass');
      }
    }
    function events(t) {
      if (t < lastT - 0.5) {
        lastT = -1;
        loopN++;
      }
      for (const [et, k, hold] of EVENTS) {
        if (lastT < et && et <= t && talkOn && !reduce.matches && heroOnScreen && !hero.classList.contains('paused') && scrollY < hero.clientHeight * 0.6) {
          const list = LINES[k];
          say(list[loopN % list.length], null, {
            hold
          });
        }
      }
      lastT = t;
    }
    // The room and the boy are both painted here from one decoded frame, so they always show the same moment
    // (a <video> and a canvas update on different ticks, which showed the boy twice while he ran).
    const cv = document.getElementById('hv-cv'),
      cctx = cv.getContext('2d');
    let shownT = -1;
    function paint() {
      if (vid.readyState < 2 || !vid.videoWidth) return false;
      try {
        cctx.drawImage(vid, 0, 0, cv.width, cv.height);
      } catch (e) {
        return false;
      }
      if (!cv.classList.contains('on')) cv.classList.add('on');
      return true;
    }
    const onFrame = t => {
      if (paint()) draw(t);
      events(t);
    };
    const tick = () => {
      const t = vid.currentTime;
      if (t !== shownT) {
        shownT = t;
        onFrame(t);
      }
    };
    dom.on(vid, 'loadeddata', tick);
    dom.on(vid, 'seeked', () => {
      shownT = -1;
      tick();
    });
    if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      // exact: called once per new frame with that frame's own timestamp, so the matte always fits the picture
      const cb = (now, meta) => {
        shownT = vid.currentTime;
        onFrame(meta.mediaTime);
        vid.requestVideoFrameCallback(cb);
      };
      vid.requestVideoFrameCallback(cb);
      dom.setInterval(() => {
        if (html.classList.contains('hv') && vid.paused) tick();
      }, 300);
    } else {
      (function loop() {
        dom.requestAnimationFrame(loop);
        if (html.classList.contains('hv')) tick();
      })();
    }
    const active = () => !['v3', 'v4', 'v5', 'v6'].some(c => html.classList.contains(c));
    function sync() {
      const on = active();
      if (on !== html.classList.contains('hv')) {
        html.classList.toggle('hv', on);
        if (window.__layoutHero) window.__layoutHero();
        if (!on) {
          stopTalk();
          occ.style.visibility = 'hidden';
          occOn = false;
        }
      }
      if (on) loadMask();
      const play = on && started && ready && heroOnScreen && !hero.classList.contains('paused');
      if (play && vid.paused && !playing) {
        playing = true;
        vid.muted = true;
        const p = vid.play();
        if (p && p.then) p.then(() => {
          playing = false;
        }, e => {
          playing = false;
          window.__hvErr = e && e.name + ': ' + e.message || 'rejected';
        });else playing = false;
      } else if (!play && !vid.paused) {
        window.__hvWhy = 'sync on=' + on + ' started=' + started + ' ready=' + ready + ' onScreen=' + heroOnScreen + ' paused=' + hero.classList.contains('paused');
        vid.pause();
      }
    }
    sync();
    dom.setTimeout(() => {
      started = true;
      sync();
    }, 900); // let the room settle and the words rise first
    dom.setInterval(sync, 250);
    dom.on(window, 'alaro-variation', sync);
    ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(ev => dom.on(window, ev, sync, {
      passive: true
    })); // if autoplay was refused, the first touch starts it
    dom.on(vid, 'canplay', sync);
    let retried = false;
    dom.on(vid, 'error', () => {
      if (!retried) {
        retried = true;
        vid.load();
        sync();
      }
    }, true);
    dom.on(vid, 'stalled', () => {
      playing = false;
      sync();
    });
  })();
  dom.on(window, 'scroll', () => {
    const now = performance.now();
    lastScrollAt = now;
    if (talkState.speaking && !v5Story.on && Math.abs(scrollY - speakScroll) > 40) stopTalk(true);
    // remember how far down they have read, and notice when they come back up
    // (how far down they have read comes from the 'alaro:reached' event below)
    if (scrollY + innerHeight > document.documentElement.scrollHeight - 80) maxDepth = 3; // reached the bottom of the page
    const h = hero.clientHeight;
    if (scrollY > h * 0.9) {
      if (!away) {
        away = true;
        awaySince = now;
      }
    } else if (scrollY < h * 0.35 && away) {
      away = false;
      if (now - awaySince > 2500 && maxDepth > 0) returnPending = true;
    }
  }, {
    passive: true
  });
  dom.on(window, 'resize', () => {
    if (talkState.speaking) placeTalk();
  });
  dom.on(talkBtn, 'click', () => {
    talkOn = !talkOn;
    talkBtn.setAttribute('aria-pressed', String(talkOn));
    try {
      localStorage.setItem('alaro-talk', talkOn ? 'on' : 'off');
    } catch (e) {}
    if (!talkOn) stopTalk();else nextAllowed = performance.now() + 1200;
  });
  const heroPause = document.getElementById('hero-pause');
  dom.on(heroPause, 'click', () => {
    const paused = hero.classList.toggle('paused');
    glowOn = !paused;
    camIdle = !paused;
    heroPause.setAttribute('aria-pressed', String(paused));
    heroPause.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    heroPause.innerHTML = paused ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  });
  /* ---------- "meet alaro": the letters ride a soft wave under the cursor ---------- */
  (() => {
    if (reduce.matches) return;
    const heads = [document.getElementById('title')].filter(Boolean).map(el => {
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
  /* how far down they have read: the Pick and Features sections announce when they reach the middle of the screen */
  dom.on(window, 'alaro:reached', e => {
    const k = {
      pick: 1,
      features: 2
    }[e.detail];
    if (k) maxDepth = Math.max(maxDepth, k);
  });
  dom.onDispose(() => {
    html.classList.remove('hv');
  });
}
