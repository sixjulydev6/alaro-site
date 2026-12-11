/* Moments for Family and Business: a looping carousel built from data, with tabs.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {Link} from 'react-router';
import {PRE_ORDER_PATH} from '~/config/site';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initPick from './behaviours/pick';

export function Pick() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initPick, 'Pick');
  return (
    <section ref={ref} id="pick" aria-labelledby="pick-h">
      <div className="pick">
        <div>
          <h2 id="pick-h">
            For the people and places you love.
          </h2>
          {" "}
          <div className="tabs" role="tablist" aria-label="Who it's for">
            <button className="tab" role="tab" id="tab-family" aria-selected="true" aria-controls="track" data-set="family">
              For Family
            </button>
            {" "}
            <button className="tab" role="tab" id="tab-business" aria-selected="false" aria-controls="track" tabIndex={-1} data-set="business">
              For Business
            </button>
          </div>
          {" "}
          <Link className="pick-cta" to={PRE_ORDER_PATH} prefetch="intent">
            Pre-order
          </Link>
        </div>
        {" "}
        <div className="price">
          <h3>
            {"₹2,999 "}
            <s className="px-mrp">
              ₹6,000
            </s>
          </h3>
          {" "}
          <p className="px-gst">
            Inclusive of 18% GST
          </p>
          {" "}
          <p>
            Reserve yours now and be among the first to bring alaro home.
          </p>
          {" "}
          <Link className="btn" to={PRE_ORDER_PATH} prefetch="intent">
            Pre-order
          </Link>
        </div>
      </div>
      {" "}
      <div className="carousel" aria-roledescription="carousel" aria-label="What alaro does">
        <div className="track" id="track" role="tabpanel" aria-labelledby="tab-family" tabIndex={0} />
        {" "}
        <button className="arrow prev" id="prev" type="button" aria-label="Previous slide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        {" "}
        <button className="arrow next" id="next" type="button" aria-label="Next slide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      {" "}
      <div className="info">
        <div className="info-text sr-only" id="info-text" aria-live="polite">
          <h3 id="info-title" />
          {" "}
          <p id="info-body" />
        </div>
        {" "}
        <div className="dots" id="dots" role="group" aria-label="Choose a slide" />
      </div>
    </section>
  );
}
