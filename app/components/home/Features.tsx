/* Features: the flying film that settles into the bento grid.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {AutoplayVideo} from '~/components/AutoplayVideo';
import {BIMG, IMG} from './behaviours/assets';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initFeatures from './behaviours/features';

export function Features() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initFeatures, 'Features');
  return (
    <section ref={ref} id="features" aria-labelledby="ft-h">
      <div className="ft-fly" id="ft-fly" aria-label="The Alaro Indoor Cam at sunset">
        <div className="ft-fly-stage">
          <div className="ft-fly-out" aria-hidden="true">
            <h2>
              Small enough to forget.
              <br />
              Sharp enough to trust.
            </h2>
          </div>
          {" "}
          <figure className="ft-fly-box" id="ft-fly-box">
            <video muted loop playsInline autoPlay preload="auto" aria-hidden="true">
              <source src="/videos/alaro-sunset-wide.mp4" type="video/mp4" />
            </video>
            {" "}
            <SiteImage className="ft-fly-img" src="/images/ft-cam-orange.webp" alt="" aria-hidden="true" decoding="async" />
            {" "}
            <video className="ft-dnv" muted loop playsInline preload="none" poster="/videos/day-night-scrub.jpg" aria-hidden="true">
              <source src="/videos/day-night-scrub.mp4" type="video/mp4" />
            </video>
            {" "}
            <div className="ft-fly-title">
              <h2>
                Small enough to forget.
                <br />
                Sharp enough to trust.
              </h2>
            </div>
            {" "}
            <canvas className="ft-fly-cut" aria-hidden="true" />
            {" "}
            <figcaption>
              <span className="fly-line">
                Quietly there, at every hour of the day.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
      {" "}
      <div className="ft-body">
        <div className="bento bento-h" id="bento-h">
          <figure className="bt photo span2 f-fam">
            <SiteImage alt="A family relaxing together in a bright open-plan living room" src={IMG.wide} data-img="wide" style={{"objectPosition": "50% 45%"}} />
            <SiteImage className="dn-hand" src="/images/hold-hand.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="dn-ph" aria-hidden="true">
              <div className="dn-cyc" aria-hidden="true">
                <SiteImage src="/images/dn-1.jpg" alt="" loading="lazy" decoding="async" />
                <SiteImage src="/images/dn-2.jpg" alt="" loading="lazy" decoding="async" />
                <SiteImage src="/images/dn-3.jpg" alt="" loading="lazy" decoding="async" />
                <SiteImage src="/images/dn-4.jpg" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
            <figcaption>
              <b>
                Every room, in one view
              </b>
              <span>
                A wide lens takes in the whole space
              </span>
            </figcaption>
          </figure>
          {" "}
          <figure className="bt photo f-hide">
            <SiteImage alt="A family relaxing in a bright open-plan living room" src={IMG.wide} data-img="wide" style={{"objectPosition": "50% 45%"}} />
            <figcaption>
              Every room, in one view
            </figcaption>
          </figure>
          {" "}
          <figure className="bt vid blue f-tilt">
            <video className="vv2" muted loop playsInline preload="none" poster="/videos/sun-pantilt.jpg" data-pos="50% 62%" aria-label="The Alaro Indoor Cam panning round and tilting its head">
              <source src="/videos/sun-pantilt.mp4" type="video/mp4" />
            </video>
            <AutoplayVideo poster="/videos/hz-tilt.jpg" preload="metadata" threshold={0.15} rootMargin="80px 0px" aria-label="The Alaro Indoor Cam head tilting up and down" style={{objectPosition: "50% 70%"}} sources={[{src: "/videos/hz-tilt.mp4", type: "video/mp4"}, {src: "/videos/hz-tilt.webm", type: "video/webm"}]} />
            <SiteImage className="tbl-img" src="/images/ft-cam-table.jpg" alt="The Alaro Indoor Cam on a wooden table" loading="lazy" decoding="async" />
            <div className="tl-copy">
              <span className="tl-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
                </svg>
              </span>
              <h3>
                Watch from anywhere, without a break.
              </h3>
              <p>
                Keep your home live on your phone wherever you are, with no breaks, and set custom alerts for the rooms and the people that matter to you.
              </p>
            </div>
            <figcaption>
              <b>
                355° pan, 75° tilt
              </b>
              <span>
                Turns and looks all around the room
              </span>
            </figcaption>
          </figure>
          {" "}
          <figure className="bt photo span2 f-hide">
            <SiteImage alt="A close-up cuddle on the sofa" src={IMG.close} data-img="close" style={{"objectPosition": "55% 45%"}} />
            <figcaption>
              Clearer in every light
            </figcaption>
          </figure>
          {" "}
          <figure className="bt vid f-hide">
            <AutoplayVideo poster="/videos/ss-panin.jpg" preload="metadata" threshold={0.15} rootMargin="80px 0px" aria-label="The Alaro Indoor Cam turning to face you, lens first" sources={[{src: "/videos/ss-panin.mp4", type: "video/mp4"}, {src: "/videos/ss-panin.webm", type: "video/webm"}]} />
            <figcaption>
              <b>
                Sharp lens
              </b>
              <span>
                4MP in 2K, with a wide view
              </span>
            </figcaption>
          </figure>
          {" "}
          <figure className="bt bcam f-wifi">
            <div className="fstage" aria-hidden="true">
              <SiteImage src="/images/ft-wifi.webp" alt="" decoding="async" loading="lazy" />
              <span className="wf2">
                <i />
                <i />
                <i />
              </span>
            </div>
            <SiteImage alt="The Alaro Indoor Cam with arcs of light above it" src={BIMG.BCAM1} data-wifi-img="" style={{"objectPosition": "50% 22%"}} />
            <span className="wf-arcs" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <figcaption>
              <b>
                Dual-band Wi-Fi
              </b>
              <span>
                Works on 2.4GHz and 5GHz
              </span>
            </figcaption>
          </figure>
          {" "}
          <figure className="bt vid charcoal f-audio">
            <div className="fstage" aria-hidden="true">
              <SiteImage src="/images/ft-audio.webp" alt="" decoding="async" loading="lazy" />
              <span className="rp spk">
                <i />
                <i />
                <i />
              </span>
              <span className="rp mic">
                <i />
                <i />
              </span>
            </div>
            <AutoplayVideo poster="/videos/ch-speaker.jpg" preload="metadata" threshold={0.15} rootMargin="80px 0px" aria-label="The Alaro Indoor Cam turning to show its speaker side" sources={[{src: "/videos/ch-speaker.mp4", type: "video/mp4"}, {src: "/videos/ch-speaker.webm", type: "video/webm"}]} />
            <figcaption>
              <b>
                Two-way audio
              </b>
              <span>
                Talk back from your phone
              </span>
            </figcaption>
          </figure>
          {" "}
          <figure className="bt vid blue f-wall">
            <video className="vv2" muted loop playsInline preload="none" poster="/videos/sun-wall.jpg" data-pos="50% 55%" aria-hidden="true">
              <source src="/videos/sun-wall.mp4" type="video/mp4" />
            </video>
            <AutoplayVideo poster="/videos/hz-wall.jpg" preload="metadata" threshold={0.15} rootMargin="80px 0px" aria-label="The Alaro Indoor Cam fixed to a wall" style={{objectPosition: "50% 52%"}} sources={[{src: "/videos/hz-wall.mp4", type: "video/mp4"}, {src: "/videos/hz-wall.webm", type: "video/webm"}]} />
            <figcaption>
              <b>
                Wall mount
              </b>
              <span>
                Fixes flat to the wall
              </span>
            </figcaption>
          </figure>
          {" "}
          <figure className="bt photo f-hide">
            <SiteImage alt="A grandfather lifting his laughing granddaughter" src={IMG.grandpa} data-img="grandpa" style={{"objectPosition": "45% 30%"}} />
            <figcaption>
              Recognises the people you love
            </figcaption>
          </figure>
        </div>
        {" "}
      </div>
    </section>
  );
}
