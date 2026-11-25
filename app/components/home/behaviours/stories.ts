// @ts-nocheck
/* Ported from the static site's vanilla JS (Stories from real life: the opening cards).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initStories(dom: DomScope) {
  const {document, window} = dom;
  (() => {
    /* stories: one opens wide at a time; they take turns on their own, a hover or tap picks one, and the button pauses */
    const row = document.getElementById('v1s-row');
    if (!row) return;
    const cards = [...row.querySelectorAll('.st')],
      pp = row.querySelector('.v1s-pp'),
      reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let i = 0,
      playing = !reduce.matches,
      timer = 0,
      inView = false;
    const place = () => {
      const c = cards[i];
      pp.style.left = c.offsetLeft + c.offsetWidth - 56 + 'px';
      pp.style.top = c.offsetTop + c.offsetHeight - 56 + 'px';
    };
    const show = n => {
      i = n;
      cards.forEach((c, k) => c.classList.toggle('on', k === n));
      let t = 0;
      const f = () => {
        place();
        if ((t += 16) < 900) dom.requestAnimationFrame(f);
      };
      f();
    };
    const tick = () => {
      dom.clearTimeout(timer);
      if (playing && inView) timer = dom.setTimeout(() => {
        show((i + 1) % cards.length);
        tick();
      }, 5200);
    };
    const setBtn = () => {
      pp.classList.toggle('is-playing', playing);
      pp.setAttribute('aria-label', playing ? 'Pause stories' : 'Play stories');
    };
    cards.forEach((c, k) => {
      dom.on(c, 'mouseenter', () => {
        if (k !== i) {
          show(k);
          tick();
        }
      });
      dom.on(c, 'click', () => {
        show(k);
        tick();
      });
    });
    dom.on(pp, 'click', e => {
      e.stopPropagation();
      playing = !playing;
      setBtn();
      tick();
    });
    new dom.IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      tick();
    }, {
      threshold: .4
    }).observe(row);
    dom.on(window, 'resize', place);
    setBtn();
    show(0);
  })();
  (() => {
    /* "Never far from home" lives on the product page: it moves in when the product page shows, and back for the other homepage variations */
    const nf = document.getElementById('never-far');
    if (!nf) return;
    const home = {
      parent: nf.parentNode,
      next: nf.nextSibling
    };
    const html = document.documentElement;
    const sync = () => {
      if (nf.parentNode !== home.parent) home.parent.insertBefore(nf, home.next); /* no longer shown on the product page */
    };
    new dom.MutationObserver(sync).observe(html, {
      attributes: true,
      attributeFilter: ['class']
    });
    sync();
  })();
  {
    /* ---- from s37 ---- */

    (() => {
      const c = document.querySelector('#v1s-row .st-vid');
      if (!c) return;
      const v = c.querySelector('video'),
        b = c.querySelector('.st-snd');
      const play = () => {
        v.preload = 'auto';
        c.classList.add('is-play');
        const p = v.play();
        if (p) p.catch(() => {});
      };
      const stop = () => {
        v.pause();
        c.classList.remove('is-play');
      };
      dom.on(c, 'mouseenter', play);
      dom.on(c, 'mouseleave', stop);
      dom.on(c, 'click', e => {
        if (e.target.closest('.st-snd')) return;
        v.paused ? play() : stop();
      }); /* taps on touch screens */
      dom.on(b, 'click', e => {
        e.stopPropagation();
        v.muted = !v.muted;
        b.setAttribute('aria-pressed', String(!v.muted));
        b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
        if (v.paused) play();
      });
    })();
  }
}
