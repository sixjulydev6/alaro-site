/* Near section.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {SiteImage} from '~/components/SiteImage';

export function Near() {
  return (
    <section className="pp-near" id="p-near" aria-labelledby="pp-near-h">
      <div className="pn-in">
        <h2 id="pp-near-h">
          Made for every room,
          <br />
          and the walls outside.
        </h2>
        <div className="pn-ig">
          <figure className="pn-it pn-it-big">
            <SiteImage alt="Alaro Indoor Cam on a wooden sideboard in warm evening light, beside a lamp, books and a trailing plant" src="/fhp/in-table.jpg" style={{"objectPosition": "45% 68%"}} loading="lazy" decoding="async" />
            <figcaption>
              On a table or shelf
            </figcaption>
          </figure>
          {" "}
          <figure className="pn-it">
            <SiteImage alt="Alaro Indoor Cam mounted on a warm-lit wall near a doorway" src="/fhp/in-wall.jpg" style={{"objectPosition": "68% 45%"}} loading="lazy" decoding="async" />
            <figcaption>
              On a wall
            </figcaption>
          </figure>
          {" "}
          <figure className="pn-it">
            <SiteImage alt="Alaro Indoor Cam mounted on the ceiling in the corner of a warm-lit room" src="/fhp/in-ceiling.jpg" style={{"objectPosition": "66% 30%"}} loading="lazy" decoding="async" />
            <figcaption>
              On the ceiling
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
