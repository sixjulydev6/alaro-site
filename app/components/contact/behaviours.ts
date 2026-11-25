// @ts-nocheck
/* The contact page scripts, from ../_original-static-site/contact.html (generated), each run through useDomBehaviour():
   `document` only sees the section's own markup, and every listener, timer, frame and observer is removed on unmount.
   Left out: the old nav, cart, sticky bar, pre-book sheet, colour picker and FAQ (the storefront has its own). */
import type {DomBehaviour} from '~/lib/useDomBehaviour';

export const CONTACT_A_BEHAVIOURS: DomBehaviour[] = [
  // script 2
  (dom) => {
    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;
    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);
    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);

(() => {
  /* contact form: the enquiry form from the Alaro Checkout design, in its own dialog */
  const CONTACT = { formEndpoint: null };   // URL that accepts a POST of the form as JSON. null = sending is not connected yet.
  const $ = (s, r = document) => r.querySelector(s);
  /* ---------- Form ---------- */
  const dlg = $('#ct-dialog'), form = $('#ct-form'), note = $('#ct-note');
  const open = () => { if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', ''); setTimeout(() => $('#ct-name').focus(), 60); };
  const close = () => { if (dlg.open) dlg.close(); $('#ct-open').focus(); };
  $('#ct-open').addEventListener('click', open);
  $('#ct-close').addEventListener('click', close);
  dlg.addEventListener('click', ev => { if (ev.target === dlg) close(); });
  if (location.hash === '#contact-form') setTimeout(open, 300);

  const rules = {
    'ct-name': v => v.trim().length < 2 ? 'Enter your full name.' : '',
    'ct-email': v => !v.trim() ? 'Enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Check the email address. It should look like name@example.com.' : '',
    'ct-phone': v => { const d = v.replace(/\D/g, ''); return d && !/^[6-9]\d{9}$/.test(d) ? 'Enter a 10-digit Indian mobile number, or leave this empty.' : ''; },
    'ct-type': v => !v ? 'Choose what your message is about.' : '',
    'ct-msg': v => v.trim().length < 10 ? 'Write a little more so we can help (at least 10 characters).' : '',
  };
  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v5M12 16h.01"/></svg>';
  const touched = new Set();
  const check = (id, show) => {
    const el = $('#' + id), f = el.closest('.f'), msg = rules[id](el.value);
    if (show) touched.add(id);
    const vis = touched.has(id) && !!msg;
    f.classList.toggle('bad', vis); el.setAttribute('aria-invalid', String(vis));
    if (vis) { el.setAttribute('aria-describedby', id + '-err'); $('#' + id + '-err').innerHTML = icon + msg; } else el.removeAttribute('aria-describedby');
    return !msg;
  };
  Object.keys(rules).forEach(id => {
    const el = $('#' + id);
    el.addEventListener('blur', () => { if (el.value || touched.has(id)) check(id, true); });
    el.addEventListener('input', () => { if (touched.has(id)) check(id, false); });
    el.addEventListener('change', () => check(id, true));
  });
  $('#ct-phone').addEventListener('input', ev => { const d = ev.target.value.replace(/\D/g, '').slice(0, 10); ev.target.value = d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d; });
  $('#ct-msg').addEventListener('input', ev => { $('#ct-count').textContent = ev.target.value.length; });
  const say = (kind, msg) => { note.className = 'ct-note on ' + kind; note.querySelector('span').textContent = msg; };

  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const bad = Object.keys(rules).filter(id => !check(id, true));
    if (bad.length) { say('bad', `Check ${bad.length === 1 ? 'the highlighted field' : `the ${bad.length} highlighted fields`}.`); $('#' + bad[0]).focus(); return; }
    if (!CONTACT.formEndpoint) { say('warn', 'Sending isn\'t connected yet, so this message was not sent. Your text is still here.'); return; }
    const btn = $('#ct-submit'); btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Sending…';
    try {
      const body = Object.fromEntries(new FormData(form));
      const res = await fetch(CONTACT.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); touched.clear(); $('#ct-count').textContent = '0';
      say('ok', 'Message sent. We\'ll reply by email.');
    } catch { say('bad', 'Your message couldn\'t be sent. Check your connection and try again.'); }
    finally { btn.removeAttribute('aria-busy'); btn.textContent = 'Send message'; }
  });
})();

  }
];

export const CONTACT_B_BEHAVIOURS: DomBehaviour[] = [

];
