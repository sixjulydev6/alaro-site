import type {Route} from './+types/our-story';
import {SITE} from '~/config/site';
import {PortedWholePage} from '~/components/site/PortedPage';
import {STORY_A} from '~/components/story/markup';
import {STORY_A_BEHAVIOURS} from '~/components/story/behaviours';
import styles from '~/styles/story.css?url';

const storyContent = STORY_A.replace(
  'Technology should feel natural to everyone.',
  'Technology should feel accessible to everyone.',
).replace(
  '<h2 id="as-crew-h" class="as-crew-h"><span class="rv">Engineers and operators from IIT, BITS Pilani and NIT,</span> <span class="rv as-dim" style="--d:1">with experience at Adobe, Goldman Sachs, Credgenics, Cars24 and EY.</span></h2>',
  '<h2 id="as-crew-h" class="as-crew-h"><span class="rv">Engineers and operators from<br class="as-crew-break"> IIT, BITS Pilani and NIT,</span> <span class="rv as-dim" style="--d:1">with<br class="as-crew-break"> experience at Adobe, Goldman<br class="as-crew-break"> Sachs, Credgenics, Cars24 and EY.</span></h2>',
).replace(
  '<p class="as-k rv">Investors &amp; Advisors</p>',
  '<p class="as-k rv as-inv-label"><img src="/images/india-quotient.svg" alt="" aria-hidden="true">Investors &amp; Advisors</p>',
).replace(
  'Deepak Tomar</span><span class=\"as-inv-r\">CTO, Sustanium</span><span class=\"as-inv-t\">Advisor &amp; Investor</span></li>\n    </ul>',
  'Deepak Tomar</span><span class=\"as-inv-r\">CTO, Sustanium</span><span class=\"as-inv-t\">Advisor &amp; Investor</span></li>\n        <li class=\"rv\"><span class=\"as-inv-th\" aria-hidden=\"true\"><img src=\"/images/as-inv-placeholder.svg\" alt=\"\" loading=\"lazy\" decoding=\"async\" width=\"480\" height=\"480\"></span><span class=\"as-inv-n\">Pranav Verma</span><span class=\"as-inv-r\">Founder &amp; CEO, Vantage Security</span><span class=\"as-inv-t\">Advisor &amp; Investor</span></li>\n    </ul>',
).replace(
  '/images/founders/shubham-sikka.jpg',
  '/images/founders/shubham-sikka.png',
).replace(
  'Founders’ experience',
  'Collective experience',
).replace(
  '</figure>\n      <p class="as-p as-gap-p rv">',
  '<span class="as-feed-dim" aria-hidden="true"></span>\n        <span class="as-feed-target" aria-hidden="true"></span>\n        <span class="as-feed-note" role="status"><span class="as-feed-note-icon" aria-hidden="true">✦</span><span class="as-feed-note-copy"><small>Entrance <i>4:50 AM</i></small><span>An unfamiliar person was spotted at your entrance.</span></span></span>\n      </figure>\n      <p class="as-p as-gap-p rv">',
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
