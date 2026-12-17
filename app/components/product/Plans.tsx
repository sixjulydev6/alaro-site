/* Product page: "The right plan for every moment." (Standard vs Premium) and the "Get the Alaro app" card.
   Plans, prices and features are the data below; styles are in styles/pages.css (#p-plans). */
import {APP_LINKS} from '~/config/site';

type Cell = true | false | string; // true = included (tick), false = not included (dash), string = shown as text
type Group = {name: string; icon: React.ReactNode; rows: [label: string, standard: Cell, premium: Cell][]};
type BusinessValue = {primary: string; secondary?: string; crossed?: string} | true | false;
type BusinessFeature = {label: string; note?: string; values: [BusinessValue, BusinessValue, BusinessValue]};

const ICON = {
  cloud: (
    <path d="M11.6681 12.6693H6.00141C5.13599 12.6691 4.28767 12.4282 3.55126 11.9736C2.81485 11.519 2.21936 10.8686 1.83132 10.095C1.44329 9.32146 1.278 8.45524 1.35394 7.59315C1.42987 6.73107 1.74403 5.90708 2.26131 5.21326C2.77859 4.51944 3.47861 3.98313 4.28314 3.66426C5.08768 3.34539 5.96504 3.25652 6.81718 3.40758C7.66931 3.55864 8.46266 3.94368 9.10856 4.51968C9.75447 5.09567 10.2275 5.83992 10.4747 6.66927H11.6681C12.4637 6.66927 13.2268 6.98534 13.7894 7.54795C14.352 8.11056 14.6681 8.87362 14.6681 9.66927C14.6681 10.4649 14.352 11.228 13.7894 11.7906C13.2268 12.3532 12.4637 12.6693 11.6681 12.6693Z" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
  ),
  spark: (
    <>
      <path d="M6.62651 10.3359C6.56714 10.1046 6.44672 9.89348 6.27785 9.7246C6.10897 9.55573 5.89784 9.43531 5.66651 9.37594L1.57984 8.3226C1.51061 8.30241 1.44978 8.2603 1.40651 8.2026C1.36324 8.14491 1.33984 8.07473 1.33984 8.0026C1.33984 7.93048 1.36324 7.8603 1.40651 7.8026C1.44978 7.74491 1.51061 7.7028 1.57984 7.6826L5.66651 6.62927C5.89784 6.5699 6.10897 6.44948 6.27785 6.28061C6.44672 6.11173 6.56714 5.9006 6.62651 5.66927L7.67984 1.57594C7.70004 1.5067 7.74214 1.44588 7.79984 1.4026C7.85754 1.35933 7.92772 1.33594 7.99984 1.33594C8.07197 1.33594 8.14215 1.35933 8.19984 1.4026C8.25754 1.44588 8.29965 1.5067 8.31984 1.57594L9.37318 5.66927C9.43255 5.9006 9.55297 6.11173 9.72184 6.28061C9.89072 6.44948 10.1019 6.5699 10.3332 6.62927L14.4198 7.6826C14.4891 7.7028 14.5499 7.74491 14.5932 7.8026C14.6365 7.8603 14.6598 7.93048 14.6598 8.0026C14.6598 8.07473 14.6365 8.14491 14.5932 8.2026C14.5499 8.2603 14.4891 8.30241 14.4198 8.3226L10.3332 9.37594C10.1019 9.43531 9.89072 9.55573 9.72184 9.7246C9.55297 9.89348 9.43255 10.1046 9.37318 10.3359L8.31984 14.4293C8.29965 14.4985 8.25754 14.5593 8.19984 14.6026C8.14215 14.6459 8.07197 14.6693 7.99984 14.6693C7.92772 14.6693 7.85754 14.6459 7.79984 14.6026C7.74214 14.5593 7.70004 14.4985 7.67984 14.4293L6.62651 10.3359Z" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.3333 2V4.66667M14.6667 3.33333H12" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bell: (
    <>
      <path d="M6.84766 14C6.96486 14.2021 7.13309 14.3698 7.33551 14.4864C7.53792 14.6029 7.7674 14.6643 8.00099 14.6643C8.23458 14.6643 8.46406 14.6029 8.66647 14.4864C8.86888 14.3698 9.03712 14.2021 9.15432 14" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.17176 10.2226C2.08545 10.3182 2.0287 10.4368 2.00836 10.564C1.98802 10.6912 2.00497 10.8216 2.05716 10.9394C2.10934 11.0571 2.19453 11.1573 2.30242 11.2276C2.41031 11.298 2.53628 11.3356 2.66509 11.3359H13.3318C13.4606 11.3356 13.5865 11.298 13.6944 11.2276C13.8023 11.1573 13.8875 11.0571 13.9397 10.9394C13.9919 10.8216 14.0088 10.6912 13.9885 10.564C13.9682 10.4368 13.9114 10.3182 13.8251 10.2226C12.9384 9.30927 11.9984 8.33594 11.9984 5.33594C11.9984 4.27507 11.577 3.25766 10.8269 2.50751C10.0767 1.75736 9.05929 1.33594 7.99843 1.33594C6.93756 1.33594 5.92015 1.75736 5.17 2.50751C4.41986 3.25766 3.99843 4.27507 3.99843 5.33594C3.99843 8.33594 3.05843 9.30927 2.17176 10.2226Z" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  memory: (
    <>
      <path d="M4 2H12C13.1046 2 14 2.89543 14 4V12C14 13.1046 13.1046 14 12 14H4C2.89543 14 2 13.1046 2 12V4C2 2.89543 2.89543 2 4 2Z" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.33464 5.9974C7.33464 6.73378 6.73768 7.33073 6.0013 7.33073C5.26492 7.33073 4.66797 6.73378 4.66797 5.9974C4.66797 5.26102 5.26492 4.66406 6.0013 4.66406C6.73768 4.66406 7.33464 5.26102 7.33464 5.9974Z" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 10.0024 11.94 7.94241C11.6902 7.69408 11.3522 7.55469 11 7.55469C10.6478 7.55469 10.3098 7.69408 10.06 7.94241L4 14.0024" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  view: (
    <>
      <path d="M13.9987 5.9974V3.9974C13.9987 3.64377 13.8582 3.30464 13.6082 3.05459C13.3581 2.80454 13.019 2.66406 12.6654 2.66406H2.66536C2.31174 2.66406 1.9726 2.80454 1.72256 3.05459C1.47251 3.30464 1.33203 3.64377 1.33203 3.9974V10.6641C1.33203 11.0177 1.47251 11.3568 1.72256 11.6069C1.9726 11.8569 2.31174 11.9974 2.66536 11.9974H5.33203M9.33333 8.66406h4C14.0697 8.66406 14.6667 9.26102 14.6667 9.9974v2C14.6667 12.7338 14.0697 13.3307 13.3333 13.3307h-4C8.597 13.3307 8 12.7338 8 11.9974v-2C8 9.26102 8.597 8.66406 9.33333 8.66406Z" stroke="#6B655D" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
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

const BUSINESS_FEATURES: {group: string; icon: React.ReactNode; rows: BusinessFeature[]}[] = [
  {
    group: 'Included in every plan',
    icon: <path d="M3 8.5 6.5 12 13 5.5" />,
    rows: [
      {label: 'Live stream', values: [{primary: '2 viewers'}, {primary: '4 viewers'}, {primary: '8 viewers'}]},
      {
        label: 'Motion / person alerts',
        note: 'Basic: “Person detected” on every walk-in → Smart: “Ramesh opened the shop” · 3 staff in, 42 customers since 10 AM',
        values: [
          {primary: 'Basic', secondary: 'alerts on every person'},
          {primary: 'Named', secondary: 'hourly or daily summaries'},
          {primary: 'Smart', secondary: 'hourly or daily summaries'},
        ],
      },
      {label: 'Two-way audio', values: [true, true, true]},
      {label: 'Auto track', note: 'Camera follows moving subjects', values: [true, true, true]},
    ],
  },
  {
    group: 'Cloud storage',
    icon: ICON.cloud,
    rows: [
      {
        label: 'Event history',
        values: [
          {primary: '24 hours', secondary: 'snapshots only'},
          {primary: '28 days', secondary: 'full event video'},
          {primary: '60 days', secondary: 'full event video'},
        ],
      },
      {
        label: 'Saved clips',
        note: 'Kept permanently on cloud',
        values: [false, {primary: '2 GB'}, {primary: '20 GB'}],
      },
    ],
  },
  {
    group: 'Staff & customer tracking',
    icon: (
      <>
        <circle cx="6" cy="5" r="2" />
        <path d="M2.5 13c0-2 1.5-3.5 3.5-3.5S9.5 11 9.5 13M12 4.5a2 2 0 0 1 0 4M12 9.5c2 0 3.5 1.5 3.5 3.5" />
      </>
    ),
    rows: [
      {label: 'Face-ID staff attendance', note: 'Per store', values: [false, {primary: 'Up to 8 staff'}, {primary: 'Up to 25 staff'}]},
      {label: 'Daily arrivals & departures log', values: [false, true, true]},
      {label: 'Shop opening time tracking', values: [false, true, true]},
      {label: 'Footfall count', note: 'Daily customers', values: [false, true, true]},
      {label: 'Footfall insights', note: 'Peak hours, trends, week-on-week', values: [false, false, true]},
      {label: 'VIP & blacklist alerts', values: [false, true, true]},
    ],
  },
  {
    group: 'Security',
    icon: ICON.bell,
    rows: [
      {label: 'Night intrusion call', values: [false, true, true]},
      {label: 'Camera obstruction alert', values: [false, true, true]},
    ],
  },
  {
    group: 'Owner Tools',
    icon: <path d="M2.5 6.5h11v7h-11zM1.5 6.5 3 3h10l1.5 3.5M6 13.5v-4h4v4" />,
    rows: [
      {label: 'Multi-store view', values: [false, false, true]},
    ],
  },
  {
    group: 'Smart Tools',
    icon: ICON.spark,
    rows: [
      {label: 'Just Ask Alaro', note: 'AI chat', values: [false, false, {primary: 'Last 60 days', secondary: 'of footage'}]},
      {label: 'Day in Stories', note: 'recap of the day', values: [false, {primary: 'Basic', secondary: 'key moments of the day'}, {primary: 'Full', secondary: 'AI-written story'}]},
      {label: 'Android TV support', values: [false, true, true]},
      {label: 'Float', note: 'mini player', values: [false, true, true]},
    ],
  },
];

const FAMILY_FEATURES: {group: string; icon: React.ReactNode; rows: BusinessFeature[]}[] = [
  {
    group: 'Included in every plan',
    icon: <path d="M3 8.5 6.5 12 13 5.5" />,
    rows: [
      {label: 'Live stream', note: 'viewers at a time', values: [{primary: '2 viewers'}, {primary: '4 viewers'}, {primary: '8 viewers'}]},
      {
        label: 'Motion / person alerts',
        note: 'Basic: “Person detected” → Smart: “Mira entered the kitchen”',
        values: [
          {primary: 'Basic', secondary: 'alerts on every person'},
          {primary: 'Smart', secondary: 'skips family, flags strangers'},
          {primary: 'Smart', secondary: 'skips family, flags strangers'},
        ],
      },
      {label: 'Two-way audio', values: [true, true, true]},
      {label: 'Auto track', note: 'camera follows moving subjects', values: [true, true, true]},
    ],
  },
  {
    group: 'Cloud storage',
    icon: ICON.cloud,
    rows: [
      {
        label: 'Event history',
        values: [
          {primary: '24 hours', secondary: 'snapshots only'},
          {primary: '7 days', secondary: 'full event video'},
          {primary: '28 days', secondary: 'full event video'},
        ],
      },
    ],
  },
  {
    group: 'Family & pet safety',
    icon: <path d="M8 2 3.33334 3.86667v3.6C3.33334 10.4 5.33334 12.8 8 14c2.66667-1.2 4.66667-3.6 4.66667-6.53333v-3.6L8 2Z" stroke="#6B655D" strokeWidth="1.16667" />,
    rows: [
      {label: 'Unfamiliar face recognition', values: [false, true, true]},
      {label: 'Night intrusion call', values: [false, true, true]},
      {label: 'Cry alerts', values: [false, true, true]},
      {label: 'Pet recognition', values: [false, true, true]},
      {label: 'Pet not seen in hours alert', values: [false, true, true]},
      {label: 'Camera obstruction alert', values: [false, true, true]},
    ],
  },
  {
    group: 'Memories',
    icon: ICON.memory,
    rows: [
      {label: 'Sweet Memories, auto-saved', values: [false, {primary: '2 GB'}, {primary: '20 GB'}]},
      {label: 'Memory Reels', note: 'auto-edited shareable videos with music', values: [false, true, true]},
      {label: 'Day in Stories', note: 'recap of the day', values: [false, {primary: 'Basic', secondary: 'key moments of the day'}, {primary: 'Full', secondary: 'AI-written story'}]},
    ],
  },
  {
    group: 'Smart tools',
    icon: ICON.spark,
    rows: [
      {label: 'Just Ask Alaro', note: 'AI chat', values: [false, {primary: 'Last 7 days', secondary: 'of footage'}, {primary: 'Last 28 days', secondary: 'of footage'}]},
      {label: 'Android TV support', values: [false, true, true]},
      {label: 'Float', note: 'mini player', values: [false, true, true]},
    ],
  },
  {
    group: 'Add-on',
    icon: <circle cx="8" cy="8" r="6" />,
    rows: [
      {label: 'Elder Care', note: 'fall alerts', values: [false, {primary: '+₹49 / 28 days'}, {primary: '+₹49 / 28 days'}]},
    ],
  },
];

const BUSINESS_PLANS = [
  {key: 'free', name: 'Free'},
  {key: 'standard', name: 'Standard'},
  {key: 'premium', name: 'Premium', tag: 'More features'},
] as const;

const FAMILY_PLANS = [
  {key: 'free', name: 'Free'},
  {key: 'standard', name: 'Standard'},
  {key: 'premium', name: 'Premium', tag: 'More features'},
] as const;

function Value({v, plan}: {v: Cell; plan: string}) {
  if (v === true)
    return (
      <img className="plan-tick" src="/images/alaro-Included.svg" alt={`Included in ${plan}`} />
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
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

function BusinessValueView({value}: {value: BusinessValue}) {
  if (value === true) return <img className="business-plan-check" src="/images/alaro-tickmark.svg" alt="Included" />;
  if (value === false) return <span className="business-plan-dash" aria-label="Not included">–</span>;
  return (
    <span className="business-plan-value">
      <b>{value.primary}</b>
      {value.secondary && <small>{value.secondary}</small>}
    </span>
  );
}

function BusinessPlansTable({variant}: {variant: 'business' | 'family'}) {
  const plans = variant === 'family' ? FAMILY_PLANS : BUSINESS_PLANS;
  const featureGroups = variant === 'family' ? FAMILY_FEATURES : BUSINESS_FEATURES;
  const prices = variant === 'family'
    ? {
        standard: {annual: '₹84', yearly: '₹1,089/yr', yearlyWas: '₹2,189', monthly: '₹99', monthlyWas: '₹199'},
        premium: {annual: '₹253', yearly: '₹3,289/yr', yearlyWas: '₹5,489', monthly: '₹299', monthlyWas: '₹499'},
      }
    : {
        standard: {annual: '₹126', yearly: '₹1,639/yr', yearlyWas: '₹2,739', monthly: '₹149', monthlyWas: '₹249'},
        premium: {annual: '₹295', yearly: '₹3,839/yr', yearlyWas: '₹6,589', monthly: '₹349', monthlyWas: '₹599'},
      };
  return (
    <div className="plan-card business-plan-card" role="table" aria-labelledby="p-plans-h">
      <div className="business-plan-head" role="row">
        <div className="business-plan-intro" role="columnheader">
          <h2 id="p-plans-h">{variant === 'family' ? 'Plans for your home' : 'Plans for your business'}</h2>
          <p>Flexible plans, priced per camera.</p>
          <ul className="business-plan-offer">
            <li>Launch special · up to 50% off</li>
            <li>30 days of Premium free on every new camera</li>
            <li>Launch price locked for 1 year</li>
          </ul>
        </div>
        {plans.map((plan) => (
          <div key={plan.key} className={`business-plan-tier business-plan-${plan.key}`} role="columnheader">
            <div className="business-plan-name">
              {plan.name}
              {'tag' in plan && (
                <span className="plan-tag">
                  <svg viewBox="0 0 11 11" fill="none" aria-hidden="true">
                    <path d="M8.47786 3.85208 8.06536 3.66875 7.46953 3.62292 7.2862 3.48542 7.1487 3.30208 7.10286 2.66042 6.91953 2.24792 6.55286 1.83542 6.0487 1.60625 5.4987 1.46875 4.99453 1.60625 4.49036 1.83542 4.1237 2.24792 5.13203 4.49375 5.4987 4.12708 6.27786 4.86042 8.47786 3.85208Z" fill="#FF6400" />
                    <path d="M2.51953 6.64792 2.97786 6.83125 3.5737 6.87708 3.75703 6.96875 3.89453 7.19792 3.94036 7.88542 4.1237 8.25208 4.49036 8.61875 4.9487 8.93958 5.4987 8.98542 6.0487 8.93958 6.55286 8.61875 6.91953 8.25208 5.86536 6.00625 5.4987 6.41875 4.76536 5.59375 2.51953 6.64792Z" fill="#FF6400" />
                    <path d="M3.89635 3.25052 3.85052 3.43385 3.66719 3.57135 2.97969 3.66302 2.47552 3.84635 2.10885 4.21302 1.87969 4.62552 1.74219 5.17552 1.87969 5.77135 2.10885 6.27552 2.52135 6.64219 4.76719 5.58802 4.40052 5.22135 5.13385 4.48802 4.12552 2.24219 3.94219 2.74635 3.89635 3.25052Z" fill="#FF6400" />
                    <path d="M6.92135 8.20052 7.10469 7.78802 7.15052 7.19219 7.28802 7.00885 7.47135 6.87135 8.15885 6.82552 8.52552 6.64219 8.89219 6.27552 9.21302 5.77135 9.25885 5.22135 9.21302 4.71719 8.89219 4.21302 8.52552 3.84635 6.27969 4.85469 6.69219 5.22135 5.86719 6.00052 6.92135 8.20052Z" fill="#FF6400" fillOpacity=".72" />
                  </svg>
                  {plan.tag}
                </span>
              )}
            </div>
            {plan.key === 'free' ? (
              <>
                <div className="business-plan-free-price">₹0</div>
                <p className="business-plan-no-sub">No subscription</p>
                <a className="business-plan-cta" href="#p-app">Get the app</a>
              </>
            ) : (
              <>
                <div className="business-plan-annual">
                  <span>Annual plan</span>
                  <small>2 renewals free</small>
                </div>
                <div className="business-plan-annual-price">
                  <b>{prices[plan.key].annual}</b>
                  <span>/ 28 days</span>
                </div>
                <p className="business-plan-year-price">
                  {prices[plan.key].yearly}
                  <s>{prices[plan.key].yearlyWas}</s>
                </p>
                <div className="business-plan-month">
                  <span>28-day plan</span>
                  <p>
                    <b>{prices[plan.key].monthly}</b>
                    <span>/ 28 days</span>
                    <s>{prices[plan.key].monthlyWas}</s>
                  </p>
                </div>
                <a className={`business-plan-cta${plan.key === 'premium' ? ' is-premium' : ''}`} href="#p-app">
                  {plan.key === 'standard' ? 'Get Standard' : 'Get Premium'}
                </a>
              </>
            )}
          </div>
        ))}
      </div>
      {featureGroups.map((group) => (
        <div key={group.group} className="business-plan-group" role="rowgroup">
          <div className="business-plan-group-head" role="row">
            <div role="rowheader">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {group.icon}
              </svg>
              {group.group}
            </div>
          </div>
          {group.rows.map((feature) => (
            <div key={feature.label} className="business-plan-row" role="row">
              <div className="business-plan-label" role="rowheader">
                {feature.label}
                {feature.note && <small>{feature.note}</small>}
              </div>
              {feature.values.map((value, index) => (
                <div key={BUSINESS_PLANS[index].key} className={`business-plan-cell business-plan-${BUSINESS_PLANS[index].key}`} role="cell">
                  <BusinessValueView value={value} />
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Plans({variant = 'default'}: {variant?: 'default' | 'business' | 'family'}) {
  return (
    <section className={`pp-plans${variant !== 'default' ? ' plans-business' : ''}${variant === 'family' ? ' plans-family' : ''}`} id="p-plans" aria-labelledby="p-plans-h">
      {variant !== 'default' ? <BusinessPlansTable variant={variant} /> : <div className="plan-card" role="table" aria-labelledby="p-plans-h">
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
                {'tag' in p && (
                  <span className="plan-tag">
                    <svg viewBox="0 0 11 11" fill="none" aria-hidden="true">
                      <path d="M8.47786 3.85208 8.06536 3.66875 7.46953 3.62292 7.2862 3.48542 7.1487 3.30208 7.10286 2.66042 6.91953 2.24792 6.55286 1.83542 6.0487 1.60625 5.4987 1.46875 4.99453 1.60625 4.49036 1.83542 4.1237 2.24792 5.13203 4.49375 5.4987 4.12708 6.27786 4.86042 8.47786 3.85208Z" fill="#FF6400" />
                      <path d="M2.51953 6.64792 2.97786 6.83125 3.5737 6.87708 3.75703 6.96875 3.89453 7.19792 3.94036 7.88542 4.1237 8.25208 4.49036 8.61875 4.9487 8.93958 5.4987 8.98542 6.0487 8.93958 6.55286 8.61875 6.91953 8.25208 5.86536 6.00625 5.4987 6.41875 4.76536 5.59375 2.51953 6.64792Z" fill="#FF6400" />
                      <path d="M3.89635 3.25052 3.85052 3.43385 3.66719 3.57135 2.97969 3.66302 2.47552 3.84635 2.10885 4.21302 1.87969 4.62552 1.74219 5.17552 1.87969 5.77135 2.10885 6.27552 2.52135 6.64219 4.76719 5.58802 4.40052 5.22135 5.13385 4.48802 4.12552 2.24219 3.94219 2.74635 3.89635 3.25052Z" fill="#FF6400" />
                      <path d="M6.92135 8.20052 7.10469 7.78802 7.15052 7.19219 7.28802 7.00885 7.47135 6.87135 8.15885 6.82552 8.52552 6.64219 8.89219 6.27552 9.21302 5.77135 9.25885 5.22135 9.21302 4.71719 8.89219 4.21302 8.52552 3.84635 6.27969 4.85469 6.69219 5.22135 5.86719 6.00052 6.92135 8.20052Z" fill="#FF6400" fillOpacity=".72" />
                    </svg>
                    {p.tag}
                  </span>
                )}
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
              <div className="plan-standard" aria-hidden="true">
                <span className="plan-group-plan-label">Standard</span>
              </div>
              <div className="plan-premium" aria-hidden="true">
                <span className="plan-group-plan-label">Premium</span>
              </div>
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
      </div>}

      {variant !== 'default' && (
        <p className="business-plan-note">
          Every camera after the first is 5% off on Standard and Premium · Cancel any time, no lock-in · All prices in ₹, per camera
        </p>
      )}

      <div className={`plan-app${variant === 'business' ? ' business-plan-app' : ''}`} id="p-app">
        <div className="plan-phone" aria-hidden="true">
          {variant === 'business' ? (
            <span className="plan-mobile-wrap">
              <img className="plan-mobile-icon" src="/images/alaro-mobile.svg" width="108" height="178" alt="" />
              <img className="plan-mobile-brand" src="/images/why/logo-fill.svg" width="67" height="20" alt="" />
            </span>
          ) : (
            <>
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
            </>
          )}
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
