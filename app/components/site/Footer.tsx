import {useEffect, useRef} from 'react';
import {Link, useNavigate} from 'react-router';
import {FOOTER_COLUMNS, isOn} from '~/config/site';
import {bridge} from '~/lib/dom-scope';

/**
 * Footer (ported from index.html #foot, with the static site's site-chrome.js changes baked in:
 * logo mask, same columns everywhere, Warranty & Returns pop-up).
 */
export function Footer({onWarranty}: {onWarranty: () => void}) {
  const ref = useRef<HTMLElement>(null);
  const mark = useRef<HTMLParagraphElement>(null);
  const navigate = useNavigate();

  // the floating price pill steps aside over the footer: it asks where the footer is
  useEffect(() => {
    bridge.__footTop = () => ref.current?.getBoundingClientRect().top ?? 1e9;
    return () => {
      delete bridge.__footTop;
    };
  }, []);

  // the big wordmark: the letters stay (invisible) for spacing; the logo file is drawn over their ink box
  useEffect(() => {
    const el = mark.current;
    if (!el) return;
    const RATIO = 592 / 176;
    const fit = () => {
      const letters = [...el.querySelectorAll<HTMLSpanElement>(':scope > span')].filter((s) => !/dot/.test(s.className));
      const logo = el.querySelector<HTMLElement>(':scope > .ft-logo');
      if (!letters.length || !logo) return;
      const er = el.getBoundingClientRect();
      const a = letters[0].getBoundingClientRect();
      const z = letters[letters.length - 1].getBoundingClientRect();
      const probe = document.createElement('i');
      probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      letters[letters.length - 1].appendChild(probe);
      const base = probe.getBoundingClientRect().top;
      probe.remove();
      let x = a.left;
      let w = z.right - a.left;
      try {
        const cs = getComputedStyle(letters[0]);
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        if ('letterSpacing' in ctx) (ctx as unknown as {letterSpacing: string}).letterSpacing = getComputedStyle(el).letterSpacing;
        const m = ctx.measureText(letters.map((s) => s.textContent).join(''));
        if (m.actualBoundingBoxRight > 0) {
          x = a.left - m.actualBoundingBoxLeft;
          w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
        }
      } catch {
        /* keep the box measurement */
      }
      const h = w / RATIO;
      Object.assign(logo.style, {left: `${x - er.left}px`, top: `${base - er.top - h}px`, width: `${w}px`, height: `${h}px`});
    };
    document.fonts?.ready.then(fit, fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <footer className="fp-ft fp-scope" id="foot" aria-labelledby="fp-ft-title" ref={ref}>
      <div className="fp-ft-top">
        <div className="fp-ft-brand">
          <p className="fp-ft-word has-brand-logo" aria-label="alaro">
            <span className="brand-logo brand-mask brand-foot" aria-hidden="true" style={{width: '78px', height: '23.19px'}} />
          </p>
          <p id="fp-ft-title">Thoughtful intelligence for the moments that matter.</p>
        </div>
        <nav className="fp-ft-nav" aria-label="Footer">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links
                  .filter((l) => isOn(l.feature))
                  .map((l) => (
                    <li key={l.label}>
                      {l.action ? (
                        <a
                          href={l.to}
                          role="button"
                          onClick={(e) => {
                            e.preventDefault();
                            if (l.action === 'cart') navigate('/cart');
                            else onWarranty();
                          }}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          to={l.to}
                          onClick={(e) => {
                            if (l.to === '/policies/privacy-policy' || l.to === '/policies/terms-of-service') {
                              e.preventDefault();
                            }
                          }}
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="fp-ft-legal">
        <span>© {new Date().getFullYear()} Alaro. All rights reserved.</span>
      </div>
      <p className="fp-ft-mark" aria-hidden="true" ref={mark} style={{position: 'relative'}}>
        {['a', 'l', 'a', 'r', 'o'].map((c, i) => (
          <span key={i} style={{visibility: 'hidden'}}>
            {c}
          </span>
        ))}
        <span className="fp-dot">
          .
        </span>
        <i
          className="ft-logo"
          aria-hidden="true"
          style={{
            position: 'absolute',
            display: 'block',
            pointerEvents: 'none',
            background: 'currentColor',
            WebkitMask: 'url(/images/alaro-logo.svg) left bottom / 100% 100% no-repeat',
            mask: 'url(/images/alaro-logo.svg) left bottom / 100% 100% no-repeat',
          }}
        />
      </p>
    </footer>
  );
}
