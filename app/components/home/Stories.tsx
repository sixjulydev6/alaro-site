/* Stories from real life.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initStories from './behaviours/stories';

export function Stories() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initStories, 'Stories');
  return (
    <section ref={ref} className="v1x v1-stories" id="v1-stories" aria-labelledby="v1s-h">
      <div className="v1s-head">
        <h2 id="v1s-h">
          Stories from real life.
        </h2>
      </div>
      {" "}
      <div className="v1s-row" id="v1s-row">
        <figure className="st on st-vid">
          <SiteImage src="/images/st-ugc.jpg" alt="A woman at home talking about her Alaro Indoor Cam" loading="lazy" />
          <video className="st-v" playsInline loop muted preload="metadata" poster="/images/st-ugc.jpg" aria-label="A woman at home talking about her Alaro Indoor Cam">
            <source src="/videos/st-ugc.mp4" type="video/mp4" />
          </video>
          <button className="st-snd" type="button" aria-label="Turn sound on" aria-pressed="false">
            <svg className="i-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4z" />
              <path d="m22 9-6 6M16 9l6 6" />
            </svg>
            <svg className="i-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          </button>
          {" "}
          <figcaption>
            <b>
              Rahul Mahendar
            </b>
            <small>
              Little moments
            </small>
            <span>
              I was away when my buddy had one of those little moments I would normally miss. Alaro helped me feel a little closer.
            </span>
          </figcaption>
        </figure>
        {" "}
        <figure className="st">
          <SiteImage src="/images/s5-st-2.jpg" alt="A woman on the sofa with her curly-haired dog" loading="lazy" />
          <figcaption>
            <small>
              Pet parent
            </small>
          </figcaption>
        </figure>
        {" "}
        <figure className="st">
          <SiteImage src="/images/s5-st-3.jpg" alt="A woman relaxing at home with her golden retriever" loading="lazy" />
          <figcaption>
            <small>
              Furry family
            </small>
          </figcaption>
        </figure>
        {" "}
        <figure className="st">
          <SiteImage src="/images/s5-st-4.jpg" alt="A smiling grandfather at home" loading="lazy" />
          <figcaption>
            <small>
              Grandpa
            </small>
          </figcaption>
        </figure>
        {" "}
        <figure className="st">
          <SiteImage src="/images/s5-st-5.jpg" alt="A mother hugging her child on the sofa" loading="lazy" />
          <figcaption>
            <small>
              A mom’s moment
            </small>
          </figcaption>
        </figure>
        {" "}
        <button className="v1s-pp is-playing" type="button" aria-label="Pause stories">
          <svg className="i-pause" viewBox="0 0 24 24" fill="currentColor">
            <rect x="7" y="5" width="3.5" height="14" rx="1" />
            <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
          </svg>
          <svg className="i-play" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        </button>
      </div>
    </section>
  );
}
