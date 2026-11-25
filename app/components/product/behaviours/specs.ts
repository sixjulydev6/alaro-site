// @ts-nocheck
/* Ported from the static site's vanilla JS (product details tabs).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';

export default function initSpecs(dom: DomScope) {
  const {document, window} = dom;
  {
    /* ---- shared/product-details.js ---- */
    /* Product details tabs: click or arrow keys switch panels; links to #p-specs (the feature cards' "See the full specs") open Specs */
    (() => {
      const sec = document.getElementById('p-specs');
      if (!sec || !sec.classList.contains('pp-pd')) return;
      const tabs = [...sec.querySelectorAll('[role="tab"]')];
      const show = (t, focus) => {
        tabs.forEach(x => {
          const on = x === t;
          x.setAttribute('aria-selected', String(on));
          x.tabIndex = on ? 0 : -1;
          document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) t.focus();
      };
      tabs.forEach((t, i) => {
        dom.on(t, 'click', () => show(t));
        dom.on(t, 'keydown', e => {
          const to = {
            ArrowRight: i + 1,
            ArrowLeft: i - 1,
            Home: 0,
            End: tabs.length - 1
          }[e.key];
          if (to == null) return;
          e.preventDefault();
          show(tabs[(to + tabs.length) % tabs.length], true);
        });
      });
      dom.on(document, 'click', e => {
        const a = e.target.closest && e.target.closest('a[href="#p-specs"]');
        if (a) show(tabs[1]);
      }, true);
    })();
  }
}
