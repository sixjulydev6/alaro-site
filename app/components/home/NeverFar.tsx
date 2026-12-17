/* Never far from home: two-way talk.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef, type CSSProperties} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initNeverFar from './behaviours/never-far';
import {IMG} from './behaviours/assets';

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
            Always there,
            <br />
            where you need it.
          </span>
        </h2>
        {" "}
        <p className="nf-p2">
          Alaro sits in a corner of room and notices the small and special moments, like a cuddle on the sofa, and notifies you of it so you can look back at it whenever you want.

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
      <div className="nf-kept" aria-hidden="true" data-st="idle">
        <div className="nk-tile nk-l">
          <SiteImage src={IMG.corner2} alt="" loading="lazy" decoding="async" />
          <div className="lens-rings nk-lens">
            <i />
            <i />
            <i />
          </div>
        </div>
        {" "}
        <div className="nk-tile nk-r">
          <SiteImage src={IMG.close} alt="" loading="lazy" decoding="async" />
          <span className="nk-dim" />
          <span className="nk-ring" />
          <div className="kn nk-note">
            <div className="kf-nh">
              <i className="kf-ic">
                <span className="ai-b" style={{"--c": "#FF6400"} as CSSProperties}>
                  <svg viewBox="0 0 24 24">
                    <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                    <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                  </svg>
                </span>
              </i>
              <div>
                <p className="kf-meta">
                  <span>Special moment alert</span>
                  <small>2min</small>
                </p>
                <p className="kf-ans">Mom cuddling with Mira</p>
              </div>
            </div>
            <span className="kk-th">
              <SiteImage src={IMG.close} alt="" />
            </span>
          </div>
        </div>
      </div>
      <p className="sr-only nf-p2">
        An alaro camera sits in the corner of a living room. It notices a mother cuddling her daughter Mira on the sofa and saves the moment, shown as a note: Special moment alert, Mom cuddling with Mira.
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
