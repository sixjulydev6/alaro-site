/* For the people and places you love.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initPlaces from './behaviours/places';

export function Places() {
  const ref = useRef<HTMLDivElement>(null);
  useDomBehaviour(ref, initPlaces, 'Places');
  return (
    <div ref={ref} className="pp-pl-trk" id="pp-pl-trk">
      <section className="pp-pl" id="p-places" aria-labelledby="pp-pl-h">
        <div className="pp-pl-head">
          <h2 id="pp-pl-h">
            Day or night,
            <br />
            it knows what it’s looking at.
          </h2>
          {" "}
          <div className="pp-pl-nav" aria-hidden="true">
            <button type="button" className="pp-pl-btn" data-d="-1" tabIndex={-1}>
              <svg viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            {" "}
            <button type="button" className="pp-pl-btn" data-d="1" tabIndex={-1}>
              <svg viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        {" "}
        <div className="pp-pl-row" id="pp-pl-row">
          <figure className="pl-card pl-film">
            <video className="pl-vid" muted loop playsInline preload="none" poster="/videos/pp-topdown.jpg" data-src="/videos/pp-topdown.mp4" aria-label="The Alaro Indoor Cam on a wooden shelf, filmed from above as the camera glides past" />
            <span className="pl-tag">On Table / Shelf</span>
          </figure>
          {" "}
          <div className="pl-card pl-col">
            <figure className="pl-pic">
              <SiteImage src="/images/pp-pl-access.webp" alt="An Alaro Indoor Cam mounted on the ceiling beside a window, in warm evening light" loading="lazy" />
              <span className="pl-tag">On the Ceiling</span>
            </figure>
            {" "}
            <div className="pl-copy">
              <h3>
                Your space, in your pocket.
              </h3>
              {" "}
              <p>
                Alaro doesn’t just notice that something moved. It works out what moved: a person, a pet, a curtain in the breeze. So at 2 PM or 2 AM, you hear about what counts, not a door swinging open, a passing shadow or a bird outside the window.
              </p>
            </div>
          </div>
          {" "}
          <figure className="pl-card pl-dn" id="pl-dn" aria-label="The same Alaro Indoor Cam outdoors, by day and by night">
            <SiteImage className="pl-day" src="/images/pp-dn-day.webp" alt="An Alaro Indoor Cam on an outside wall under a blue daytime sky" loading="lazy" />
            {" "}
            <SiteImage className="pl-night" src="/images/pp-dn-night.webp" alt="The same Alaro Indoor Cam on the same wall at night" loading="lazy" />
            {" "}
            <span className="pl-tag">On the Wall</span>
          </figure>
        </div>
      </section>
    </div>
  );
}
