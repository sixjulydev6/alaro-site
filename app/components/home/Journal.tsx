/* From the journal.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {FEATURES} from '~/config/site';
import {SiteImage} from '~/components/SiteImage';

export function Journal() {
  return (
    <section className="jn" id="journal" aria-labelledby="jn-title">
      <div className="jn-in">
        <p className="jn-eyebrow">
          The Alaro Journal
        </p>
        {" "}
        <div className="jn-head">
          <h2 id="jn-title">
            A little more about the moments that matter.
          </h2>
          {" "}
          <a className="jn-all" href={FEATURES.journal ? "/journal" : "#journal"}>
            Explore all stories
          </a>
        </div>
        <div className="jn-grid">
          <article className="jn-card jn-lead">
            <a className="jn-media" href={FEATURES.journal ? "/journal/smarter-home" : "#journal"} tabIndex={-1} aria-hidden="true">
              <SiteImage src="/images/journal-living.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "50% 50%"}} />
            </a>
            {" "}
            <p className="jn-cat">
              Smart living
            </p>
            {" "}
            <h3 className="jn-title">
              A smarter home starts with noticing the little things.
            </h3>
            {" "}
            <a className="jn-more" href={FEATURES.journal ? "/journal/smarter-home" : "#journal"} aria-label="Read more: A smarter home starts with noticing the little things.">
              {"Read more "}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M3 9 9 3M4 3h5v5" />
              </svg>
            </a>
          </article>
          {" "}
          <article className="jn-card">
            <a className="jn-media" href={FEATURES.journal ? "/journal/moments-remember" : "#journal"} tabIndex={-1} aria-hidden="true">
              <SiteImage src="/fhp/27-e1b628d3bd.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "50% 40%"}} />
            </a>
            {" "}
            <p className="jn-cat">
              Everyday moments
            </p>
            {" "}
            <h3 className="jn-title">
              The moments you didn’t know you’d want to remember.
            </h3>
            {" "}
            <a className="jn-more" href={FEATURES.journal ? "/journal/moments-remember" : "#journal"} aria-label="Read more: The moments you didn’t know you’d want to remember.">
              {"Read more "}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M3 9 9 3M4 3h5v5" />
              </svg>
            </a>
          </article>
          {" "}
          <article className="jn-card">
            <a className="jn-media" href={FEATURES.journal ? "/journal/right-place" : "#journal"} tabIndex={-1} aria-hidden="true">
              <SiteImage src="/images/journal-camera.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "40% 50%"}} />
            </a>
            {" "}
            <p className="jn-cat">
              Getting started
            </p>
            {" "}
            <h3 className="jn-title">
              Finding the right place for your Alaro Indoor Cam.
            </h3>
            {" "}
            <a className="jn-more" href={FEATURES.journal ? "/journal/right-place" : "#journal"} aria-label="Read more: Finding the right place for your Alaro Indoor Cam.">
              {"Read more "}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M3 9 9 3M4 3h5v5" />
              </svg>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
