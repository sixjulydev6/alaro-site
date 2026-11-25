import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode} from 'react';

/**
 * "Notify me" for a sold-out colour (ported from the static site's site-chrome.js): a small pop-up that takes a mobile
 * number. Interest is kept in this browser (localStorage "alaro-colour-interest"), as on the static site.
 * TODO(real store): send it somewhere useful, e.g. a Shopify back-in-stock app or a Klaviyo list.
 */
type Target = {key: string; name: string; swatch?: string};
const Ctx = createContext<{open(t: Target): void}>({open() {}});
export const useNotify = () => useContext(Ctx);

const LS = 'alaro-colour-interest';
const mine = (): Record<string, {cc: string; mobile: string; at: string}> => {
  try {
    return (JSON.parse(localStorage.getItem(LS) || '{}') as ReturnType<typeof mine> | null) || {};
  } catch {
    return {};
  }
};

export function NotifyProvider({children}: {children: ReactNode}) {
  const [target, setTarget] = useState<Target | null>(null);
  const [done, setDone] = useState(false);
  const [cc, setCc] = useState('+91');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLElement | null>(null);

  const open = useCallback((t: Target) => {
    last.current = document.activeElement as HTMLElement;
    const had = mine()[t.key];
    setCc(had?.cc || '+91');
    setMobile(had?.mobile || '');
    setError('');
    setDone(false);
    setTarget(t);
  }, []);
  const close = useCallback(() => {
    setTarget(null);
    last.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!target) return;
    document.documentElement.style.overflow = 'hidden';
    const t = window.setTimeout(() => input.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && pop.current) {
        const f = [...pop.current.querySelectorAll<HTMLElement>('button, input, select')].filter((x) => x.offsetParent);
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [target, close]);

  const onInput = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 12);
    setMobile(cc === '+91' && d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5, 10)}` : d);
    setError('');
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const d = mobile.replace(/\D/g, '');
    const ok = cc === '+91' ? /^[6-9]\d{9}$/.test(d) : /^\d{6,12}$/.test(d);
    if (!ok) {
      setError(cc === '+91' ? 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.' : 'Enter a valid mobile number.');
      input.current?.focus();
      return;
    }
    if (target) {
      const all = mine();
      all[target.key] = {at: new Date().toISOString(), cc, mobile: d};
      try {
        localStorage.setItem(LS, JSON.stringify(all));
      } catch {
        /* private mode: nothing to keep */
      }
    }
    setDone(true);
  };

  const value = useMemo(() => ({open}), [open]);
  const name = target?.name ?? '';
  return (
    <Ctx.Provider value={value}>
      {children}
      <div className={`so-veil${target ? ' on' : ''}`} aria-hidden={!target} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className={`so-pop${done ? ' so-done' : ''}`} role="dialog" aria-modal="true" aria-labelledby="so-h" ref={pop}>
          <button type="button" className="so-x" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <div className="so-head">
            <i className="so-sw" style={{background: target?.swatch || (target?.key === 'red' ? '#C8291F' : '#2B2B2E')}} />
            <h2 id="so-h">Get notified about {name}</h2>
            <p className="so-sub">{name} is sold out right now. Leave your mobile number and we’ll message you when it’s back in stock.</p>
          </div>
          <form noValidate onSubmit={submit}>
            <label className="so-lab" htmlFor="so-mob">
              Mobile number
            </label>
            <div className={`so-ph${error ? ' bad' : ''}`}>
              <select aria-label="Country code" value={cc} onChange={(e) => setCc(e.target.value)}>
                {['+91', '+1', '+44', '+61', '+65', '+971'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                id="so-mob"
                ref={input}
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                maxLength={14}
                value={mobile}
                onChange={(e) => onInput(e.target.value)}
              />
            </div>
            <p className="so-err" aria-live="polite">
              {error}
            </p>
            <button className="so-go" type="submit">
              Notify me
            </button>
            <p className="so-fine">We’ll only use this number to tell you about this colour.</p>
          </form>
          <div className="so-ok" aria-live="polite">
            <i>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </i>
            <h2>You’re on the list</h2>
            <p>We’ll notify you when this colour is back in stock.</p>
            <button type="button" className="so-go" onClick={close}>
              Done
            </button>
          </div>
        </div>
      </div>
    </Ctx.Provider>
  );
}

export const BELL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </svg>
);
