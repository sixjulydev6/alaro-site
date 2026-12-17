/* Every moment: the pinned, scroll-driven row of story cards.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initEveryMoment from './behaviours/every-moment';

export function EveryMoment() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initEveryMoment, 'EveryMoment');
  return (
    <section ref={ref} className="ak pre" id="every-moment" aria-labelledby="ak-title">
      <div className="ak-pin">
        <div className="ak-top">
          <h2 className="ak-title" id="ak-title">
            <span className="akt-1">
              Every moment,
              <br />
              one ask away.
            </span>
            <span className="akt-2">
              Watching over
              <br />
              the ones you love.
            </span>
          </h2>
          {" "}
          <div className="ak-nav">
            <span className="ak-count" aria-hidden="true">
              <b id="ak-n">
                01
              </b>
              {" / 06"}
            </span>
            <span className="ak-progress" aria-hidden="true">
              <i />
            </span>
            {" "}
            <button className="ak-arrow" id="ak-prev" aria-label="Previous feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
            </button>
            {" "}
            <button className="ak-arrow" id="ak-next" aria-label="Next feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
        {" "}
        <div className="ak-view" role="region" aria-roledescription="carousel" aria-label="Alaro app features">
          <ol className="ak-track" id="ak-track">
            <li className="ak-card k5 k5-mm" style={{"--i": "0"}} aria-roledescription="slide" aria-label="Memories">
              <div className="ak-vis" data-mm="pre">
                <p className="sr-only">
                  {"alaro gathers this week's moments: Family time, Story time, Papa and Mom, Priya with Lucy, Art hour and Golden hour. The Family time memory opens full screen and plays."}
                </p>
                {" "}
                <div className="mm-col" aria-hidden="true">
                  <figure className="mc mc-v" style={{"--d": "0"}}>
                    <SiteImage src="/videos/k5-family.jpg" alt="" loading="lazy" decoding="async" />
                    <i className="mc-play">
                      <svg viewBox="0 0 24 24">
                        <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6Z" />
                      </svg>
                    </i>
                    <figcaption className="mc-cap">
                      <b>
                        Pillow Fort
                      </b>
                      <small>
                        Saturday afternoon
                      </small>
                    </figcaption>
                  </figure>
                  {" "}
                  <figure className="mc mc-a" style={{"--d": "1"}}>
                    <SiteImage src="/images/k5-m1.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "68% 55%"}} />
                    <figcaption>
                      <b>
                        Bedtime Stories
                      </b>
                      <small>
                        Every night
                      </small>
                    </figcaption>
                  </figure>
                  {" "}
                  <figure className="mc mc-b" style={{"--d": "2"}}>
                    <SiteImage src="/images/k5-m2.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "58% 40%"}} />
                    <figcaption>
                      <b>
                        {"Papa & Mom"}
                      </b>
                      <small>
                        Over the years
                      </small>
                    </figcaption>
                  </figure>
                  {" "}
                  <figure className="mc mc-c" style={{"--d": "3"}}>
                    <SiteImage src="/images/k5-m4.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "55% 50%"}} />
                    <figcaption>
                      <b>
                        {"Priya & Lucy"}
                      </b>
                      <small>
                        Last summer
                      </small>
                    </figcaption>
                  </figure>
                  {" "}
                  <figure className="mc mc-d" style={{"--d": "4"}}>
                    <SiteImage src="/images/k5-m5.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "50% 55%"}} />
                    <figcaption>
                      <b>
                        Little Artists
                      </b>
                      <small>
                        Sunday afternoons
                      </small>
                    </figcaption>
                  </figure>
                  {" "}
                  <figure className="mc mc-e" style={{"--d": "5"}}>
                    <SiteImage src="/images/k5-s3.jpg" alt="" loading="lazy" decoding="async" style={{"objectPosition": "55% 70%"}} />
                    <figcaption>
                      <b>
                        Golden Hour
                      </b>
                      <small>
                        October 2026
                      </small>
                    </figcaption>
                  </figure>
                </div>
                {" "}
                <div className="mc-sv" aria-hidden="true">
                  <div className="mc-svhead">
                    <small>
                      <i>✦</i>
                      Last month
                    </small>
                    <b>Family moment</b>
                  </div>
                  <div className="mc-svbox">
                    <video muted playsInline preload="none" poster="/videos/k5-family.jpg">
                      <source src="/videos/k5-family.mp4" type="video/mp4" />
                    </video>
                    <div className="mc-prog">
                      <i>
                        <b />
                      </i>
                    </div>
                  </div>
                  <p className="mc-svcap">
                    <b>
                      Pillow Fort
                    </b>
                    <small>
                      Saturday afternoon
                    </small>
                  </p>
                </div>
                {" "}
                <i className="mm-cur" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5.5 3.2v15.6c0 .5.6.8 1 .4l3.7-3.6 2.4 5.6c.2.4.6.5 1 .4l2-.9c.4-.2.5-.6.4-1l-2.4-5.5h5.2c.5 0 .8-.6.4-1L6.5 2.8c-.4-.4-1-.1-1 .4Z" />
                  </svg>
                  <span className="mm-ring" />
                </i>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  The moment you’d have missed.
                </h3>
                <p>
                  Papa built with building blocks. Dadi told a story, the dog stole a sock. Everyone was in the room and nobody was holding a phone. Alaro automatically saves the best of it, so you’re not the one filming.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card k5 k5-face" style={{"--i": "1"}} aria-roledescription="slide" aria-label="Unknown faces">
              <div className="ak-vis" data-st="a">
                <p className="sr-only">
                  Night vision at the front door picks up someone Alaro doesn’t know, and an alert says: Someone Alaro doesn’t know is at the gate.
                </p>
                {" "}
                <video className="k5-i k5-a k5-v" muted loop playsInline preload="metadata" poster="/videos/k5-door.jpg" aria-hidden="true">
                  <source src="/videos/k5-door.mp4" type="video/mp4" />
                </video>
                {" "}
                <SiteImage className="k5-i k5-b" src="/images/k5-night-cam.jpg" alt="" loading="lazy" decoding="async" aria-hidden="true" />
                {" "}
                <span className="k5-rec" aria-hidden="true">
                  <i />
                  Night vision
                </span>
                {" "}
                <div className="k5-n is-warn" aria-hidden="true">
                  <i className="k5-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </i>
                  <div>
                    <p className="k5-meta">
                      <span>
                        Front door
                      </span>
                      <small>
                        11:20 PM
                      </small>
                    </p>
                    <p className="k5-ans">
                      Someone Alaro doesn’t know is at the
                      <br />
                      gate.
                    </p>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Someone’s at the gate. Do you know them?
                </h3>
                <p>
                  Alaro knows the faces you’ve added: family, the milkman, the neighbour’s son. When someone it doesn’t know stops at your gate after dark, you hear about it with a clear look at them. When it’s someone it does know, it just tells you who.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card k5 k5-fall" style={{"--i": "2"}} aria-roledescription="slide" aria-label="Fall detection">
              <div className="ak-vis" data-st="idle">
                <p className="sr-only">
                  An urgent alert on the phone: Papa may have fallen near the sofa and hasn’t got up. Rohan and Meera have been told. Opening it shows the clip.
                </p>
                {" "}
                <div className="k5-ph" aria-hidden="true">
                  <div className="k5-scr">
                    <SiteImage src="/images/k5-dunes.jpg" alt="" loading="lazy" decoding="async" />
                    <i className="k5-isl" />
                    {" "}
                    <div className="k5-bar">
                      <p className="k5-bh">
                        <b>
                          Urgent
                        </b>
                        <small>
                          4:12 PM
                          <i className="k5-chev" />
                        </small>
                      </p>
                      <p className="k5-bt">
                        <i className="k5-ic">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                            <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                          </svg>
                        </i>
                        Papa may have fallen near the sofa
                      </p>
                    </div>
                    {" "}
                    <div className="k5-exp">
                      <p className="k5-bh">
                        <b>
                          Urgent
                        </b>
                        <small>
                          4:12 PM
                          <i className="k5-chev up" />
                        </small>
                      </p>
                      <p className="k5-bt">
                        <i className="k5-ic">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                            <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                          </svg>
                        </i>
                        <span>
                          Papa may have fallen near the sofa and hasn’t got up. Rohan and Meera have been told.
                        </span>
                      </p>
                      <p className="k5-bs">
                        Tap to see live or talk to him.
                      </p>
                      <span className="k5-th">
                        <SiteImage src="/images/k5-fall.jpg" alt="" loading="lazy" decoding="async" />
                      </span>
                    </div>
                    {" "}
                    <div className="k5-full">
                      <SiteImage src="/images/k5-fall.jpg" alt="" loading="lazy" decoding="async" />
                      <span className="k5-cap">
                        Hallway · 4:12 PM
                      </span>
                      <i className="k5-play">
                        <svg viewBox="0 0 24 24">
                          <path d="M8.6 6.9v10.2c0 .95 1.03 1.54 1.85 1.06l8.4-5.1c.78-.47.78-1.6 0-2.07l-8.4-5.1c-.82-.49-1.85.1-1.85 1.01z" fill="#fff" />
                        </svg>
                      </i>
                    </div>
                  </div>
                </div>
                {" "}
                <i className="k5-tap" aria-hidden="true" />
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Know about a fall as it happens.
                </h3>
                <p>
                  Papa lives alone now. If he goes down and doesn’t get up, Alaro tells you and the people you’ve named and sends the clip, so whoever is closest can get there. You can talk to him through the camera meanwhile.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card k5 k5-cry" style={{"--i": "3"}} aria-roledescription="slide" aria-label="Cry detection">
              <div className="ak-vis" data-st="a">
                <p className="sr-only">
                  Mira cries in the nursery; the camera hears it and sends an alert at 11:42 AM: Mira has been crying for 2 minutes and hasn’t settled.
                </p>
                {" "}
                <SiteImage className="k5-i k5-a" src="/images/k5-cry.jpg" alt="" loading="lazy" decoding="async" aria-hidden="true" />
                {" "}
                <span className="k5-cr" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="k5-chip" aria-hidden="true">
                  <i className="k5-ic">
                    <svg viewBox="0 0 24 24">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </i>
                </span>
                {" "}
                <SiteImage className="k5-i k5-b" src="/images/k5-cry-cam.jpg" alt="" loading="lazy" decoding="async" aria-hidden="true" />
                {" "}
                <div className="k5-n " aria-hidden="true">
                  <i className="k5-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                      <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                    </svg>
                  </i>
                  <div>
                    <p className="k5-meta">
                      <span>
                        Nursery
                      </span>
                      <small>
                        11:42 AM
                      </small>
                    </p>
                    <p className="k5-ans">
                      Mira has been crying for 2 minutes and hasn’t settled.
                    </p>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  The cry you couldn’t hear.
                </h3>
                <p>
                  The mixer’s on, the door’s shut and the nursery is two rooms away. Alaro tells you when the crying isn’t settling on its own, so you go in because he needs you, not because you keep checking. Ordinary fussing doesn’t buzz your phone.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card k5 k5-story" style={{"--i": "4"}} aria-roledescription="slide" aria-label="Stories of the day">
              <div className="ak-vis" data-st="idle" data-n="0">
                <p className="sr-only">
                  The day’s moments as stories: Pillow fort, Nap with Bruno, Golden hour and Tea with Nani. Tapping one plays it full screen, then the next.
                </p>
                {" "}
                <div className="k5-tray" aria-hidden="true">
                  <p>
                    <i className="k5-ic">
                      <svg viewBox="0 0 24 24">
                        <path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff" />
                        <path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fillOpacity=".72" />
                      </svg>
                    </i>
                    Today’s stories
                    <small>
                      4 new
                    </small>
                  </p>
                  <div>
                    <span className="k5-st" style={{"--k": "0"}}>
                      <SiteImage src="/images/k5-s1.jpg" alt="" loading="lazy" decoding="async" />
                      <b>
                        Pillow fort
                      </b>
                    </span>
                    <span className="k5-st" style={{"--k": "1"}}>
                      <SiteImage src="/images/k5-s2.jpg" alt="" loading="lazy" decoding="async" />
                      <b>
                        Nap with Bruno
                      </b>
                    </span>
                    <span className="k5-st" style={{"--k": "2"}}>
                      <SiteImage src="/images/k5-s3.jpg" alt="" loading="lazy" decoding="async" />
                      <b>
                        Golden hour
                      </b>
                    </span>
                    <span className="k5-st" style={{"--k": "3"}}>
                      <SiteImage src="/images/k5-s4.jpg" alt="" loading="lazy" decoding="async" />
                      <b>
                        Tea with Nani
                      </b>
                    </span>
                  </div>
                </div>
                {" "}
                <div className="k5-sv" aria-hidden="true">
                  <div className="k5-prog">
                    <i>
                      <b />
                    </i>
                    <i>
                      <b />
                    </i>
                    <i>
                      <b />
                    </i>
                    <i>
                      <b />
                    </i>
                  </div>
                  <figure style={{"--k": "0"}}>
                    <SiteImage src="/images/k5-s1.jpg" alt="" loading="lazy" decoding="async" />
                    <video className="k5-sv-v" muted loop playsInline preload="metadata" poster="/videos/kids-play.jpg" aria-hidden="true">
                      <source src="/videos/kids-play.mp4" type="video/mp4" />
                    </video>
                    <figcaption>
                      <b>
                        Fort time, round two
                      </b>
                      <small>
                        Aarav and Mira · 3:10 PM
                      </small>
                    </figcaption>
                  </figure>
                  <figure style={{"--k": "1"}}>
                    <SiteImage src="/images/k5-s2.jpg" alt="" loading="lazy" decoding="async" />
                    <figcaption>
                      <b>
                        Nap with Bruno
                      </b>
                      <small>
                        Sleepy Paws · 4:05 PM
                      </small>
                    </figcaption>
                  </figure>
                  <figure style={{"--k": "2"}}>
                    <SiteImage src="/images/k5-s3.jpg" alt="" loading="lazy" decoding="async" />
                    <figcaption>
                      <b>
                        Golden hour at home
                      </b>
                      <small>
                        6:15 PM
                      </small>
                    </figcaption>
                  </figure>
                  <figure style={{"--k": "3"}}>
                    <SiteImage src="/images/k5-s4.jpg" alt="" loading="lazy" decoding="async" />
                    <figcaption>
                      <b>
                        An hour with Nani
                      </b>
                      <small>
                        5:30 PM
                      </small>
                    </figcaption>
                  </figure>
                </div>
                {" "}
                <i className="k5-tap" aria-hidden="true" />
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  24 hours, in a few stories.
                </h3>
                <p>
                  Alaro automatically turns each day into short stories, so you don’t scroll through the whole day. Tap one to watch, then tap on to the next.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card c-ask" style={{"--i": "0", "--bg": "#F6F3EF"}} aria-roledescription="slide" aria-label="1 of 6: Ask alaro">
              <div className="ak-vis">
                <div className="ask-panel" role="button" tabIndex={0} aria-label="Replay the Ask Alaro conversation">
                  <p className="sr-only">
                    You: Show me the moments that made me smile this week. alaro: On it. 3 video clips: Mon, 5.40 PM; Wed, 11.02 AM; Fri, 7.15 PM.
                  </p>
                  {" "}
                  <div className="fv v-chat" data-w="440" data-h="440" aria-hidden="true">
                    <div className="msg you">
                      <div className="bubble">
                        <p className="text">
                          Show me the moments that made me smile this week.
                        </p>
                      </div>
                      <span className="who">
                        You
                      </span>
                    </div>
                    {" "}
                    <div className="msg alaro">
                      <div className="bubble">
                        <span className="dots" hidden>
                          <i />
                          <i />
                          <i />
                        </span>
                        <p className="text">
                          On it
                        </p>
                      </div>
                      {" "}
                      <div className="clips">
                        <figure className="clip" data-dur="12">
                          <div className="clip-frame">
                            <SiteImage src="/assets/inline/d6e9020b90.jpg" alt="" style={{"objectPosition": "50% 50%", "transformOrigin": "50% 55%", "--z": "1.15", "--dx": "-3%", "--dy": "-2%", "--dur": "6.0s", "animationDelay": "0.0s"}} />
                            <span className="clip-time">
                              0:12
                            </span>
                            <span className="clip-bar">
                              <i />
                            </span>
                          </div>
                          <figcaption>
                            Mon, 5.40 PM
                          </figcaption>
                        </figure>
                        <figure className="clip" data-dur="8">
                          <div className="clip-frame">
                            <SiteImage src="/assets/inline/54ad0e1aa2.jpg" alt="" style={{"objectPosition": "50% 50%", "transformOrigin": "45% 40%", "--z": "1.1", "--dx": "2%", "--dy": "-3%", "--dur": "7.7s", "animationDelay": "-2.3s"}} />
                            <span className="clip-time">
                              0:08
                            </span>
                            <span className="clip-bar">
                              <i />
                            </span>
                          </div>
                          <figcaption>
                            Wed, 11.02 AM
                          </figcaption>
                        </figure>
                        <figure className="clip" data-dur="21">
                          <div className="clip-frame">
                            <SiteImage src="/assets/inline/ee4d599856.jpg" alt="" style={{"objectPosition": "50% 50%", "transformOrigin": "55% 50%", "--z": "1.05", "--dx": "-2%", "--dy": "2%", "--dur": "9.4s", "animationDelay": "-4.6s"}} />
                            <span className="clip-time">
                              0:21
                            </span>
                            <span className="clip-bar">
                              <i />
                            </span>
                          </div>
                          <figcaption>
                            Fri, 7.15 PM
                          </figcaption>
                        </figure>
                      </div>
                      <span className="who">
                        alaro
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Ask your alaro anything
                </h3>
                <p>
                  Ask about your footage in plain words, and alaro answers back with the clips attached.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card c-alert" style={{"--i": "1", "--vbg": "#FFEFB7", "--tbg": "#F5F5F7"}} aria-roledescription="slide" aria-label="2 of 6: Smart Descriptive Alerts">
              <div className="ak-vis">
                <div className="akc" data-st="play">
                  <p className="sr-only">
                    Example alaro alert: Living room, just now. Milo is playing with a cloth.
                  </p>
                  <video muted playsInline preload="metadata" src="/videos/pet-follow.mp4" aria-hidden="true" />
                  <div className="kn akc-n" aria-hidden="true">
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
                          Milo is playing with a cloth
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Alerts that say what happened
                </h3>
                <p>
                  Alerts that say who did what, instead of just “Motion detected”.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card c-mem" style={{"--i": "2", "--bg": "#FFEAF1"}} aria-roledescription="slide" aria-label="3 of 6: Memories">
              <div className="ak-vis">
                <div className="mem-panel">
                  <div className="fv v-mem" data-w="440" data-h="464">
                    <div className="mscr mrow" role="group" aria-label="Memory categories">
                      <button type="button" className="mcap" data-i="0" style={{"--c": "var(--pink)"}}>
                        <SiteImage src="/images/hm-10.jpg" alt="" style={{"objectPosition": "50% 32%"}} />
                        <b>
                          Little Hugs
                        </b>
                      </button>
                      <button type="button" className="mcap" data-i="1" style={{"--c": "var(--orange)"}}>
                        <SiteImage src="/images/hm-2.jpg" alt="" style={{"objectPosition": "50% 42%"}} />
                        <b>
                          {"Grandma & Me"}
                        </b>
                      </button>
                      <button type="button" className="mcap" data-i="2" style={{"--c": "var(--sun)"}}>
                        <SiteImage src="/assets/inline/89ec9de504.jpg" alt="" style={{"objectPosition": "45% 62%"}} />
                        <b>
                          Tiny Firsts
                        </b>
                      </button>
                      <button type="button" className="mcap" data-i="3" style={{"--c": "var(--mint)"}}>
                        <SiteImage src="/images/hm-5.jpg" alt="" style={{"objectPosition": "55% 55%"}} />
                        <b>
                          Playtime
                        </b>
                      </button>
                      <button type="button" className="mcap" data-i="4" style={{"--c": "var(--sky)"}}>
                        <SiteImage src="/images/hm-6.jpg" alt="" style={{"objectPosition": "58% 66%"}} />
                        <b>
                          Furry Friends
                        </b>
                      </button>
                      <button type="button" className="mcap" data-i="5" style={{"--c": "var(--red)"}}>
                        <SiteImage src="/images/hm-9.jpg" alt="" style={{"objectPosition": "50% 55%"}} />
                        <b>
                          Family Moments
                        </b>
                      </button>
                    </div>
                    {" "}
                    <div className="mshow" role="group" aria-label="Memories in this category">
                      <div className="mhero">
                        <SiteImage className="h0" alt="" />
                        <SiteImage className="h1" alt="" />
                        <span className="mtag">
                          <i />
                          <span />
                        </span>
                        <div className="mhcap">
                          <b />
                          <small />
                        </div>
                      </div>
                      {" "}
                      <div className="mthumbs" />
                      {" "}
                      <button type="button" className="mclose" aria-label="Back to all memories">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                      {" "}
                      <div className="macts">
                        <button type="button" className="mact mshare" aria-label="Share this memory">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 15V3M7 8l5-5 5 5" />
                            <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                          </svg>
                        </button>
                        <button type="button" className="mact msave" aria-label="Save this memory to your phone">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3v12M7 10l5 5 5-5" />
                            <path d="M5 20h14" />
                          </svg>
                        </button>
                      </div>
                      {" "}
                      <div className="mtoast" role="status" aria-live="polite">
                        <span className="ic">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="tx" />
                      </div>
                    </div>
                    {" "}
                    <div className="mrip" aria-hidden="true" />
                    {" "}
                    <svg className="mcur" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5.5 3.2v15.6l4.1-3.9 2.6 5.9 2.6-1.1-2.6-5.8h5.6z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                    {" "}
                    <div className="mlib" hidden>
                      <SiteImage data-k="hm-1" src="/images/hm-1.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-2" src="/images/hm-2.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-3" src="/images/hm-3.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-4" src="/images/hm-4.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-5" src="/images/hm-5.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-6" src="/images/hm-6.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-7" src="/images/hm-7.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-8" src="/images/hm-8.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-9" src="/images/hm-9.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-10" src="/images/hm-10.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-11" src="/images/hm-11.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hm-12" src="/images/hm-12.jpg" alt="" loading="lazy" />
                      <SiteImage data-k="hq-grandpa" src="/assets/inline/a7d3ce1848.jpg" alt="" />
                      <SiteImage data-k="hq-running" src="/assets/inline/2dd458c7d1.jpg" alt="" />
                      <SiteImage data-k="hq-sgrandpa" src="/assets/inline/73e09dac04.jpg" alt="" />
                      <SiteImage data-k="hq-faces" src="/assets/inline/1203d65c84.jpg" alt="" />
                      <SiteImage data-k="hq-jrmoment" src="/assets/inline/293b9c704d.jpg" alt="" />
                      <SiteImage data-k="hq-cwfamily" src="/assets/inline/317054b5ea.jpg" alt="" />
                      <SiteImage data-k="hq-nursery" src="/assets/inline/20647d5de2.jpg" alt="" />
                      <SiteImage data-k="hq-cat" src="/assets/inline/13ecf9758a.jpg" alt="" />
                      <SiteImage data-k="hq-dog" src="/assets/inline/227c8808ed.jpg" alt="" />
                      <SiteImage data-k="hq-sreading" src="/assets/inline/da1d4d154a.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Moments worth keeping
                </h3>
                <p>
                  alaro picks the laughs, first steps and hugs from your cameras and keeps them in one family album.
                </p>
              </div>
              {" "}
              <button type="button" className="mem-pp" aria-label="Play memories">
                <svg className="i-play" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <path d="M1 .9v12.2a.8.8 0 0 0 1.2.7l9.9-6.1a.8.8 0 0 0 0-1.4L2.2.2A.8.8 0 0 0 1 .9z" />
                </svg>
                <svg className="i-pause" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <rect x="1" y="0.5" width="3.6" height="13" rx="1.1" />
                  <rect x="7.4" y="0.5" width="3.6" height="13" rx="1.1" />
                </svg>
              </button>
            </li>
            {" "}
            <li className="ak-card c-face" style={{"--i": "3", "--bg": "#FEF7EA"}} aria-roledescription="slide" aria-label="4 of 6: Face Recognition">
              <div className="ak-vis">
                <div className="face-panel fk-panel">
                  <SiteImage className="fk-img" src="/assets/inline/b0783c473e.jpg" alt="A family at home: Mom, Dad, Myra, Rahul and Milo the dog in the living room, with the Alaro Indoor Cam on the sideboard" />
                  {" "}
                  <div className="fk-det" aria-hidden="true" style={{"--x": "157", "--y": "178", "--w": "130", "--h": "80"}}>
                    <i className="fk-k" />
                    <b className="fk-nm">
                      Mom
                    </b>
                    <span className="fk-sp">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19.4 8.6L18.3 8.1 17.7 8.0 16.8 7.9 16.4 7.7 16.1 7.2 16.0 6.3 15.9 5.6 15.4 4.6 15.1 4.1 14.6 3.6 14.0 3.2 13.4 2.9 12.7 2.8 12.0 2.7 11.3 2.8 10.6 2.9 10.0 3.2 9.4 3.6 8.9 4.1 8.6 4.6 11.1 10.1 12.0 9.2 13.9 11.1ZM4.6 15.4L5.7 15.9 6.3 16.0 7.2 16.1 7.6 16.3 7.9 16.8 8.0 17.7 8.1 18.4 8.6 19.4 8.9 19.9 9.4 20.4 10.0 20.8 10.6 21.1 11.3 21.2 12.0 21.3 12.7 21.2 13.4 21.1 14.0 20.8 14.6 20.4 15.1 19.9 15.4 19.4 12.9 13.9 12.0 14.8 10.1 12.9Z" fill="currentColor" />
                        <path d="M8.0 7.1L7.8 7.6 7.4 7.9 5.8 8.1 5.1 8.3 4.5 8.6 3.6 9.4 3.0 10.5 2.8 11.2 2.7 11.9 2.7 12.6 2.9 13.3 3.2 13.9 3.6 14.5 4.0 15.0 4.6 15.4 10.1 12.9 9.2 12.0 11.1 10.1 8.6 4.6 8.1 5.8ZM15.4 19.4L15.9 18.3 16.0 17.7 16.1 16.8 16.3 16.4 16.8 16.1 17.7 16.0 18.4 15.9 19.4 15.4 20.0 15.0 20.4 14.6 20.8 14.0 21.1 13.4 21.2 12.7 21.3 12.0 21.2 11.3 21.1 10.6 20.8 10.0 20.4 9.4 19.9 8.9 19.4 8.6 13.9 11.1 14.8 12.0 12.9 13.9Z" fill="currentColor" fillOpacity=".72" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Faces known
                </h3>
                <p>
                  alaro puts names to the people it sees at home, and tells you when someone it doesn’t recognise turns up.
                </p>
              </div>
            </li>
            {" "}
            <li className="ak-card c-day" style={{"--i": "4", "--vbg": "#76ADF9", "--tbg": "#F5F5F7"}} aria-roledescription="slide" aria-label="5 of 6: Day Recap Stories">
              <div className="ak-vis">
                <div className="day-panel">
                  <div className="fv v-day" data-w="480" data-h="480" data-stories={"[[\"Today\", [[\"hm-11\", \"50% 50%\", \"Home before dinner\", \"6:05 PM \\u00b7 Living Room\"], [\"hm-9\", \"50% 50%\", \"Chai in the kitchen\", \"7:10 PM \\u00b7 Kitchen\"], [\"hm-12\", \"50% 50%\", \"A video call with the kids\", \"8:30 PM \\u00b7 Living Room\"], [\"hq-sreading\", \"50% 50%\", \"Story time before bed\", \"9:00 PM \\u00b7 Bedroom\"]]], [\"Yesterday\", [[\"hq-grandpa\", \"45% 35%\", \"Up in Dadu\\u2019s arms\", \"11:02 AM \\u00b7 Hallway\"], [\"hm-3\", \"50% 50%\", \"An afternoon of reading\", \"3:40 PM \\u00b7 Reading nook\"], [\"hm-2\", \"50% 50%\", \"Stories with Nani\", \"4:10 PM \\u00b7 Living Room\"], [\"hm-4\", \"50% 50%\", \"Sun in the reading nook\", \"5:00 PM \\u00b7 Reading nook\"]]], [\"This week\", [[\"hm-6\", \"50% 50%\", \"Bruno\\u2019s lazy afternoon\", \"Mon \\u00b7 Living Room\"], [\"hm-1\", \"50% 50%\", \"Grooming day\", \"Wed \\u00b7 Living Room\"], [\"hm-7\", \"50% 50%\", \"Nap time in the sun\", \"Thu \\u00b7 Living Room\"], [\"hm-10\", \"50% 50%\", \"Cuddles with Luna\", \"Sat \\u00b7 Loft\"]]]]"}>
                    <div className="drip" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    {" "}
                    <div className="dphone">
                      <div className="dscr">
                        <div className="disl" aria-hidden="true" />
                        {" "}
                        <div className="dsb" aria-hidden="true">
                          <span>
                            6:35
                          </span>
                          <span className="sbr">
                            <span className="sbi">
                              <i />
                              <i />
                              <i />
                              <i />
                            </span>
                            <svg className="wifi" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 18.5a1.8 1.8 0 1 0 0 .01zM5.2 11.6a9.7 9.7 0 0 1 13.6 0l-1.6 1.7a7.4 7.4 0 0 0-10.4 0zM8.4 14.9a5.1 5.1 0 0 1 7.2 0l-1.7 1.6a2.7 2.7 0 0 0-3.8 0z" />
                            </svg>
                            <span className="bat">
                              75
                            </span>
                          </span>
                        </div>
                        {" "}
                        <div className="dhome">
                          <small className="dbrand">
                            ALARO
                          </small>
                          {" "}
                          <div className="dhd">
                            <b>
                              {"Shubham’s Home "}
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 9l6 6 6-6" />
                              </svg>
                            </b>
                            <span className="dbtns" aria-hidden="true">
                              <i>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M12 5v14M5 12h14" />
                                </svg>
                              </i>
                              <i>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="12" r="3" />
                                  <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
                                </svg>
                              </i>
                            </span>
                          </div>
                          {" "}
                          <div className="drow" role="group" aria-label="Stories">
                            <button type="button" className="dst" data-s="0" style={{"--n": "0"}} aria-label="Open Today’s story">
                              <SiteImage data-k="hm-11" src="/images/hm-11.jpg" alt="" style={{"objectPosition": "50% 50%"}} />
                              <span>
                                <i />
                                Today
                              </span>
                            </button>
                            <button type="button" className="dst ring" data-s="1" style={{"--n": "1"}} aria-label="Open Yesterday’s story">
                              <SiteImage data-k="hm-3" src="/images/hm-3.jpg" alt="" style={{"objectPosition": "50% 50%"}} />
                              <span>
                                Yesterday
                              </span>
                              <b className="rg" />
                            </button>
                            <button type="button" className="dst" data-s="2" style={{"--n": "2"}} aria-label="Open This week’s story">
                              <SiteImage data-k="hm-6" src="/images/hm-6.jpg" alt="" style={{"objectPosition": "50% 50%"}} />
                              <span>
                                This week
                              </span>
                            </button>
                          </div>
                          {" "}
                          <div className="dsec" aria-hidden="true">
                            <b>
                              Living Room
                            </b>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M9 6l6 6-6 6" />
                            </svg>
                          </div>
                          {" "}
                          <div className="dlive" aria-hidden="true">
                            <SiteImage src="/assets/inline/c6835cc491.jpg" alt="" />
                            <span className="live">
                              LIVE
                            </span>
                          </div>
                        </div>
                        {" "}
                        <div className="dview" role="dialog" aria-label="Story" aria-hidden="true">
                          <div className="dimgs">
                            <SiteImage className="v0" alt="" />
                            <SiteImage className="v1" alt="" />
                          </div>
                          {" "}
                          <div className="dbars" aria-hidden="true" />
                          {" "}
                          <button type="button" className="dprev" aria-label="Previous moment" />
                          <button type="button" className="dnext" aria-label="Next moment" />
                          {" "}
                          <button type="button" className="dclose" aria-label="Close the story">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                          </button>
                          {" "}
                          <div className="dcap" aria-live="polite">
                            <small className="dname" />
                            <b />
                            <span />
                          </div>
                        </div>
                      </div>
                    </div>
                    {" "}
                    <div className="dlib" hidden />
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Your day, retold
                </h3>
                <p>
                  Each day’s important moments, put together as short stories you can tap through.
                </p>
              </div>
              {" "}
              <button type="button" className="mem-pp day-pp" aria-label="Play a story">
                <svg className="i-play" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <path d="M1 .9v12.2a.8.8 0 0 0 1.2.7l9.9-6.1a.8.8 0 0 0 0-1.4L2.2.2A.8.8 0 0 0 1 .9z" />
                </svg>
                <svg className="i-pause" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <rect x="1" y="0.5" width="3.6" height="13" rx="1.1" />
                  <rect x="7.4" y="0.5" width="3.6" height="13" rx="1.1" />
                </svg>
              </button>
            </li>
            {" "}
            <li className="ak-card c-float" style={{"--i": "5", "--vbg": "#E6DCD3", "--tbg": "#E9FBF1"}} aria-roledescription="slide" aria-label="6 of 6: Float">
              <div className="ak-vis" aria-hidden="true">
                <div className="full">
                  <SiteImage data-k="ak-float-hand" src="/assets/inline/2befc68608.jpg" alt="" style={{"objectPosition": "50% 50%"}} />
                </div>
                <div className="pipw">
                  <span className="pipw-img">
                    <SiteImage src="/assets/inline/d3e5048b4d.jpg" alt="" />
                  </span>
                  <b>
                    Mumma is in the living room
                  </b>
                  <i className="pipw-live" />
                </div>
                <div className="fpips" aria-hidden="true">
                  <span className="fpip a">
                    <SiteImage alt="" src="/assets/inline/5f70a305f7.jpg" />
                  </span>
                  <SiteImage className="fcut" alt="" src="/assets/inline/a2d201e14f.png" />
                  <span className="fpip b">
                    <SiteImage alt="" src="/assets/inline/46a13a8aca.jpg" />
                  </span>
                </div>
                <div className="fsn" aria-hidden="true">
                  <div className="fp fp-a" style={{"--n": "0"}}>
                    <span className="fp-th">
                      <SiteImage data-from="hq-nursery" alt="" />
                      <i className="fp-play" />
                    </span>
                    <span className="fp-tx">
                      <b>
                        Ava woke up from her nap
                      </b>
                    </span>
                  </div>
                  {" "}
                  <div className="fp fp-b" style={{"--n": "1"}}>
                    <span className="fp-th">
                      <SiteImage data-from="hq-dog" alt="" />
                      <i className="fp-play" />
                    </span>
                    <span className="fp-tx">
                      <b>
                        Milo is waiting by the door
                      </b>
                    </span>
                  </div>
                  {" "}
                  <div className="fp fp-c" style={{"--n": "2"}}>
                    <span className="fp-th">
                      <SiteImage data-from="hq-kitchen" alt="" />
                    </span>
                    <span className="fp-tx">
                      <b>
                        The kitchen is live and all quiet
                      </b>
                    </span>
                  </div>
                </div>
              </div>
              {" "}
              <div className="ak-txt">
                <h3>
                  Keep watching, anywhere
                </h3>
                <p>
                  Keep a live camera playing in a small floating window while you use other apps.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
