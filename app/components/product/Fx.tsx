/* Features on film, driven by scroll.
   Markup ported from the static site (index.html); the original vanilla JS runs from ./behaviours via useDomBehaviour. */
import {useRef} from 'react';
import {SiteImage} from '~/components/SiteImage';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initFx, {initCartFx} from './behaviours/fx';

export function Fx({manual = false}: {manual?: boolean} = {}) {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, manual ? initCartFx : initFx, 'Fx');
  return (
    <section ref={ref} className="pp-fx" id="p-fx" aria-labelledby="pp-fx-h">
      <div className="fx-in">
        <div className="fx-media" id="fx-media">
          <video className="fx-v on" data-k="design" muted playsInline preload="auto" poster="/videos/fx-design.jpg" src="/videos/fx-design.mp4" aria-hidden="true" />
          {" "}
          <video className="fx-v" data-k="res" muted playsInline preload="metadata" poster="/videos/fx-res2.jpg" src="/videos/fx-res2.mp4" aria-hidden="true" />
          {" "}
          <video className="fx-v" data-k="wifi" muted playsInline preload="metadata" poster="/videos/fx-wifi.jpg" src="/videos/fx-wifi.mp4" aria-hidden="true" />
          {" "}
          <video className="fx-v" data-k="pan" muted playsInline preload="metadata" poster="/videos/fx-pan.jpg" src="/videos/fx-pan.mp4" aria-hidden="true" />
          {" "}
          <video className="fx-v" data-k="table" muted playsInline preload="metadata" poster="/videos/fx-table.jpg" src="/videos/fx-table.mp4" aria-hidden="true" />
          {" "}
          <video className="fx-v" data-k="wall" muted playsInline preload="metadata" poster="/videos/fx-wall.jpg" src="/videos/fx-wall.mp4" aria-hidden="true" />
          {" "}
          <SiteImage className="fx-v" data-k="audio" data-dur="5" src="/videos/fx-audio-end.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          {" "}
          <div className="fx-o fx-o-design" aria-hidden="true">
            <i className="fx-sheen" />
            {" "}
            <span className="fx-tag" style={{"--x": "80%", "--y": "24%", "--d": ".6s"}}>
              Soft matte finish
            </span>
            {" "}
            <span className="fx-tag" style={{"--x": "80%", "--y": "74%", "--d": "1.1s"}}>
              Rounded, compact base
            </span>
          </div>
          {" "}
          <div className="fx-o fx-o-res" aria-hidden="true">
            <div className="fx-specs">
              <p className="fx-spec" style={{"--d": ".9s"}}>
                <b>
                  2K
                </b>
                <span>
                  Resolution
                  <br />
                  <small>
                    2560 × 1440
                  </small>
                </span>
              </p>
              {" "}
              <p className="fx-spec" style={{"--d": "1.15s"}}>
                <b>
                  4MP
                </b>
                <span>
                  Image sensor
                  <br />
                  <small>
                    Sharp, true detail
                  </small>
                </span>
              </p>
            </div>
          </div>
          {" "}
          <div className="fx-o fx-o-wifi" aria-hidden="true">
            <svg className="fx-wf" viewBox="0 0 120 92" style={{"--x": "52%", "--y": "10.5%"}}>
              <path className="a3" d="M13.33 37.33A66 66 0 0 1 106.67 37.33" />
              <path className="a2" d="M28.89 52.89A44 44 0 0 1 91.11 52.89" />
              <path className="a1" d="M44.44 68.44A22 22 0 0 1 75.56 68.44" />
              <circle className="a0" cx="60" cy="84" r="6" />
            </svg>
            {" "}
            <div className="fx-dual">
              <p>
                Wi-Fi
              </p>
              <span className="fx-seg fx-one">
                <i />
                <b>
                  2.4 GHz
                </b>
              </span>
            </div>
          </div>
          {" "}
          <div className="fx-o fx-o-pan" aria-hidden="true">
            <svg className="fx-orbit" viewBox="0 0 1000 1000" preserveAspectRatio="none">
              <path d="M760 770 A240 46 0 0 1 280 770" />
              {" "}
              <path d="M280 770 A240 46 0 0 1 385 732" />
              {" "}
              <path d="M680 735.7 A240 46 0 0 1 760 770" />
              {" "}
              <path className="fx-tilt" d="M724 220 A260 260 0 0 1 724 550" />
            </svg>
            {" "}
            <i className="fx-dot fx-dot-pan" />
            <i className="fx-dot fx-dot-tilt" />
            {" "}
            <span className="fx-tag fx-num" style={{"--x": "20%", "--y": "86%", "--d": ".4s"}}>
              <b data-to="355">
                0
              </b>
              ° pan
            </span>
            {" "}
            <span className="fx-tag fx-num" style={{"--x": "84%", "--y": "38%", "--d": ".8s"}}>
              <b data-to="75">
                0
              </b>
              ° tilt
            </span>
            {" "}
            <span className="fx-tag fx-num" style={{"--x": "16%", "--y": "22%", "--d": "1.2s"}}>
              ~
              <b data-to="110">
                0
              </b>
              ° view
            </span>
          </div>
          {" "}
          <div className="fx-o fx-o-mount" aria-hidden="true">
            <i className="fx-surface" />
            {" "}
            <span className="fx-tag fx-m1" style={{"--x": "78%", "--y": "80%"}}>
              Night vision
            </span>
            {" "}
            <span className="fx-tag fx-m2" style={{"--x": "78%", "--y": "22%"}}>
              Up on the wall
            </span>
          </div>
          {" "}
          <div className="fx-o fx-o-audio" aria-hidden="true">
            <i className="fx-rip" style={{"--x": "45%", "--y": "36%"}}>
              <i />
              <i />
              <i />
            </i>
            {" "}
            <span className="fx-talk">
              <i className="fx-mic">
                <svg viewBox="0 0 24 24">
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                </svg>
              </i>
              <span className="fx-wave">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="fx-say">
                “I’m on my way, beta”
              </span>
            </span>
          </div>
        </div>
        {" "}
        <div className="fx-side">
          <p className="pp-eye">
            Features
          </p>
          {" "}
          <h2 id="pp-fx-h">
            Small camera.
            <br />
            Big on detail.
          </h2>
          {" "}
          <ol className="fx-list" id="fx-list">
            <li className="on" data-v="design">
              <button type="button">
                <h3>
                  A new-age design
                </h3>
                <p>
                  A premium look and feel. Soft, rounded and made to sit well in the room, unlike the usual generic shapes.
                </p>
                <i className="fx-bar">
                  <i />
                </i>
              </button>
            </li>
            {" "}
            <li data-v="res">
              <button type="button">
                <h3>
                  4MP in 2K
                </h3>
                <p>
                  Four megapixels at 2K resolution. Sharp enough to zoom in on the little details.
                </p>
                <i className="fx-bar">
                  <i />
                </i>
              </button>
            </li>
            {" "}
            <li data-v="wifi">
              <button type="button">
                <h3>
                  Wi-Fi
                </h3>
                <p>
                  Works on the 2.4 GHz Wi-Fi band for reliable wireless connectivity.
                </p>
                <i className="fx-bar">
                  <i />
                </i>
              </button>
            </li>
            {" "}
            <li data-v="pan">
              <button type="button">
                <h3>
                  355° pan, 75° tilt
                </h3>
                <p>
                  Around 110° field of view, with auto track that turns to follow people and pets across the room.
                </p>
                <i className="fx-bar">
                  <i />
                </i>
              </button>
            </li>
            {" "}
            <li data-v="table,wall">
              <button type="button">
                <h3>
                  IR Night Vision
                </h3>
                <p>
                  Infrared night vision keeps a clear picture in low light and total darkness, so you can see what’s happening around the clock.
                </p>
                <i className="fx-bar">
                  <i />
                </i>
              </button>
            </li>
            {" "}
            <li data-v="audio">
              <button type="button">
                <h3>
                  Two-way audio
                </h3>
                <p>
                  Hear what’s happening, and talk back from your phone.
                </p>
                <i className="fx-bar">
                  <i />
                </i>
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
