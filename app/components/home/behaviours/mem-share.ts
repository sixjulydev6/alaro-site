// @ts-nocheck
/* Alaro Memories (ported from the reference site's vanilla JS, Nov 25 v4): three cards always in view. A cursor shares the first
   memory to an Instagram Story, then the second to WhatsApp; each time the chosen card grows a little and shows the journey inside
   itself, then settles back. Any click, tap or key hands control to the visitor; the demo picks up again after a quiet spell.
   A prototype only: nothing is sent or posted.
   Runs inside useDomBehaviour(): `document` is scoped to the section, and every listener, timer, frame and observer goes through
   `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initMemShare(dom: DomScope) {
  const {document, window} = dom;
  const sec = document.getElementById('mem-share'); if (!sec) return;
  const stage = sec.querySelector('#ms-stage'), cards = [...stage.querySelectorAll('.ms-card')], pop = sec.querySelector('#ms-pop');
  const cur = sec.querySelector('.ms-cur'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const home = cards.slice();   /* the resting order: family in front, the shop to the right, the pet to the left */
  let order = cards.slice(), popCard = null, lastBtn = null, token = 0, seen = false, manual = false, idleT = 0, step = 0, busy = 0;
  const place = () => order.forEach((c, i) => c.dataset.slot = String(i));
  const toFront = card => { if (order[0] === card) return; order = [card].concat(home.filter(c => c !== card)); place(); };
  const toHome = () => { order = home.slice(); place(); };
  const select = card => cards.forEach(c => c.classList.toggle('ms-sel', c === card));

  /* each card carries its own Story and WhatsApp layers and a confirmation */
  const OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4a8.6 8.6 0 0 0-7.4 13l-1.1 4.2 4.3-1.1A8.6 8.6 0 1 0 12 3.4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.1.1-.2.3-.1.5.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.3.2.3.4 0 .5-.2 1.2-.7 1.6-.5.4-1.4.7-2.6.3-1.6-.5-3.3-1.7-4.5-3.3-.9-1.2-1.3-2.4-1.3-3.3 0-.9.5-1.6.5-1.6z" fill="currentColor"/></svg>';
  cards.forEach(c => {
    const t = c.querySelector('figcaption b').textContent, lay = document.createElement('div'); lay.className = 'ms-lay'; lay.setAttribute('aria-hidden', 'true');
    lay.innerHTML = `<div class="ms-lig"><div class="bars"><i><b></b></i><i><b></b></i></div><div class="who"><i><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3.2c.5 4.3 3.9 7.7 8.2 8.2-4.3.5-7.7 3.9-8.2 8.2-.5-4.3-3.9-7.7-8.2-8.2 4.3-.5 7.7-3.9 8.2-8.2Z"/></svg></i>Your story <small>Now</small></div></div>`
      + `<div class="ms-lwa"><div class="hd"><i>${WA}</i><span><b>Family</b><small>Mom, Papa, Priya, You</small></span></div><p class="msg">${t}<small>Now <svg viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l3 3 6-7M6 8.5l.5.5 6-7"/></svg></small></p></div>`
      + `<p class="ms-done"><i>${OK}</i><span></span><em>Demo</em></p>`;
    c.appendChild(lay);
  });
  const status = Object.assign(document.createElement('p'), { className: 'sr-only' }); status.setAttribute('role', 'status'); status.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'; stage.appendChild(status);

  const expand = (card, on) => { card.classList.toggle('ms-x', on); stage.classList.toggle('ms-xing', on); };
  const reset = () => { dom.clearTimeout(busy); cards.forEach(c => { c.classList.remove('ms-x', 'ms-ok'); delete c.dataset.mode; }); stage.classList.remove('ms-xing'); waHide(); };

  /* WhatsApp keeps its earlier journey: a preview over the stack (compose, send, the sent message), then "Shared to WhatsApp" */
  const ov = sec.querySelector('#ms-ov'), toast = ov.querySelector('.ms-toast span');
  const fill = card => {
    const m = card.querySelector('img, video'), t = card.querySelector('figcaption b').textContent;
    ov.querySelectorAll('[data-t="title"]').forEach(e => e.textContent = t);
    ov.querySelectorAll('[data-media]').forEach(slot => {
      const n = m.tagName === 'VIDEO' ? Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, autoplay: true, src: m.currentSrc || m.src }) : Object.assign(document.createElement('img'), { src: m.currentSrc || m.src, alt: '' });
      n.setAttribute('aria-hidden', 'true'); if (n.tagName === 'VIDEO') { n.setAttribute('muted', ''); n.setAttribute('playsinline', ''); }
      slot.replaceWith(n); n.setAttribute('data-media', slot.dataset.media);
      if (n.tagName === 'VIDEO') n.play().catch(() => {});
    });
  };
  const view = v => { ov.dataset.v = v; ov.classList.remove('ms-ok'); };
  function waHide() { if (ov.classList.contains('on')) { view(''); ov.classList.remove('on'); } }
  const waOpen = card => {
    dom.clearTimeout(busy); closePop(); select(null); fill(card); ov.classList.add('on'); view(''); dom.requestAnimationFrame(() => dom.requestAnimationFrame(() => view('wa')));
    if (manual) dom.setTimeout(() => { const b = ov.querySelector('[data-post="wa"]'); if (b) b.focus({ preventScroll: true }); }, 350);
  };
  const waClose = () => {
    dom.clearTimeout(busy); view(''); dom.setTimeout(() => { if (!ov.dataset.v) ov.classList.remove('on'); }, 450);
    if (manual && lastBtn) lastBtn.focus({ preventScroll: true });
  };
  const waSend = () => {
    if (ov.dataset.v !== 'wa') return;
    view('wa-sent'); toast.textContent = 'Shared to WhatsApp';
    busy = dom.setTimeout(() => { ov.classList.add('ms-ok'); busy = dom.setTimeout(waClose, 1300); }, 650);
  };
  dom.on(ov, 'click', e => { if (e.target.closest('[data-close]')) { waClose(); return; } if (e.target.closest('[data-post="wa"]')) waSend(); });
  /* the share journey, inside the card: Story or chat, then the confirmation, then back to the three cards */
  const share = (card, app, done) => {
    dom.clearTimeout(busy); closePop(); select(null); expand(card, true); card.dataset.mode = app;
    const msg = app === 'ig' ? 'Shared to your story' : 'Shared via WhatsApp';
    busy = dom.setTimeout(() => {
      card.querySelector('.ms-done span').textContent = msg; card.classList.add('ms-ok'); status.textContent = msg + ' (demo)';
      busy = dom.setTimeout(() => { card.classList.remove('ms-ok'); delete card.dataset.mode; expand(card, false); if (done) done(); }, 1200);
    }, app === 'ig' ? 1500 : 1300);
  };

  /* the share panel sits just under the card's share button */
  const placePop = () => {
    if (!popCard) return;
    const s = stage.getBoundingClientRect(), r = popCard.querySelector('.ms-sh').getBoundingClientRect();
    pop.style.setProperty('--pr', Math.max(8, s.right - r.right) + 'px'); pop.style.setProperty('--pt', Math.round(r.bottom - s.top + 10) + 'px');
  };
  const openPop = card => { popCard = card; placePop(); pop.classList.add('on'); };
  const closePop = () => { pop.classList.remove('on'); };
  cards.forEach(c => dom.on(c, 'transitionend', e => { if (e.propertyName === 'transform' && c === popCard && pop.classList.contains('on')) placePop(); }));

  /* ---- the demo ---- */
  const wait = (ms, my) => new Promise((res, rej) => dom.setTimeout(() => (my === token ? res() : rej(0)), ms));
  const aim = (el, fx = .5, fy = .5) => {
    const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
    cur.style.setProperty('--cx', Math.round(r.left - s.left + r.width * fx) + 'px'); cur.style.setProperty('--cy', Math.round(r.top - s.top + r.height * fy) + 'px');
  };
  const park = () => { cur.style.transition = 'none'; aim(stage, .94, 1.04); void cur.offsetWidth; cur.style.transition = ''; };
  const tap = async my => { cur.classList.remove('down'); void cur.offsetWidth; cur.classList.add('down'); await wait(260, my); cur.classList.remove('down'); };
  const run = async (card, app, my) => {   /* cursor: share icon, then the app */
    const sh = card.querySelector('.ms-sh');
    cur.classList.add('on'); aim(sh); await wait(650, my);
    sh.classList.add('ms-hot'); await tap(my); sh.classList.remove('ms-hot'); openPop(card); await wait(700, my);
    const b = pop.querySelector('.ms-po.' + app); aim(b, .28, .5); await wait(550, my);
    b.classList.add('ms-hot'); await tap(my); b.classList.remove('ms-hot');
    if (app === 'wa') {   /* the earlier WhatsApp journey: preview, tap send, the sent message and the confirmation */
      waOpen(card); await wait(450, my); const pb = ov.querySelector('[data-post="wa"]'); aim(pb); await wait(600, my);
      await tap(my); waSend(); cur.classList.remove('on'); await wait(650 + 1300 + 450, my); return;
    }
    cur.classList.remove('on'); aim(stage, .94, 1.04);
    await new Promise((res, rej) => { share(card, app, () => (my === token ? res() : rej(0))); });
  };
  const loop = async my => {
    park(); await wait(400, my);
    for (;;) {
      if (step % 2 === 0) {   /* the first memory, shared to an Instagram Story */
        toHome(); const c = order[0]; select(c); await wait(250, my);
        await run(c, 'ig', my); select(null); await wait(800, my);
      } else {               /* the second memory comes forward, grows, and is shared on WhatsApp */
        const c = home[1]; toFront(c); await wait(800, my); select(c); await wait(250, my);
        await run(c, 'wa', my); select(null); toHome(); await wait(1000, my);
      }
      step++;
    }
  };
  const halt = () => { token++; cur.classList.remove('on', 'down'); };
  const start = () => {
    halt(); if (!seen || manual || reduce.matches) return;
    closePop(); select(null); reset(); toHome();
    loop(token).catch(() => {});
  };
  new dom.IntersectionObserver(es => es.forEach(e => {
    seen = e.isIntersecting;
    if (seen) start(); else { halt(); if (!manual) { closePop(); select(null); reset(); toHome(); } }
  }), { threshold: .35 }).observe(stage);

  /* ---- the visitor takes over ---- */
  const takeOver = () => { if (!manual) { manual = true; sec.classList.add('ms-man'); halt(); closePop(); reset(); } quiet(); };
  const quiet = () => {
    dom.clearTimeout(idleT);
    idleT = dom.setTimeout(() => {
      if (pop.classList.contains('on') || ov.classList.contains('on') || stage.querySelector('.ms-x') || stage.contains(window.document.activeElement)) { quiet(); return; }
      manual = false; sec.classList.remove('ms-man'); start();
    }, 8000);
  };
  dom.on(stage, 'pointerdown', e => { if (e.isTrusted) takeOver(); }, true);
  dom.on(stage, 'keydown', e => { if (e.isTrusted) takeOver(); }, true);
  cards.forEach(c => {
    dom.on(c, 'click', e => { if (e.target.closest('.ms-sh') || c.classList.contains('ms-x')) return; if (order[0] !== c) { closePop(); toFront(c); } select(c); });
    dom.on(c.querySelector('.ms-sh'), 'click', e => {
      e.stopPropagation(); if (order[0] !== c) return;
      lastBtn = e.currentTarget; select(c);
      if (pop.classList.contains('on') && popCard === c) closePop(); else openPop(c);
    });
  });
  dom.on(pop, 'click', e => { const b = e.target.closest('[data-go]'); if (!b || !popCard) return; if (b.dataset.go === 'wa') waOpen(popCard); else share(popCard, b.dataset.go, () => { if (lastBtn) lastBtn.focus({ preventScroll: true }); }); });
  dom.on(window.document, 'click', e => { if (manual && pop.classList.contains('on') && !pop.contains(e.target) && !e.target.closest('.ms-sh')) closePop(); });
  dom.on(window, 'keydown', e => { if (e.key !== 'Escape') return; if (ov.classList.contains('on')) waClose(); else if (pop.classList.contains('on')) { closePop(); if (lastBtn) lastBtn.focus({ preventScroll: true }); } });
  if (reduce.matches) sec.classList.add('ms-man');
  place();
}
