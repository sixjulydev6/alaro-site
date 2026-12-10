/* Ask alaro: the AI introduction with Family/Business tabs.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initAiIntro from './behaviours/ai-intro';

export function AiIntro() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initAiIntro, 'AiIntro');
  return (
    <section ref={ref} id="ai-intro" className="aii" aria-labelledby="aii-h">
      <div className="aii-card">
        <div className="aii-top">
          <div className="aii-tabs" role="tablist" aria-label="Who it's for">
            <button type="button" role="tab" className="on" aria-selected="true">
              For Family
            </button>
            <button type="button" role="tab" aria-selected="false">
              For Business
            </button>
          </div>
          {" "}
          <span className="aii-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M18.8 8.6L17.9 8.2 17.2 8.1 16.4 8.0 16.0 7.8 15.8 7.4 15.7 6.5 15.6 5.9 15.2 4.9 14.4 4.0 13.8 3.7 13.3 3.4 12.6 3.3 12.0 3.2 11.4 3.3 10.7 3.4 10.2 3.7 9.6 4.0 9.2 4.5 8.8 5.0 11.2 10.0 12.0 9.2 13.8 11.0ZM5.2 15.0L6.1 15.4 6.8 15.5 7.6 15.6 8.0 15.8 8.2 16.2 8.3 17.1 8.4 17.7 8.8 18.7 9.6 19.6 10.2 19.9 10.7 20.2 11.4 20.3 12.0 20.4 12.6 20.3 13.3 20.2 13.8 19.9 14.4 19.6 14.8 19.1 15.2 18.6 12.8 13.6 12.0 14.4 10.2 12.6Z" fill="#fff" />
              <path d="M8.3 7.3L8.1 7.7 7.8 8.0 6.2 8.2 5.6 8.4 5.1 8.7 4.2 9.4 3.7 10.4 3.5 11.0 3.4 11.6 3.4 12.3 3.6 13.0 3.8 13.6 4.2 14.1 4.6 14.6 5.2 15.0 10.2 12.6 9.4 11.8 11.2 10.0 8.8 5.0 8.4 6.0ZM15.2 18.6L15.6 17.7 15.7 17.0 15.8 16.2 16.0 15.8 16.4 15.6 17.3 15.5 17.9 15.4 18.9 15.0 19.8 14.2 20.1 13.6 20.4 13.1 20.5 12.4 20.6 11.8 20.5 11.2 20.4 10.5 20.1 10.0 19.8 9.4 19.3 9.0 18.8 8.6 13.8 11.0 14.6 11.8 12.8 13.6Z" fill="#fff" fillOpacity=".72" />
            </svg>
          </span>
          {" "}
          <h2 id="aii-h">
            Introducing
            <br />
            {" "}
            <span className="aii-g">
              alaro intelligence
            </span>
          </h2>
          {" "}
          <div className="aii-ps">
            <p className="aii-p on" role="tabpanel">
              Ask alaro anything about home, and it finds the exact moment.
            </p>
            {" "}
            <p className="aii-p" role="tabpanel">
              Ask alaro anything about your shop, and it finds the exact moment.
            </p>
          </div>
        </div>
        {" "}
        <div className="aii-grid">
          <div className="aii-tile t-night" data-st="idle">
            <p className="sr-only">
              A mother asks at night: How long has Kabir been up, and what is he doing? alaro says he has been up since 10:05 and playing with these blocks for the last half an hour.
            </p>
            {" "}
            <SiteImage className="v-s" src="/images/aii-night.jpg" alt="" loading="lazy" decoding="async" aria-hidden="true" />
            {" "}
            <video className="v-a" muted playsInline preload="metadata" poster="/videos/ai-night.jpg" src="/videos/ai-night.mp4" aria-hidden="true" />
            {" "}
            <video className="v-b" muted playsInline preload="auto" poster="/videos/kid-night.jpg" src="/videos/kid-night.mp4" aria-hidden="true" />
            {" "}
            <div className="aii-q" aria-hidden="true" data-q="How long has Kabir been up, &amp; what is he doing?">
              <span className="aii-qt" />
              <i className="aii-caret" />
            </div>
            {" "}
            <div className="aii-n " aria-hidden="true">
              <div className="kf-nh">
                <i className="kf-ic">
                  <span className="ai-b" style={{"--c": "#FF6400"}}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </span>
                </i>
                <div>
                  <p className="kf-meta">
                    <span>
                      Kabir’s room
                    </span>
                    <small>
                      10:42 PM
                    </small>
                  </p>
                  <p className="kf-ans">
                    Up since 10:05, and playing with these blocks for the last half an hour.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {" "}
          <div className="aii-tile t-milo" data-st="idle">
            <p className="sr-only">
              A man types: What’s Milo doing at home? Has he been playing? alaro says Milo has been playing with his toy for about 20 minutes.
            </p>
            {" "}
            <SiteImage className="v-s" src="/images/aii-milo.jpg" alt="" loading="lazy" decoding="async" aria-hidden="true" />
            {" "}
            <video className="v-a" muted playsInline preload="metadata" poster="/videos/ai-typing2.jpg" src="/videos/ai-typing2.mp4" aria-hidden="true" />
            {" "}
            <video className="v-b" muted playsInline preload="metadata" src="/videos/pet-follow.mp4" aria-hidden="true" />
            {" "}
            <div className="aii-q" aria-hidden="true" data-q="What’s Milo doing at home? Has he been playing?">
              <span className="aii-qt" />
              <i className="aii-caret" />
            </div>
            {" "}
            <div className="aii-n" aria-hidden="true">
              <div className="kf-nh">
                <i className="kf-ic">
                  <span className="ai-b" style={{"--c": "#FF6400"}}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </span>
                </i>
                <div>
                  <p className="kf-meta">
                    <span>
                      Living room
                    </span>
                    <small>
                      Just now
                    </small>
                  </p>
                  <p className="kf-ans">
                    Milo has been playing with his toy for about 20 minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {" "}
          <div className="aii-tile t-day" data-st="idle">
            <p className="sr-only">
              A woman asks: What time did Dadi have her lunch? Is she resting now? alaro says Dadi had lunch at 1:15 PM and is reading a story to Aarav now.
            </p>
            {" "}
            <SiteImage className="v-s" src="/images/aii-day.jpg" alt="" loading="lazy" decoding="async" aria-hidden="true" />
            {" "}
            <video className="v-a" muted playsInline preload="metadata" poster="/videos/ai-day.jpg" src="/videos/ai-day.mp4" aria-hidden="true" />
            {" "}
            <SiteImage className="v-b" src="/images/ai-grandma.webp" alt="" loading="lazy" aria-hidden="true" />
            {" "}
            <div className="aii-q" aria-hidden="true" data-q="What time did Dadi have her lunch? Is she resting now?">
              <span className="aii-qt" />
              <i className="aii-caret" />
            </div>
            {" "}
            <div className="aii-n" aria-hidden="true">
              <div className="kf-nh">
                <i className="kf-ic">
                  <span className="ai-b" style={{"--c": "#FF6400"}}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </span>
                </i>
                <div>
                  <p className="kf-meta">
                    <span>
                      Dining room
                    </span>
                    <small>
                      1:15 PM
                    </small>
                  </p>
                  <p className="kf-ans">
                    Dadi had lunch at 1:15 PM. She’s reading a story to Aarav now.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {" "}
        <div className="aii-grid aii-biz" aria-label="alaro for business">
          <div className="aii-tile t-raju" data-st="idle">
            <p className="sr-only">
              A shopkeeper asks out loud: Rajesh ne aaj dukaan kab kholi? (When did Rajesh open the shop today?) alaro shows Rajesh opening the shop door: Rajesh ne aaj subah 9:02 baje dukaan kholi. (Rajesh opened the shop at 9:02 this morning.)
            </p>
            {" "}
            <video className="v-a" muted playsInline preload="metadata" poster="/videos/uc-ask.jpg" src="/videos/uc-ask.mp4" aria-hidden="true" style={{"objectPosition": "50% 35%"}} />
            {" "}
            <SiteImage className="v-b" src="/images/uc-rajesh.jpg" alt="" loading="lazy" aria-hidden="true" />
            {" "}
            <div className="aii-q is-voice" aria-hidden="true" data-q="Rajesh ne aaj dukaan kab kholi?">
              <i className="aii-mic">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                </svg>
              </i>
              <span className="aii-qt" />
              <span className="aii-wave">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            {" "}
            <div className="aii-n" aria-hidden="true">
              <div className="kf-nh">
                <i className="kf-ic">
                  <span className="ai-b" style={{"--c": "#FF6400"}}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </span>
                </i>
                <div>
                  <p className="kf-meta">
                    <span>
                      Shop door
                    </span>
                    <small>
                      Today, 9:02 AM
                    </small>
                  </p>
                  <p className="kf-ans">
                    Rajesh ne aaj subah 9:02 baje dukaan kholi.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {" "}
          <div className="aii-side">
            <div className="aii-tile t-shop" data-st="idle">
              <p className="sr-only">
                A shopkeeper types: Kal 1 se 2 baje ke beech me kitne customers aaye the? (How many customers came in yesterday between 1 and 2?) alaro shows the shop floor: 14 customers came in between 1 and 2 PM.
              </p>
              {" "}
              <SiteImage className="v-a" src="/images/biz-shop-ask.webp" alt="" loading="lazy" aria-hidden="true" />
              {" "}
              <SiteImage className="v-b" src="/images/biz-shop-ans.webp" alt="" loading="lazy" aria-hidden="true" />
              {" "}
              <div className="aii-q" aria-hidden="true" data-q="Kal 1 se 2 baje ke beech me kitne customers aaye the?">
                <span className="aii-qt" />
                <i className="aii-caret" />
              </div>
              {" "}
              <div className="aii-n" aria-hidden="true">
                <div className="kf-nh">
                  <i className="kf-ic">
                    <span className="ai-b" style={{"--c": "#FF6400"}}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                        <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                      </svg>
                    </span>
                  </i>
                  <div>
                    <p className="kf-meta">
                      <span>
                        Shop floor · Yesterday
                      </span>
                      <small>
                        1–2 PM
                      </small>
                    </p>
                    <p className="kf-ans">
                      14 customers came in
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="aii-desc">
              <h3>
                Ask the way you talk.
              </h3>
              {" "}
              <p>
                Speak or type in Hindi, English or both. alaro finds the exact moment in your shop’s footage, in seconds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
