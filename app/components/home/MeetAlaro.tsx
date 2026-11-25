/* Meet alaro: the closing scroll-driven scene cuts.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {Link} from 'react-router';
import {SiteImage} from '~/components/SiteImage';
import {PRE_ORDER_PATH, PRODUCT_PATH} from '~/config/site';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initMeetAlaro from './behaviours/meet-alaro';

export function MeetAlaro() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initMeetAlaro, 'MeetAlaro');
  return (
    <section ref={ref} className="mc-track" id="mc-track" aria-label="Meet alaro">
      <div className="mc-stage" id="mc-stage">
        <div className="mc-world" id="mc-world">
          <SiteImage className="mc-scene on" alt="" data-scene="0" />
          {" "}
          <SiteImage className="mc-scene" alt="" data-scene="1" />
          {" "}
          <SiteImage className="mc-scene" alt="" data-scene="2" />
          {" "}
          <SiteImage className="mc-scene" alt="" data-scene="3" />
          {" "}
          <SiteImage className="mc-scene" alt="" data-scene="4" />
          {" "}
          <SiteImage className="mc-scene" alt="" data-scene="5" />
          {" "}
          <SiteImage className="mc-scene" alt="" data-scene="6" />
        </div>
        {" "}
        <div className="mc-copy" id="mc-copy">
          <p className="mc-line mc-big on" id="mc-big">
            Get alaro
          </p>
          {" "}
          <p className="mc-line mc-small" id="mc-small">
            Quietly there for all your needs.
          </p>
        </div>
        {" "}
        <div className="mc-cta">
          <Link className="mc-btn mc-pri" to={PRE_ORDER_PATH} prefetch="intent">
            {"Pre-order alaro "}
            <svg className="mc-arrow" width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
              <path d="M0.913513 7.91309L7.91351 0.913086M7.91351 6.74642V0.913086H2.08018" strokeWidth="1.82708" strokeLinecap="round" stroke="white" />
            </svg>
          </Link>
          <Link className="mc-btn mc-sec" to={PRODUCT_PATH} prefetch="intent">
            Explore the camera
          </Link>
        </div>
        {" "}
        <p className="mc-tag" id="mc-tag" aria-hidden="true">
          <i />
          <span>
            Morning
          </span>
        </p>
      </div>
    </section>
  );
}
