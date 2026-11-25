/* See more, miss less.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initWide from './behaviours/wide';

export function Wide() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initWide, 'Wide');
  return (
    <section ref={ref} className="pp-wide" id="p-wide" aria-labelledby="pp-wide-h">
      <div className="pw-head">
        <h2 id="pp-wide-h">
          See more, miss less
        </h2>
        {" "}
        <p>
          A 110° wide-angle view captures your space in a single frame. Pan left or right, and tilt up or down to see more of what’s happening around you.
        </p>
      </div>
      {" "}
      {/* frame wrapper: the phone frame measures its corners and bezel from its own width (see pages.css) */}
      <div className="pw-ph-box">
        <div className="pw-ph" id="pw-ph" role="img" aria-label="A phone showing alaro’s 110 degree view of a living room, then the view panning left and right and tilting up and down">
          <div className="pw-scr">
            <SiteImage className="pw-img" src="/images/pp-wide-screen.webp" alt="" loading="lazy" decoding="async" />
            {" "}
            <span className="pw-deg" aria-hidden="true">
              <span className="pw-who" id="pw-who">
                {"alaro "}
                <i className="pw-sep" />
                <em>
                  110
                </em>
                ° view
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
