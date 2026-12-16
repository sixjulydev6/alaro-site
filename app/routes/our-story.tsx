import type {Route} from './+types/our-story';
import {SITE} from '~/config/site';
import {PortedWholePage} from '~/components/site/PortedPage';
import {STORY_A} from '~/components/story/markup';
import {STORY_A_BEHAVIOURS} from '~/components/story/behaviours';
import styles from '~/styles/story.css?url';

const storyContent = STORY_A.replace(
  'Technology should feel natural to everyone.',
  'Technology should feel accessible to everyone.',
).replaceAll(
  'The hardware was there. The intelligence wasn’t. So we started Alaro to build the missing part: intelligence that knows an ordinary day from a moment that needs you, and answers when you ask.',
  "The hardware was there. The intelligence wasn't. So we started Alaro to build the missing part: intelligence that understands what's happening, and answers when you ask. Alaro learns your home or shop and can differ pets from people, and familiar faces from unfamiliar ones. So you stay updated on what your kids, pets and parents are up to, what your staff are doing, and whether a stranger is attempting something suspicious.",
).replaceAll(
  ' And we built it so your footage stays in India, encrypted, and seen only by the people you choose.',
  '',
).replace(
  '<h2 id="as-crew-h" class="as-crew-h"><span class="rv">Engineers and operators from IIT, BITS Pilani and NIT,</span> <span class="rv as-dim" style="--d:1">with experience at Adobe, Goldman Sachs, Credgenics, Cars24 and EY.</span></h2>',
  '<h2 id="as-crew-h" class="as-crew-h"><span class="rv">Engineers and operators from<br class="as-crew-break"> IIT, BITS Pilani and NIT,</span> <span class="rv as-dim" style="--d:1">with<br class="as-crew-break"> experience at Adobe, Goldman<br class="as-crew-break"> Sachs, Credgenics, Cars24 and EY.</span></h2>',
).replace(
  '<p class="as-k rv">Investors &amp; Advisors</p>',
  '<p class="as-k rv as-inv-label"><img src="/images/india-quotient.svg" alt="" aria-hidden="true">Investors &amp; Advisors</p>',
).replace(
  'Deepak Tomar</span><span class=\"as-inv-r\">CTO, Sustanium</span><span class=\"as-inv-t\">Advisor &amp; Investor</span></li>\n    </ul>',
  'Deepak Tomar</span><span class=\"as-inv-r\">CTO, Sustanium,<br>Ex-Pine labs</span><span class=\"as-inv-t\">Advisor &amp; Investor</span></li>\n        <li class=\"rv\"><span class=\"as-inv-th\" aria-hidden=\"true\"><img src=\"/images/pranav-verma.jpg\" alt=\"\" loading=\"lazy\" decoding=\"async\" width=\"480\" height=\"480\"></span><span class=\"as-inv-n\">Pranav Verma</span><span class=\"as-inv-r\">Founder &amp; CEO, Vantage Security</span><span class=\"as-inv-t\">Advisor &amp; Investor</span></li>\n    </ul>',
).replace(
  '/images/founders/shubham-sikka.jpg',
  '/images/founders/shubham-sikka.png',
).replace(
  'Founders’ experience',
  'Collective experience',
).replace(
  `<figure class="as-feed as-feed-still rv" id="as-feed" data-par=".04">
        <img class="on" src="/images/gap-door-night.webp" alt="Night-time security camera footage of a man standing at a front door, with the date and time stamped in the corner" decoding="async">
      </figure>
      <p class="as-p as-gap-p rv">For years, the camera in homes and shops has been generic hardware with one job: “just record.” Working out what happened is still your job.</p>`,
  `<div class="as-gap-compare">
        <div class="as-gap-card">
          <p class="as-gap-label">TRADITIONAL CAMERAS</p>
          <figure class="as-gap-shot">
            <img src="/images/traditional-camera-night.png" alt="Traditional security camera footage showing a person at a front door at night" decoding="async">
          </figure>
        </div>
        <div class="as-gap-card">
          <p class="as-gap-label as-gap-label-alaro">WITH ALARO</p>
          <figure class="as-feed as-feed-still as-gap-shot" id="as-feed" data-par=".04">
            <img class="on" src="/images/our-story-alaro-camera.png" alt="Night-time camera footage showing a person at the front door" decoding="async">
            <span class="as-feed-dim" aria-hidden="true"></span>
            <span class="as-feed-target" aria-hidden="true"></span>
            <span class="as-feed-note" role="status"><span class="as-feed-note-icon" aria-hidden="true">✦</span><span class="as-feed-note-copy"><small>Entrance <i>4:50 AM</i></small><span>An unfamiliar person wearing a white shirt and trouser was spotted at your entrance at 4:50 AM.</span></span></span>
          </figure>
        </div>
      </div>
      <p class="as-p as-gap-p rv">For years, the camera in homes and shops has been generic hardware with one job: “just record.” Working out what happened is still your job.</p>`,
);

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => {
  const title = `Our Story · ${SITE.name}`;
  const description = 'You can ask a machine almost anything now. Why can’t you ask your own home, shop or office? Intelligence that notices what matters.';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
  ];
};

export default function Page() {
  return <PortedWholePage cls="sto" mainClass="as" html={storyContent} behaviours={STORY_A_BEHAVIOURS} name="Our Story" />;
}
