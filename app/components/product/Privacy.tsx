/* Your privacy, built in.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {SiteImage} from '~/components/SiteImage';

export function Privacy() {
  return (
    <section className="pp-privacy" id="p-privacy" aria-label="Your privacy, built in">
      <div className="pv2">
        <figure className="pv2-pic">
          <SiteImage src="/images/pv-cam.jpg" alt="The Alaro Indoor Cam on a side table" loading="lazy" decoding="async" />
        </figure>
        <div className="pv2-txt">
          <h3>
            Your privacy, built in.
          </h3>
          <p>
            Your home stays yours alone, from the very first clip.
          </p>
          <ul>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="9" cy="5" rx="5" ry="2.5" />
                  <path d="M4 5v10c0 1.7 2.2 3 5 3 1 0 1.9-.1 2.7-.4M4 10c0 1.7 2.2 3 5 3 1.3 0 2.4-.3 3.4-.7" />
                  <path d="M17 13.5c1.7 0 3 1.3 3 3 0 2.2-3 5-3 5s-3-2.8-3-5c0-1.7 1.3-3 3-3Z" />
                  <circle cx="17" cy="16.5" r=".5" />
                </svg>
              </i>
              <div>
                <b>
                  Data stored in India
                </b>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </i>
              <div>
                <b>
                  End-to-end encryption
                </b>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 12s3.4-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.4 6.5-9.5 6.5S2.5 12 2.5 12Z" />
                  <path d="M3 3l18 18" />
                </svg>
              </i>
              <div>
                <b>
                  One-tap privacy mode
                </b>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="7" r="3" />
                  <path d="M3 19c.5-3.1 2.7-5 6-5 1.3 0 2.3.3 3.2.8M17 13l4 1.5v3.2c0 1.7-1.2 2.8-4 4.3-2.8-1.5-4-2.6-4-4.3v-3.2L17 13Z" />
                </svg>
              </i>
              <div>
                <b>
                  You control access
                </b>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
