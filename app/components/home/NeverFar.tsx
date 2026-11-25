/* Never far from home: two-way talk.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initNeverFar from './behaviours/never-far';

export function NeverFar() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initNeverFar, 'NeverFar');
  return (
    <section ref={ref} id="never-far" aria-labelledby="nf-h">
      <div className="nf-top">
        <h2 id="nf-h">
          <span className="nf-t1">
            Never far
            <br />
            from home.
          </span>
          <span className="nf-t2">
            Talk to home,
            <br />
            from anywhere.
          </span>
        </h2>
        {" "}
        <p className="nf-p2">
          Say it into the alaro app and your voice plays from the camera at home. They can talk right back.
        </p>
        <p className="nf-p1">
          Out for coffee or across town, ask alaro and the moment comes back to you in seconds.
        </p>
      </div>
      {" "}
      <p className="sr-only">
        A short loop: someone on their sofa taps Ask alaro and asks whether Ava got home. alaro answers 3:42 PM, Ava came home through the front door, and the clip is saved to the family album. Peace of mind, made easy.
      </p>
      {" "}
      <div className="nf-talk" aria-hidden="true">
        <div className="ta-tile ta-l" data-st="idle">
          <SiteImage src="/images/ta-lady.jpg" alt="" loading="lazy" decoding="async" />
          <span className="ta-speak">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          {" "}
          <div className="ta-bub">
            <i className="ta-mic">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
              </svg>
            </i>
            <span className="ta-txt" data-t="Hi Papa, don’t forget your evening medicine!" />
            <span className="ta-wave">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
        {" "}
        <div className="ta-tile ta-r">
          <SiteImage src="/images/ta-cam.jpg" alt="" loading="lazy" decoding="async" />
          {" "}
          <span className="ta-rip">
            <i />
            <i />
            <i />
          </span>
          {" "}
          <span className="ta-chip">
            <span className="ta-bars">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            Playing on Bedroom camera
          </span>
        </div>
      </div>
      {" "}
      <p className="sr-only nf-p2">
        Two-way audio: a woman speaks into the alaro app on her phone, saying Hi Papa, don’t forget your evening medicine. Her voice plays from the Alaro Indoor Cam on the bedside table at home.
      </p>
      {" "}
      <div className="nf-stage" aria-hidden="true">
        <div className="nf-tile nf-l">
          <div className="nf-face nf-photo f-p1 on">
            <SiteImage data-from="hq-dog" alt="" style={{"objectPosition": "40% 50%"}} />
          </div>
          {" "}
          <div className="nf-face f-app">
            <div className="nf-card">
              <div className="nf-head">
                <b>
                  Ask alaro
                </b>
                <span>
                  <i />
                  3 cameras
                </span>
              </div>
              {" "}
              <div className="nf-chips">
                <i>
                  Living room
                </i>
                <i data-c="door">
                  Front door
                </i>
                <i>
                  Kids’ room
                </i>
                <i>
                  All
                </i>
              </div>
              {" "}
              <div className="nf-big">
                <p className="nf-q">
                  <span className="qt" />
                  <span className="caret" />
                </p>
                {" "}
                <p className="nf-a">
                  <span className="ah">
                    0
                  </span>
                  :
                  <span className="am">
                    00
                  </span>
                  <small>
                    PM
                  </small>
                </p>
              </div>
              {" "}
              <div className="nf-rule" />
              {" "}
              <div className="nf-sub">
                <span className="s1">
                  Looking through Front door
                  <span className="dots">
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
                <span className="s2">
                  Ava came home · Front door
                </span>
              </div>
            </div>
          </div>
          {" "}
          <div className="nf-face f-done">
            <div className="nf-card">
              <p className="nf-done-t">
                Saved to
                <br />
                Family album
              </p>
              {" "}
              <p className="nf-done-s">
                Ava’s homecoming · 0:12 clip
              </p>
              {" "}
              <svg className="nf-mark" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="21" pathLength="1" />
                <path d="M15 24.5l6.2 6.2L33.5 18" pathLength="1" />
              </svg>
            </div>
          </div>
        </div>
        {" "}
        <div className="nf-tile nf-r">
          <div className="nf-face f-shapes on">
            <div className="nf-ripple" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            {" "}
            <span className="nf-btn">
              <i className="nf-ic">
                <svg viewBox="0 0 24 24">
                  <path d="M15.49 10.52L15.05 10.33 14.39 10.26 14.19 10.16 14.07 9.96 13.98 9.23 13.78 8.80 13.41 8.38 12.89 8.08 12.30 7.98 11.70 8.08 11.18 8.38 10.80 8.81 11.90 11.18 12.29 10.79 13.14 11.64ZM9.10 13.54L9.54 13.73 10.20 13.80 10.40 13.89 10.52 14.10 10.61 14.83 10.80 15.26 11.18 15.68 11.70 15.97 12.29 16.08 12.89 15.98 13.41 15.68 13.79 15.24 12.69 12.87 12.29 13.27 11.45 12.42Z" fill="currentColor" />
                  <path d="M10.53 9.89L10.45 10.10 10.30 10.23 9.58 10.32 9.03 10.56 8.64 10.91 8.38 11.36 8.25 11.94 8.33 12.58 8.62 13.11 9.08 13.53 11.45 12.42 11.06 12.03 11.90 11.18 10.80 8.81 10.58 9.32ZM13.81 15.22L13.99 14.78 14.06 14.12 14.16 13.92 14.37 13.80 15.09 13.72 15.52 13.52 15.95 13.14 16.24 12.62 16.34 12.03 16.24 11.44 15.95 10.91 15.51 10.53 13.14 11.64 13.53 12.03 12.69 12.87Z" fill="currentColor" fillOpacity=".72" />
                </svg>
              </i>
              Ask alaro
            </span>
            {" "}
            <svg className="nf-cur" viewBox="0 0 24 24">
              <path d="M5.5 3.2v15.6l4.1-3.9 2.6 5.9 2.6-1.1-2.6-5.8h5.6z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </div>
          {" "}
          <div className="nf-face f-type">
            <span>
              <b>
                peace
              </b>
            </span>
            <span>
              <b>
                of mind,
              </b>
            </span>
            <span>
              <b>
                made easy
              </b>
            </span>
          </div>
          {" "}
          <div className="nf-face nf-photo f-p2">
            <SiteImage data-from="hq-running" alt="" style={{"objectPosition": "55% 60%"}} />
          </div>
          {" "}
          <div className="nf-face nf-photo f-p3">
            <SiteImage data-from="hq-grandpa" alt="" style={{"objectPosition": "50% 40%"}} />
          </div>
        </div>
      </div>
    </section>
  );
}
