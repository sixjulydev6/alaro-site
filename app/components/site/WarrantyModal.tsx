import {useEffect, useRef} from 'react';

/* Ported from shared/warranty-modal.js. Confirmed by the client: 1-year product warranty, 7-day replacement.
   Everything else is SAMPLE text for review (marked in the pop-up as not final). */
const WR = {
  warranty: {
    title: 'Warranty coverage',
    lead: '1-year product warranty on your Alaro Indoor Cam, from the date of delivery.',
    items: [
      'Covered: manufacturing defects in the camera, power adapter and mount, including faults with the lens, motor, microphone, speaker and Wi-Fi.',
      'Not covered: physical or water damage, misuse, unauthorised repairs or modifications, and normal wear such as scratches.',
      'To raise a claim, contact support with your order number and a short video or photo of the issue. We aim to respond within 2 business days.',
    ],
    icon: (
      <>
        <path d="M12 3 5 5.5v5.8c0 4.3 2.9 7.6 7 9.2 4.1-1.6 7-4.9 7-9.2V5.5z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  replace: {
    title: 'Replacement policy',
    lead: '7-day replacement from the date of delivery.',
    items: [
      'If your camera arrives damaged, has a fault or is missing a part, we’ll send a replacement unit at no extra cost.',
      'The camera should be in its original box with all accessories, and free of physical damage.',
    ],
    icon: (
      <>
        <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5" />
        <path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5" />
      </>
    ),
  },
  returns: {
    title: 'Returns',
    lead: 'Return window: 7 days from the date of delivery.',
    items: [
      'Items should be unused, in their original packaging, with all accessories and the invoice included.',
      'Refunds go back to your original payment method within 5–7 business days of the return passing inspection.',
    ],
    icon: (
      <>
        <path d="M4 9h12a4 4 0 0 1 0 8H9" />
        <path d="M8 5 4 9l4 4" />
      </>
    ),
  },
};

export function WarrantyModal({open, onClose}: {open: boolean; onClose: () => void}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('wr-lock', open);
    if (!open) return;
    const last = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => box.current?.querySelector<HTMLElement>('.wr-x')?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab' && box.current) {
        const f = [...box.current.querySelectorAll<HTMLElement>('button, a[href]')];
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
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('wr-lock');
      last?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div className={`wr-veil${open ? ' on' : ''}`} inert={!open} aria-hidden={!open} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="wr" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="wr-h" tabIndex={-1} ref={box}>
        <button type="button" className="wr-x" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <p className="wr-k">Alaro Indoor Cam</p>
        <h2 id="wr-h">Warranty &amp; Returns</h2>
        <p className="wr-sub">What&apos;s covered, and what to do if something isn&apos;t right.</p>
        <p className="wr-draft">Sample terms for review. Final policy to be confirmed.</p>
        {Object.entries(WR).map(([k, d]) => (
          <section className="wr-sec" key={k}>
            <span className="wr-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {d.icon}
              </svg>
            </span>
            <h3>{d.title}</h3>
            <p className="wr-lead">{d.lead}</p>
            <ul>
              {d.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
        <div className="wr-foot">
          <p>Need help with an order or a claim?</p>
          <a className="wr-btn" href="mailto:support@alaro.example">
            {'Contact Support '}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
