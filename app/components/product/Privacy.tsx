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
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
                  <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
                </svg>
              </i>
              <div>
                <b>
                  End-to-end encrypted
                </b>
                <span>
                  Every clip is locked so only your phone can open it.
                </span>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z" />
                  <path d="m4 4 16 16" />
                </svg>
              </i>
              <div>
                <b>
                  Nothing kept in the cloud
                </b>
                <span>
                  Footage stays with you, not on someone else’s server.
                </span>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </i>
              <div>
                <b>
                  Only you can watch
                </b>
                <span>
                  Share access with staff only when you choose to.
                </span>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13" />
                </svg>
              </i>
              <div>
                <b>
                  Delete anything, anytime
                </b>
                <span>
                  Remove a clip or a whole day with one tap.
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
