/* Product page: "The right plan for every moment." (Standard vs Premium) and the "Get the Alaro app" card.
   Plans, prices and features are the data below; styles are in styles/pages.css (#p-plans). */
import {APP_LINKS} from '~/config/site';

type Cell = true | false | string; // true = included (tick), false = not included (dash), string = shown as text
type Group = {name: string; icon: React.ReactNode; rows: [label: string, standard: Cell, premium: Cell][]};

const ICON = {
  cloud: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z" />,
  spark: <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9zM18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />,
  bell: <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2 2 0 0 0 4 0" />,
  memory: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <path d="m4.5 16 4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5" />
      <circle cx="15.5" cy="9.5" r="1.4" />
    </>
  ),
  view: (
    <>
      <rect x="3.5" y="5" width="17" height="12" rx="2" />
      <rect x="12" y="11" width="6.5" height="4.5" rx="1" />
      <path d="M9 20h6" />
    </>
  ),
};

const GROUPS: Group[] = [
  {name: 'Cloud storage', icon: ICON.cloud, rows: [['Event history', '7 days', '30 days']]},
  {
    name: 'AI features',
    icon: ICON.spark,
    rows: [
      ['Unfamiliar face recognition', true, true],
      ['Day in Stories', true, true],
      ['Just Ask', '20 per month', 'Unlimited'],
      ['Pet recognition', true, true],
    ],
  },
  {
    name: 'Alerts',
    icon: ICON.bell,
    rows: [
      ['Smart descriptive alerts', true, true],
      ['Cry alerts', false, true],
      ['Fall alerts', false, true],
      ['Camera obstruction', true, true],
      ['Night intrusion call', false, true],
    ],
  },
  {name: 'Memory', icon: ICON.memory, rows: [['Sweet Memories, auto-saved', '2 GB', '20 GB']]},
  {name: 'Viewing', icon: ICON.view, rows: [['Float (mini player)', true, true]]},
];

const PLANS = [
  {key: 'standard', name: 'Standard', price: '₹99', cta: 'Get Standard'},
  {key: 'premium', name: 'Premium', price: '₹299', cta: 'Get Premium', tag: 'More features'},
] as const;

function Value({v, plan}: {v: Cell; plan: string}) {
  if (v === true)
    return (
      <svg className="plan-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={`Included in ${plan}`}>
        <path d="m5.5 12.5 4 4 9-9" />
      </svg>
    );
  if (v === false)
    return (
      <span className="plan-dash" role="img" aria-label={`Not in ${plan}`}>
        –
      </span>
    );
  return <b>{v}</b>;
}

function GroupIcon({children}: {children: React.ReactNode}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export function Plans() {
  return (
    <section className="pp-plans" id="p-plans" aria-labelledby="p-plans-h">
      <div className="plan-card" role="table" aria-labelledby="p-plans-h">
        <div className="plan-row plan-head" role="row">
          <div className="plan-intro" role="columnheader">
            <h2 id="p-plans-h">
              The right plan
              <br />
              for every moment.
            </h2>
            <p>Choose the intelligence that works best for you.</p>
          </div>
          {PLANS.map((p) => (
            <div key={p.key} className={`plan-plan plan-${p.key}`} role="columnheader">
              <div className="plan-name">
                {p.name}
                {'tag' in p && <span className="plan-tag">+ {p.tag}</span>}
              </div>
              <div className="plan-price">
                <b>{p.price}</b>
                <span>/ month / camera</span>
              </div>
              <a className={`plan-cta${p.key === 'premium' ? ' pri' : ''}`} href="#p-app">
                {p.cta}
              </a>
            </div>
          ))}
        </div>
        {GROUPS.map((g) => (
          <div key={g.name} role="rowgroup" data-plan-group={g.name}>
            <div className="plan-row plan-group" role="row">
              <div role="rowheader">
                <GroupIcon>{g.icon}</GroupIcon>
                {g.name}
              </div>
              <div className="plan-standard" aria-hidden="true" />
              <div className="plan-premium" aria-hidden="true" />
            </div>
            {g.rows.map(([label, s, pr]) => (
              <div key={label} className="plan-row" role="row" data-plan-feature={label}>
                <div role="rowheader">{label}</div>
                <div className="plan-standard" role="cell">
                  <Value v={s} plan="Standard" />
                </div>
                <div className="plan-premium" role="cell">
                  <Value v={pr} plan="Premium" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="plan-app" id="p-app">
        <div className="plan-phone" aria-hidden="true">
          <span className="plan-island" />
          {/* placeholder pattern until the real download QR code is supplied */}
          <span className="plan-qr-tile">
            <svg className="plan-qr" viewBox="0 0 21 21" shapeRendering="crispEdges">
              {QR.map(([x, y]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
              ))}
            </svg>
          </span>
          <img className="plan-brand" src="/images/why/logo-fill.svg" width="34" height="10" alt="" />
        </div>
        <div className="plan-app-txt">
          <h3>Get the Alaro app</h3>
          <p>Scan to download the app and set up your camera.</p>
        </div>
        <div className="plan-stores">
          <a className="plan-store" href={APP_LINKS.appStore} aria-label="Download on the App Store">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22z" />
            </svg>
            <span>
              <small>Download on the</small>
              App Store
            </span>
          </a>
          <a className="plan-store" href={APP_LINKS.playStore} aria-label="Get it on Google Play">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#00D7FE" d="M3.6 2.3c-.3.3-.4.7-.4 1.3v16.8c0 .6.2 1 .4 1.3l.1.1 9.4-9.4v-.2L3.7 2.2z" />
              <path fill="#FFCE00" d="m16.2 15.5-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1z" />
              <path fill="#FF3A44" d="m16.3 15.4-3.2-3.2-9.5 9.5c.4.4 1 .4 1.6.1l11.1-6.4" />
              <path fill="#00F076" d="M16.3 8.9 5.2 2.5c-.6-.4-1.2-.3-1.6.1l9.5 9.5z" />
            </svg>
            <span>
              <small>Get it on</small>
              Google Play
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* a 21×21 QR-style placeholder: the three corner finders plus a fixed scatter of modules */
const QR: [number, number][] = (() => {
  const cells: [number, number][] = [];
  const finder = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 7; x++) {
        const edge = x === 0 || y === 0 || x === 6 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        if (edge || core) cells.push([ox + x, oy + y]);
      }
  };
  finder(0, 0);
  finder(14, 0);
  finder(0, 14);
  let seed = 7;
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      seed = (seed * 9301 + 49297) % 233280;
      if (!inFinder && seed / 233280 > 0.52) cells.push([x, y]);
    }
  return cells;
})();
