/* The hero: "meet alaro" in the room, the 3D camera that follows the cursor and talks, the hero film.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initHero from './behaviours/hero';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  useDomBehaviour(ref, initHero, 'Hero');
  return (
    <div ref={ref} className="hero-wrap">
      <section className="hero" id="hero" aria-label="Meet alaro">
        <div className="world" id="world">
          <SiteImage className="plate" alt="A sunlit living room: a walnut sideboard with a stone bowl and a rattan speaker, a tall plant and an orange throw on the sofa" src="/assets/inline/6c165cce20.webp" />
          {" "}
          <video className="plate hv-vid" id="hv-vid" muted playsInline webkit-playsinline="" loop preload="none" poster="/videos/hero-v1.webp" aria-label="A sunlit living room: a boy runs past the sideboard with a toy plane, then a ginger cat jumps up and knocks the bowl off">
            <source src="/videos/hero-v1.webm" type="video/webm" />
            <source src="/videos/hero-v1b.mp4" type="video/mp4" />
          </video>
          <canvas className="plate hv-cv" id="hv-cv" width="1920" height="1080" aria-hidden="true" />
          {" "}
          <div className="rings" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          {" "}
          <span className="see-ring" id="see-ring" aria-hidden="true" />
          {" "}
          <h1 className="title" id="title">
            <span className="w">
              meet
            </span>
            {" "}
            <span className="w">
              alaro
            </span>
          </h1>
          {" "}
          <span className="cam-ambient" aria-hidden="true" />
          {" "}
          <span className="cam-reflect" aria-hidden="true" />
          {" "}
          <span className="cam-contact" aria-hidden="true" />
          {" "}
          <div className="cam" id="cam" role="img" aria-label="The alaro home camera on the sideboard, turning to follow your cursor">
            <SiteImage className="cam-base" alt="" src="/assets/inline/b25953ac41.webp" />
            {" "}
            <div className="cam-head" id="cam-head">
              <SiteImage className="cam-face" alt="" src="/assets/inline/7dc782c523.webp" />
              {" "}
              <SiteImage className="cam-lens" id="cam-lens" alt="" src="/assets/inline/10b00f0cce.webp" />
              {" "}
              <span className="cam-sheen" id="cam-sheen" />
            </div>
            {" "}
            <canvas className="cam-3d" id="cam-3d" aria-hidden="true" />
          </div>
          {" "}
          <div className="hv-occ-w" aria-hidden="true">
            <canvas className="hv-occ" id="hv-occ" width="1920" height="1080" />
          </div>
        </div>
        {" "}
        <canvas className="hero-glow" id="hero-glow" aria-hidden="true" />
        {" "}
        <div className="talk" id="talk" aria-hidden="true">
          <div className="talk-bubble" id="talk-bubble">
            <span className="talk-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="talk-text" id="talk-text">
              <span className="ln" />
              <span className="ln" />
            </span>
          </div>
          <div className="talk-bubble talk-measure" id="talk-measure">
            <span className="talk-text" id="talk-measure-text">
              <span className="ln" />
              <span className="ln" />
            </span>
          </div>
        </div>
        {" "}
        <p className="sr-only" id="talk-sr" role="status" aria-live="polite" />
        {" "}
        <button className="pause talk-btn" id="talk-toggle" type="button" aria-pressed="true" aria-label="Let the camera talk">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
          </svg>
        </button>
        {" "}
        <button className="pause" id="hero-pause" type="button" aria-pressed="false" aria-label="Pause animation">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        </button>
      </section>
      {" "}
    </div>
  );
}
