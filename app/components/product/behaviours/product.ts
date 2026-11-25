// @ts-nocheck
/* Ported from the static site's vanilla JS (product page: films per colour, hero canvas, gallery counter).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';
import {IMG, BIMG} from '~/components/home/behaviours/assets';

export default function initProduct(dom: DomScope) {
  const {document, window} = dom;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  (() => {
    const root = document.documentElement,
      pp = document.getElementById('product-page');
    const $ = (s, el = pp) => el.querySelector(s),
      $$ = (s, el = pp) => [...el.querySelectorAll(s)];
    const clamp01 = v => Math.min(1, Math.max(0, v));
    const can264 = !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"');
    const vidUrl = k => window.__VIDS && window.__VIDS[k] ? window.__VIDS[k]() : "/videos/" + k + (can264 ? '.mp4' : '.webm');
    const posterUrl = k => window.__POSTERS && window.__POSTERS[k] || "/videos/" + k + '.jpg';
    // films that exist in more than one camera colour (the rest fall back to white)
    const HAVE = new Set(['wp-white', 'wp-black', 'wp-red', 'wl-white', 'wl-black', 'wl-red', 'wo-white', 'wo-black', 'wo-red', 'bw-bracket-white', 'bw-bracket-black', 'bw-low-white', 'bw-low-black', 'bw-pillar-white', 'bw-pillar-black', 'bw-soffit-white', 'bw-soffit-black']);
    const NAME = {
      white: 'White',
      black: 'Black',
      red: 'Red'
    };
    const state = {
      colour: pp.dataset.colour || 'white'
    }; // set by the product page from the selected Shopify variant

    $$('[data-img]').forEach(i => {
      i.src = IMG[i.dataset.img];
    });
    // the camera renders are set up further down the page, so they are copied across the first time the page opens
    let bimgDone = false;
    const fillBimg = () => {
      if (bimgDone) return;
      bimgDone = true;
      $$('[data-bimg]').forEach(i => {
        if (BIMG[i.dataset.bimg]) i.src = BIMG[i.dataset.bimg];
      });
    };

    /* ----- which film for which element (colour-aware where a film exists in that colour) ----- */
    const keyOf = v => {
      if (v.dataset.pvc) {
        const k = v.dataset.pvc + '-' + state.colour;
        return HAVE.has(k) ? k : v.dataset.pvc + '-white';
      }
      if (v.dataset.pvb) {
        const k = 'bw-' + v.dataset.pvb + '-' + (state.colour === 'black' ? 'black' : 'white');
        return HAVE.has(k) ? k : 'bw-' + v.dataset.pvb + '-white';
      }
      return v.dataset.pv;
    };
    const filmKey = k => {
      if (/^bw-/.test(k) && state.colour === 'black') {
        const b = k.replace(/-(white|black)$/, '') + '-black';
        return HAVE.has(b) ? b : k;
      }
      return k;
    };
    const films = $$('video[data-pv], video[data-pvc], video[data-pvb]');
    films.forEach(v => {
      v.poster = posterUrl(keyOf(v));
      v.style.objectPosition = v.dataset.pos || '50% 50%';
    });
    const heroVid = $('#pp-hero-vid'),
      pauseBtn = $('#pp-hpause');
    let heroPaused = false,
      heroDone = false;
    const play = v => {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
    const ICON_REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/></svg>';
    const setBtn = mode => {
      // 'pause' while it plays, 'play' when paused, 'replay' once it has finished
      pauseBtn.setAttribute('aria-pressed', String(mode !== 'pause'));
      pauseBtn.setAttribute('aria-label', mode === 'pause' ? 'Pause the film' : mode === 'replay' ? 'Replay the film' : 'Play the film');
      pauseBtn.innerHTML = mode === 'pause' ? ICON_PAUSE : mode === 'replay' ? ICON_REPLAY : ICON_PLAY;
    };
    dom.on(heroVid, 'ended', () => {
      heroDone = true;
      heroDirty = true;
      setBtn('replay');
    });
    dom.on(pauseBtn, 'click', () => {
      if (heroDone) {
        heroDone = false;
        heroPaused = false;
        heroVid.currentTime = 0;
        play(heroVid);
        setBtn('pause');
        return;
      }
      heroPaused = !heroPaused;
      setBtn(heroPaused ? 'play' : 'pause');
      heroPaused ? heroVid.pause() : play(heroVid);
    });
    const io = new dom.IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (!root.classList.contains('on-product')) return;
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) v.src = vidUrl(keyOf(v));
        if (!(v === heroVid && (heroPaused || heroDone))) play(v);
      } else v.pause();
    }), {
      rootMargin: '240px 0px',
      threshold: 0.02
    });
    if (!reduce.matches) films.forEach(v => io.observe(v));

    /* ----- hero: the film and the heading are composed on a canvas, so the heading sits BEHIND the camera
       (each film carries a cut-out of the camera under the picture, which the shader uses to put the camera back in front) ----- */
    const HEAD = {
        one: ['See what matters.'],
        three: ['See what', 'matters.']
      },
      HEAD_Y = 0.40; // HEAD_Y: the heading's centre, as a share of the film's height
    const cv = $('#pp-hero-cv'),
      poster = $('#pp-hposter'),
      heroEl = $('#p-top');
    let heroDirty = true,
      heroOn = false,
      gl = null,
      prog = null,
      texV = null,
      texT = null,
      loc = {},
      ctx2 = null;
    const txtC = document.createElement('canvas');
    try {
      gl = cv.getContext('webgl', {
        alpha: false,
        antialias: false,
        premultipliedAlpha: false
      });
      if (gl) {
        const mk = (type, src) => {
          const s = gl.createShader(type);
          gl.shaderSource(s, src);
          gl.compileShader(s);
          return s;
        };
        prog = gl.createProgram();
        gl.attachShader(prog, mk(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 uv; void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }'));
        gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, 'precision mediump float; varying vec2 uv; uniform sampler2D vid, txt; uniform vec2 sc, off; uniform float oc;\n' + 'void main(){ vec2 v = clamp(uv*sc+off, 0., 1.); vec3 c = texture2D(vid, vec2(v.x, v.y*.497+.001)).rgb; float m = texture2D(vid, vec2(v.x, .5+v.y*.497+.001)).r; vec4 t = texture2D(txt, uv); float k = 1.-m*oc;\n' + 'gl_FragColor = vec4(c*(1.-t.a*k) + t.rgb*k, 1.); }'));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) gl = null;
      }
    } catch (e) {
      gl = null;
    }
    if (gl) {
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const ap = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(ap);
      gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
      const mkTex = u => {
        const x = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + u);
        gl.bindTexture(gl.TEXTURE_2D, x);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        return x;
      };
      texV = mkTex(0);
      texT = mkTex(1);
      gl.uniform1i(gl.getUniformLocation(prog, 'vid'), 0);
      gl.uniform1i(gl.getUniformLocation(prog, 'txt'), 1);
      loc.sc = gl.getUniformLocation(prog, 'sc');
      loc.off = gl.getUniformLocation(prog, 'off');
      loc.oc = gl.getUniformLocation(prog, 'oc');
    } else ctx2 = cv.getContext('2d');
    let cw = 0,
      ch = 0,
      narrow = false;
    function buildText() {
      const r = heroEl.getBoundingClientRect();
      if (!r.width) return false;
      const dpr = Math.min(2, devicePixelRatio || 1);
      cw = Math.round(r.width * dpr);
      ch = Math.round(r.height * dpr);
      if (cv.width !== cw || cv.height !== ch) {
        cv.width = cw;
        cv.height = ch;
      }
      txtC.width = cw;
      txtC.height = ch;
      const g = txtC.getContext('2d');
      g.clearRect(0, 0, cw, ch);
      narrow = r.width < 700;
      const lines = narrow ? HEAD.three : HEAD.one;
      const fs = (narrow ? Math.min(r.width * 0.15, 90) : Math.min(r.width * 0.085, 150)) * dpr;
      g.font = '500 ' + fs + 'px "Open Sauce Two", system-ui, sans-serif';
      g.fillStyle = '#fff4e6';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      if ('letterSpacing' in g) g.letterSpacing = -0.025 * fs + 'px';
      const VA = heroVid.videoWidth ? heroVid.videoWidth / (heroVid.videoHeight / 2) : 3840 / 2808,
        A = cw / ch,
        sy = A > VA ? VA / A : 1,
        oy = A > VA ? (1 - sy) * 0.55 : 0;
      const lh = fs * 1.02,
        cy = ch * Math.max(0.2, (HEAD_Y - (narrow ? 0.055 : 0) - oy) / sy) - (lines.length - 1) * lh / 2;
      lines.forEach((s, i) => g.fillText(s, cw / 2, cy + i * lh));
      if (gl) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texT);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, txtC);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      }
      heroDirty = true;
      return true;
    }
    function drawHero() {
      const vw = heroVid.videoWidth,
        vh = heroVid.videoHeight;
      if (!cw || !vw || heroVid.readyState < 2) return;
      const A = cw / ch,
        Va = vw / (vh / 2),
        py = 0.55;
      const sc = A > Va ? [1, Va / A] : [A / Va, 1],
        off = A > Va ? [0, (1 - Va / A) * py] : [(1 - A / Va) * 0.5, 0];
      if (gl) {
        gl.viewport(0, 0, cw, ch);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texV);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, heroVid);
        gl.uniform1f(loc.oc, 1);
        gl.uniform2f(loc.sc, sc[0], sc[1]);
        gl.uniform2f(loc.off, off[0], off[1]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        // no WebGL: the film and the heading, the heading in front
        const sw = vw * sc[0],
          sh = vh / 2 * sc[1];
        ctx2.drawImage(heroVid, vw * off[0], vh / 2 * off[1], sw, sh, 0, 0, cw, ch);
        ctx2.drawImage(txtC, 0, 0);
      }
      poster.style.display = 'none';
    }
    function heroTick() {
      if (!heroOn) return;
      if (!heroVid.paused || heroDirty) {
        drawHero();
        heroDirty = heroVid.readyState < 2;
      }
      dom.requestAnimationFrame(heroTick);
    }
    new dom.IntersectionObserver(es => {
      const was = heroOn;
      heroOn = es[0].isIntersecting && root.classList.contains('on-product');
      if (heroOn && !was) {
        if (!cw) buildText();
        heroDirty = true;
        dom.requestAnimationFrame(heroTick);
      }
    }, {
      threshold: 0
    }).observe(heroEl);
    ['loadeddata', 'seeked', 'playing'].forEach(ev => dom.on(heroVid, ev, () => {
      heroDirty = true;
    }));
    dom.on(heroVid, 'loadedmetadata', () => {
      buildText();
    });
    new dom.ResizeObserver(() => {
      if (buildText() && heroOn) drawHero();
    }).observe(heroEl);
    if (document.fonts && document.fonts.load) document.fonts.load('500 100px "Open Sauce Two"').then(() => {
      buildText();
    });

    /* ----- colour: swaps every film that exists in that camera colour ----- */
    function paintColour() {
      films.forEach(v => {
        const k = keyOf(v);
        v.poster = posterUrl(k);
        if (v === heroVid) poster.src = posterUrl(k);
        if (v.getAttribute('src')) {
          const was = !v.paused;
          v.src = vidUrl(k);
          if (v === heroVid) {
            heroDone = false;
            heroPaused = false;
            setBtn('pause');
            heroDirty = true;
          }
          if (was || v === heroVid) play(v);
        }
      });
      $$('img[data-poster]').forEach(i => {
        const k = i.dataset.poster + '-' + state.colour;
        i.src = posterUrl(HAVE.has(k) ? k : i.dataset.poster + '-white');
        i.style.objectPosition = i.dataset.pos || '50% 50%';
      });
      $$('img[data-bposter]').forEach(i => {
        i.src = posterUrl(filmKey(i.dataset.bposter));
      });
    }
    // the colour now comes from the selected Shopify variant: the page announces it (ProductPage.tsx)
    dom.on(window, 'alaro:colour', e => {
      if (e.detail && e.detail !== state.colour) {
        state.colour = e.detail;
        paintColour();
      }
    });

    /* ----- toast (adding to the cart itself is done by the Shopify cart: see ColourBuy.tsx) ----- */
    let toastT = 0;
    const toast = $('#pp-toast');
    const say2 = msg => {
      toast.textContent = msg;
      toast.hidden = false;
      toast.classList.remove('out');
      toast.style.animation = 'none';
      void toast.offsetWidth;
      toast.style.animation = '';
      dom.clearTimeout(toastT);
      toastT = dom.setTimeout(() => {
        // fade out, then take it out of the page
        toast.classList.add('out');
        toastT = dom.setTimeout(() => {
          toast.hidden = true;
          toast.classList.remove('out');
        }, 320);
      }, 3200);
    };
    window.__ppToast = say2;

    /* ----- gallery counter (on a phone it scrolls sideways) ----- */
    const gal = $('#pp-gal'),
      galN = $('#pp-gal-n');
    if (gal) dom.on(gal, 'scroll', () => {
      const c = gal.firstElementChild;
      const i = Math.round(gal.scrollLeft / (c.getBoundingClientRect().width + 12 || 1));
      galN.innerHTML = `<b>${String(Math.min(gal.children.length, i + 1)).padStart(2, '0')}</b> / ${String(gal.children.length).padStart(2, '0')}`;
    }, {
      passive: true
    });

    /* ----- opening the page (it used to open from #product over the homepage; it is its own route now) ----- */
    fillBimg();
    paintColour();
    if (!reduce.matches) {
      if (!heroVid.getAttribute('src')) heroVid.src = vidUrl(keyOf(heroVid));
      heroDone = false;
      heroPaused = false;
      setBtn('pause');
      heroDirty = true;
      play(heroVid);
    }
  })();
}
