import {useRef, type ReactNode} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import type {InTheBoxItem, SpecGroup} from '~/lib/product-content';
import initSpecs from './behaviours/specs';

const svg = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Icons for "In the box" items without a photo (from the static site), keyed by the metafield's "icon". */
const BOX_ICONS: Record<string, ReactNode> = {
  plate: svg(
    <>
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <circle cx="9" cy="9" r=".8" />
      <circle cx="15" cy="9" r=".8" />
      <circle cx="9" cy="15" r=".8" />
      <circle cx="15" cy="15" r=".8" />
    </>,
  ),
  adapter: svg(
    <>
      <path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0z" />
      <path d="M12 16v5" />
    </>,
  ),
  screws: svg(
    <>
      <circle cx="8" cy="8" r="2" />
      <circle cx="16" cy="8" r="2" />
      <circle cx="8" cy="16" r="2" />
      <circle cx="16" cy="16" r="2" />
    </>,
  ),
  guide: svg(
    <>
      <path d="M12 6.5c-1.6-1.4-3.5-2-6-2H4v13h2c2.5 0 4.4.6 6 2 1.6-1.4 3.5-2 6-2h2v-13h-2c-2.5 0-4.4.6-6 2Z" />
      <path d="M12 6.5v13" />
    </>,
  ),
};

/**
 * Product details: In the box · Specs · How to use. "In the box" and "Specs" come from product metafields
 * (alaro.in_the_box, alaro.specs); tabs and the spec navigation are the original scripts.
 */
export function Specs({specs, inTheBox}: {specs: SpecGroup[]; inTheBox: InTheBoxItem[]}) {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initSpecs, 'Specs');
  return (
    <section className="pp-det pp-pd" id="p-specs" aria-label="Product details" ref={ref}>
      <div className="pd-tabs" role="tablist" aria-label="Product details">
        <button type="button" role="tab" id="pd-t-box" aria-controls="pd-box" aria-selected="true">
          In the box
        </button>
        <button type="button" role="tab" id="pd-t-specs" aria-controls="pd-specs" aria-selected="false" tabIndex={-1}>
          Specs
        </button>
        <button type="button" role="tab" id="pd-t-use" aria-controls="pd-use" aria-selected="false" tabIndex={-1}>
          How to use
        </button>
      </div>
      <div className="pd-panel" role="tabpanel" id="pd-box" aria-labelledby="pd-t-box">
        <ul className="pd-box">
          {inTheBox.map((item) => (
            <li className={item.image ? 'pd-cam' : undefined} key={item.title}>
              {item.image ? (
                <span className="pd-media">
                  <SiteImage src={item.image} alt={item.title} loading="lazy" />
                </span>
              ) : (
                <span className="pd-media pd-ph" aria-hidden="true">
                  {BOX_ICONS[item.icon ?? ''] ?? BOX_ICONS.plate}
                </span>
              )}
              <b>{item.title}</b>
              {item.note && <span>{item.note}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="pd-panel" role="tabpanel" id="pd-specs" aria-labelledby="pd-t-specs" hidden>
        <div className="pd-specs">
          {specs.map((g) => (
            <section className="pd-g" id={`spec-${g.id}`} key={g.id}>
              <h3>{g.title}</h3>
              <ul>
                {g.rows.map((r) => (
                  <li key={`${r.label}-${r.value}`}>
                    {r.label ? (
                      <>
                        <span>{r.label}:</span> {r.value}
                      </>
                    ) : (
                      r.value
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <div className="pd-panel" role="tabpanel" id="pd-use" aria-labelledby="pd-t-use" hidden>
        <ol className="pd-steps">
          {[
            ['Power up', 'Connect the camera to a power source.', BOX_ICONS.adapter],
            [
              'Connect',
              'Follow the app instructions to connect to Wi-Fi.',
              svg(
                <>
                  <path d="M3.5 9.5a12 12 0 0 1 17 0" />
                  <path d="M6.5 12.5a7.5 7.5 0 0 1 11 0" />
                  <path d="M9.5 15.5a3.2 3.2 0 0 1 5 0" />
                  <circle cx="12" cy="18.5" r=".9" />
                </>,
              ),
            ],
            [
              'Alaro app setup',
              'Complete the setup in the app & setup your preferences.',
              svg(
                <>
                  <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                  <path d="M10.5 18.5h3" />
                  <path d="M9.5 10l2 2 3.5-3.5" />
                </>,
              ),
            ],
            [
              'Start using',
              'Explore the camera and its intelligent features.',
              svg(
                <>
                  <path d="M17.3 8.0L16.6 7.7 15.5 7.6 15.1 7.4 14.9 7.1 14.8 5.9 14.5 5.2 13.8 4.5 13.0 4.0 12.0 3.8 11.0 4.0 10.2 4.5 9.5 5.2 11.3 9.1 12.0 8.5 13.4 9.8ZM6.7 13.0L7.4 13.3 8.5 13.4 8.9 13.6 9.1 13.9 9.2 15.1 9.5 15.8 10.2 16.5 11.0 17.0 12.0 17.2 13.0 17.0 13.8 16.5 14.5 15.8 12.7 11.9 12.0 12.5 10.6 11.2Z" />
                  <path
                    d="M9.1 7.0L9.0 7.3 8.7 7.5 7.5 7.7 6.6 8.1 6.0 8.7 5.5 9.4 5.3 10.4 5.4 11.4 5.9 12.3 6.7 13.0 10.6 11.2 10.0 10.5 11.3 9.1 9.5 5.2 9.2 6.0ZM14.5 15.8L14.8 15.1 14.9 14.0 15.1 13.6 15.4 13.4 16.6 13.3 17.3 13.0 18.0 12.3 18.5 11.5 18.7 10.5 18.5 9.5 18.0 8.7 17.3 8.0 13.4 9.8 14.0 10.5 12.7 11.9Z"
                    fillOpacity=".72"
                  />
                </>,
              ),
            ],
          ].map(([title, text, icon], i) => (
            <li key={title as string}>
              <span className="pd-media pd-ph" aria-hidden="true">
                <i>{i + 1}</i>
                {icon}
              </span>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="pd-help">
          Need help setting up?
          <a
            href="mailto:support@alaro.example?subject=Setup%20guide%20request&body=Hi%20alaro%2C%20I%27d%20like%20a%20setup%20guide%20for%20my%20situation."
            id="pd-help"
          >
            {'Get a setup guide for your situation '}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </a>
        </p>
      </div>
    </section>
  );
}
