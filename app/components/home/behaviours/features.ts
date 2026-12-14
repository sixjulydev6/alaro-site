// @ts-nocheck
/* Ported from the static site's vanilla JS (Features: the flying film, bento films and day/night cycle).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';
import {BIMG} from './assets';

export default function initFeatures(dom: DomScope) {
  const {document, window} = dom;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /* (the bento films that simply play while on screen are <AutoplayVideo> in Features.tsx) */
  {
    /* ---- from s12_L6816.js ---- */

    (() => {
      const track = document.getElementById('ft-fly');
      if (!track) return;
      const box = document.getElementById('ft-fly-box'),
        bentoEl = document.querySelector('.bento-h'),
        bento = bentoEl && bentoEl.getClientRects().length ? bentoEl : null,
        body = track.nextElementSibling;
      const html = document.documentElement,
        reduce = matchMedia('(prefers-reduced-motion: reduce)');
      const v1 = () => !['v3', 'v4', 'v5', 'v6'].some(c => html.classList.contains(c));
      const isV2 = () => !['v3', 'v4', 'v5', 'v6'].some(c => html.classList.contains(c)); /* Variation 1 now uses the Variation 2 section too */
      const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const lerp = (a, b, t) => a + (b - a) * t;
      let raf = 0,
        landed = false;
      function frame() {
        raf = 0;
        if (!v1() || reduce.matches) {
          bento && bento.classList.add('landed');
          return;
        }
        const W = document.documentElement.clientWidth,
          H = innerHeight,
          r = track.getBoundingClientRect();
        const run = Math.max(1, r.height - H),
          p = Math.min(1, Math.max(0, -r.top / run)),
          e = ease(Math.min(1, p / .82));
        /* where it lands: the bento's width, two rows tall, sitting on the grid below */
        const first = bento && bento.querySelector('.bt'),
          gap = bento ? parseFloat(getComputedStyle(bento).rowGap) || 8 : 8;
        const bw = bento ? bento.getBoundingClientRect().width : Math.min(980, W - 32),
          rowH = first ? first.getBoundingClientRect().height : bw * .31;
        /* Variation 2: the heading stays at the top of the screen, the photo settles right under it as a wide band,
           and the bento rises up beneath the photo instead of leaving the screen empty */
        const v2w = isV2(),
          eh = v2w ? ease(Math.min(1, p / .6)) : e;
        const M0 = 10,
          yTop = M0 + Math.min(150, Math.max(80, H * .13)),
          hh0 = (track.querySelector('.ft-fly-out h2') || {}).offsetHeight || 140;
        const y2 = Math.max(100, yTop * .8),
          ybox = y2 + hh0 * .78 + Math.max(24, H * .035);
        /* phones: a wide 16:9 band left half the pinned screen empty under it, so there the film lands as a taller 4:5 card */
        const narrow = W <= 760;
        const fh = v2w ? Math.max(220, html.classList.contains('v2') ? Math.min(bw * (narrow ? 5 / 4 : 9 / 16), H - ybox - 16) : Math.min(bw * .5, H - ybox - 90)) : Math.min(rowH * 2 + gap, H - 120),
          st = track.firstElementChild.getBoundingClientRect(),
          br = bento ? bento.getBoundingClientRect() : null;
        const sideL = br ? br.left - st.left : (st.width - bw) / 2,
          sideR = br ? st.right - br.right : (st.width - bw) / 2;
        const radEnd = first ? parseFloat(getComputedStyle(first).borderTopLeftRadius) || 22 : 22;
        /* it starts almost full screen, with the same 10px margin and rounded corners as the first two sections */
        const M = 10,
          rad0 = Math.min(34, Math.max(22, innerWidth * 0.022)); /* the Pick card's corner: clamp(22px, 2.2vw, 34px) */
        /* the page is capped at 1920px (layout-edges.css): start from that column's edges, not the screen's */
        const colL = Math.max(0, (W - 1920) / 2),
          l0 = colL + M - st.left,
          r0 = M - (W - colL - st.right);
        box.style.setProperty('--l', lerp(l0, sideL, e) + 'px');
        box.style.setProperty('--r', lerp(r0, sideR, e) + 'px');
        /* phones: whatever room is left is shared above and below the heading and film, not all left under them */
        const dy = v2w && narrow ? Math.max(0, (H - ybox - fh - 16) / 2) : 0;
        const tEnd = v2w ? ybox + dy : H - fh,
          bEnd = v2w ? H - ybox - dy - fh : 0;
        box.style.setProperty('--t', lerp(0, tEnd, eh) + 'px');
        box.style.setProperty('--b', lerp(M, bEnd, eh) + 'px');
        if (body) body.style.setProperty('--fly-pull', (v2w ? bEnd : 0) + 'px');
        box.style.setProperty('--rad', lerp(rad0, radEnd, e) + 'px');
        box.style.setProperty('--cap', Math.max(0, (p - .8) / .2).toFixed(3));
        /* the heading's line: from the top of the full film to just above where the film lands, easing a little smaller */
        const stage = track.firstElementChild,
          oh = stage.querySelector('.ft-fly-out h2'),
          hh = oh ? oh.offsetHeight : 140,
          hs = lerp(1, .78, e);
        const y0 = M + Math.min(150, Math.max(80, H * .13)),
          y1 = v2w ? y2 + dy : Math.max(24, H - fh - 40 - hh * .78);
        stage.style.setProperty('--hy', lerp(y0, y1, e).toFixed(1) + 'px');
        stage.style.setProperty('--hs', hs.toFixed(4));
        stage.style.setProperty('--sw', st.width + 'px');
        box.style.setProperty('--ttl', (1 - e).toFixed(3));
        if (body) body.style.setProperty('--fly-gap', gap + 'px');
        const bt = bento ? bento.getBoundingClientRect().top : 0,
          now = p > .97 && bt < H - 40 ? true : p < .85 ? false : landed;
        if (now !== landed) {
          landed = now;
          bento && bento.classList.toggle('landed', now);
        }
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
      /* play the film only while it is on screen */
      const wimg = document.querySelector('#bento-h [data-wifi-img]');
      if (wimg) wimg.src = BIMG.BCAM1;
      const vid = box.querySelector('video');
      /* Heading behind the camera: each frame, draw the film (cropped like object-fit: cover) and clear the warm orange backdrop,
         leaving only the camera, which then sits over the heading. Runs only while the heading is showing. */
      const cut = box.querySelector('.ft-fly-cut'),
        cctx = cut && cut.getContext('2d', {
          willReadFrequently: true
        });
      let cutRaf = 0;
      /* Variation 2: the still image. Its camera is keyed once (orange cleared, only inside the camera's own box, so the light beam
         on the left stays behind the words), then redrawn at the box's current crop whenever the page scrolls. */
      const fimg = box.querySelector('.ft-fly-img');
      let keyed = null;
      function buildKey() {
        if (!fimg || !fimg.complete || !fimg.naturalWidth) return null;
        const W = fimg.naturalWidth,
          H = fimg.naturalHeight,
          c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        const x = c.getContext('2d', {
          willReadFrequently: true
        });
        x.drawImage(fimg, 0, 0);
        const x0 = Math.round(W * .463),
          x1 = Math.round(W * .705),
          y0 = Math.round(H * .27),
          y1 = Math.round(H * .66);
        let im;
        try {
          im = x.getImageData(x0, y0, x1 - x0, y1 - y0);
        } catch (e) {
          return null;
        }
        const d = im.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i],
            g = d[i + 1],
            b = d[i + 2],
            mx = Math.max(r, g, b),
            mn = Math.min(r, g, b),
            sat = mx ? (mx - mn) / mx : 0;
          if (r > 60 && r >= g && g >= b * 0.85) {
            const a = Math.min(1, Math.max(0, (0.4 - sat) / 0.14));
            d[i + 3] = Math.round(255 * a);
          }
        }
        x.clearRect(0, 0, W, H);
        x.putImageData(im, x0, y0);
        return c;
      }
      function drawStill() {
        if (!keyed) keyed = buildKey();
        if (!keyed) {
          if (fimg && !fimg.complete) dom.on(fimg, 'load', () => drawCut(), {
            once: true
          });
          return;
        }
        const ttl = parseFloat(box.style.getPropertyValue('--ttl') || '1');
        const bw2 = box.clientWidth,
          bh2 = box.clientHeight,
          k = Math.min(1, 1400 / bw2),
          cw = Math.max(2, Math.round(bw2 * k)),
          ch = Math.max(2, Math.round(bh2 * k));
        if (cut.width !== cw || cut.height !== ch) {
          cut.width = cw;
          cut.height = ch;
        }
        cctx.clearRect(0, 0, cw, ch);
        if (ttl <= 0.01) return;
        const s = Math.max(cw / keyed.width, ch / keyed.height),
          dw = keyed.width * s,
          dh = keyed.height * s;
        cctx.drawImage(keyed, (cw - dw) / 2, (ch - dh) * .32, dw, dh); /* same crop as the image's object-position: 50% 32% */
      }
      function drawCut() {
        cutRaf = 0;
        if (cctx && v1() && isV2()) {
          drawStill();
          return;
        }
        if (!cctx || vid.readyState < 2) {
          cutRaf = dom.requestAnimationFrame(drawCut);
          return;
        }
        const ttl = parseFloat(box.style.getPropertyValue('--ttl') || '1');
        if (ttl <= 0.01 || !v1()) {
          cctx.clearRect(0, 0, cut.width, cut.height);
          return;
        }
        const bw2 = box.clientWidth,
          bh2 = box.clientHeight,
          k = Math.min(1, 1400 / bw2),
          cw = Math.max(2, Math.round(bw2 * k)),
          ch = Math.max(2, Math.round(bh2 * k));
        if (cut.width !== cw || cut.height !== ch) {
          cut.width = cw;
          cut.height = ch;
        }
        const vw = vid.videoWidth,
          vh = vid.videoHeight,
          s = Math.max(cw / vw, ch / vh),
          dw = vw * s,
          dh = vh * s;
        cctx.drawImage(vid, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        /* only the band behind the heading needs the cut-out; below it the film itself shows the camera */
        const hb = box.querySelector('.ft-fly-title h2').getBoundingClientRect(),
          bx = box.getBoundingClientRect();
        const band = Math.max(1, Math.min(ch, Math.round((hb.bottom - bx.top + 24) * (ch / bh2))));
        cctx.clearRect(0, band, cw, ch - band);
        let img;
        try {
          img = cctx.getImageData(0, 0, cw, band);
        } catch (e) {
          cut.remove();
          return;
        } /* if the film can't be read, the heading simply stays in front */
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i],
            g = d[i + 1],
            b = d[i + 2],
            mx = Math.max(r, g, b),
            mn = Math.min(r, g, b),
            sat = mx ? (mx - mn) / mx : 0;
          /* the backdrop: bright, saturated, red > green > blue (orange). The black head, cream body and green lens stay. */
          if (r > 70 && r >= g && g >= b * 0.85) {
            const a = Math.min(1, Math.max(0, (0.42 - sat) / 0.14));
            d[i + 3] = Math.round(255 * a);
          }
        }
        cctx.putImageData(img, 0, 0);
        cutRaf = dom.requestAnimationFrame(drawCut);
      }
      dom.on(vid, 'play', () => {
        if (!cutRaf) cutRaf = dom.requestAnimationFrame(drawCut);
      });
      dom.on(window, 'scroll', () => {
        if (!cutRaf) cutRaf = dom.requestAnimationFrame(drawCut);
      }, {
        passive: true
      });
      new dom.IntersectionObserver(([en]) => {
        if (en.isIntersecting && !isV2()) vid.play().catch(() => {});else vid.pause();
      }).observe(track);
      new dom.MutationObserver(() => {
        if (isV2()) vid.pause();else if (track.getBoundingClientRect().bottom > 0 && track.getBoundingClientRect().top < innerHeight) vid.play().catch(() => {});
        cutRaf || (cutRaf = dom.requestAnimationFrame(drawCut));
      }).observe(html, {
        attributes: true,
        attributeFilter: ['class']
      });
      ask();
    })();
  }
  {
    /* ---- from s15_L7034.js ---- */

    /* Variation 2 bento: each film plays only while the pointer is over its card; on touch screens (no hover) they play while on screen */
    (() => {
      const vs = [...document.querySelectorAll('#bento-h video.vv2')];
      if (!vs.length) return;
      vs.forEach(v => {
        v.style.objectPosition = v.dataset.pos || '50% 50%';
      });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const hover = matchMedia('(hover: hover) and (pointer: fine)');
      const play = v => {
        v.preload = 'auto';
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      };
      vs.forEach(v => {
        const card = v.closest('.bt');
        dom.on(card, 'pointerenter', e => {
          if (e.pointerType === 'mouse') play(v);
        });
        dom.on(card, 'pointerleave', e => {
          if (e.pointerType === 'mouse') v.pause();
        });
      });
      if (!hover.matches) {
        const io = new dom.IntersectionObserver(es => es.forEach(e => {
          if (e.isIntersecting) play(e.target);else e.target.pause();
        }), {
          threshold: 0.5
        });
        vs.forEach(v => io.observe(v));
      }
    })();
  }
  {
    /* ---- from s30_L8823.js ---- */

    /* Variation 2 camera row: the room steps from morning to night, then back to morning, while it is on screen */
    (() => {
      const box = document.querySelector('#bento-h .f-fam .dn-cyc');
      if (!box) return;
      const imgs = [...box.querySelectorAll('img')],
        rm = matchMedia('(prefers-reduced-motion: reduce)');
      let k = 0,
        tm = 0;
      const step = () => {
        k = (k + 1) % imgs.length;
        imgs.forEach((im, j) => im.classList.toggle('on', j > 0 && j <= k));
        tm = dom.setTimeout(step, k === imgs.length - 1 ? 2550 : 1950);
      };
      new dom.IntersectionObserver(es => es.forEach(e => {
        dom.clearTimeout(tm);
        if (e.isIntersecting && !rm.matches && document.documentElement.classList.contains('v2')) tm = dom.setTimeout(step, 1650);
      }), {
        threshold: 0.3
      }).observe(box);
    })();
  }
  {
    /* ---- from s34_L9206.js ---- */

    (() => {
      const v = document.querySelector('.ft-fly-box video.ft-dnv');
      if (!v) return;
      new dom.IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting && document.documentElement.classList.contains('v2')) {
          v.preload = 'auto';
          const p = v.play();
          if (p) p.catch(() => {});
        } else v.pause();
      }), {
        threshold: 0.05
      }).observe(v.closest('.ft-fly-box'));
    })();
  }
  /* tell the hero's talking camera when the reader has reached this section */
  new dom.IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) dispatchEvent(new CustomEvent('alaro:reached', {
      detail: 'features'
    }));
  }), {
    rootMargin: '0px 0px -50% 0px'
  }).observe(document.getElementById('features'));
}
