/* Product hero (its film and canvas are driven by the page behaviour).
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {SiteImage} from '~/components/SiteImage';

export function ProductHero() {
  return (
    <section className="pp-hero" id="p-top">
      <SiteImage className="pp-hposter" id="pp-hposter" alt="" aria-hidden="true" />
      {" "}
      <video className="pp-hv" id="pp-hero-vid" data-pv="wp-sunset-tall" data-pos="50% 55%" muted playsInline preload="auto" aria-hidden="true" />
      {" "}
      <canvas className="pp-hc" id="pp-hero-cv" role="img" aria-label="The Alaro Indoor Cam, seen from a low angle against a sunset sky, with the heading: See what matters." />
      {" "}
      <h1 className="sr-only">
        See what matters.
      </h1>
      {" "}
      <div className="pp-hero-shade" aria-hidden="true" />
      {" "}
      <button className="pause pp-hpause" id="pp-hpause" type="button" aria-pressed="false" aria-label="Pause the film">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      </button>
    </section>
  );
}
