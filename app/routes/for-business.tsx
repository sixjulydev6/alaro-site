import {useLoaderData} from 'react-router';
import type {Route} from './+types/for-business';
import {SITE} from '~/config/site';
import {loadPortedPage} from '~/lib/load-ported-page';
import {PortedPage, type PortedContent} from '~/components/site/PortedPage';
import {PRIVACY_ITEMS} from '~/components/site/privacy-items';
import {V2Bar} from '~/components/site/PriceBars';
import {Plans} from '~/components/product/Plans';
import {BUSINESS_A, BUSINESS_B} from '~/components/business/markup';
import {BUSINESS_A_BEHAVIOURS, BUSINESS_B_BEHAVIOURS} from '~/components/business/behaviours';
import styles from '~/styles/business.css?url';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => {
  const title = `For Business · ${SITE.name}`;
  const description = 'Alaro is an intelligent camera experience that helps businesses stay connected to their spaces and the moments that matter.';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
  ];
};

export async function loader({context, request}: Route.LoaderArgs) {
  return loadPortedPage(context, request);
}

function moveSectionAfter(html: string, movingId: string, anchorId: string) {
  const sectionBounds = (id: string) => {
    const start = html.indexOf(`id="${id}"`);
    const sectionStart = start < 0 ? -1 : html.lastIndexOf('<section', start);
    const openingEnd = sectionStart < 0 ? -1 : html.indexOf('>', start);
    const closingStart = openingEnd < 0 ? -1 : html.indexOf('</section>', openingEnd);

    if (sectionStart < 0 || openingEnd < 0 || closingStart < 0) {
      throw new Error(`Could not find complete section "${id}" in For Business page markup.`);
    }

    return {start: sectionStart, end: closingStart + '</section>'.length};
  };

  const moving = sectionBounds(movingId);
  const anchor = sectionBounds(anchorId);

  if (moving.start > anchor.start) {
    throw new Error(`Section "${movingId}" must appear before "${anchorId}" to be moved after it.`);
  }

  return (
    html.slice(0, moving.start) +
    html.slice(moving.end, anchor.start) +
    html.slice(anchor.start, anchor.end) +
    '\n\n\n\n' +
    html.slice(moving.start, moving.end) +
    html.slice(anchor.end)
  );
}

const businessContent = moveSectionAfter(BUSINESS_A
  .replace('<h2 id="uc-title">Made for the way<br>your shop runs.</h2>', '<h2 id="uc-title">Run your business<br>smarter and safer</h2>')
  .replace('<p>Four ways alaro keeps watch for you, so you can step away from the counter.</p>', '')
  .replace('<h2 id="mf-title">More ways alaro<br>fits your day.</h2>', '<h2 id="mf-title">Running your business,<br>now even easier.</h2>')
  .replace('<p>Small things that make keeping an eye on your shop effortless.</p>', '<p>Smart app features that make it easy to keep a watch in your absence.</p>')
  .replace('<h3>Track who’s on time, and who isn’t.</h3>', '<h3>Track your staff’s<br>attendance.</h3>')
  .replace(
    '<p>Alaro knows your staff by face and notes the time each person walks in. No need for a register to fill or take updates on call.</p>',
    '<p>Alaro knows your staff by face and notes the time each person walks in. No register to fill, no calls to check. You’ll see who’s on time, and who isn’t.</p>',
  )
  .replace('<h3>Personal updates on your customers.</h3>', '<h3>Your regular customer walks in, and you know.</h3>')
  .replace(
    '<p>Set up your regular customers once, and alaro sends you personal updates about them, from the moment they walk in.</p>',
    '<p>Save your regular customers once. Each time they visit, Alaro lets you know, along with when they last came by.</p>',
  )
  .replace('Save a customer straight from any clip', 'Save from a clip: add a customer from any clip')
  .replace('Notes and tags for each customer', 'Notes and tags: keep your own notes on each customer')
  .replace('An update each time they visit', 'Visit updates: a message every time they come in')
  .replace('<h3>An alarm the moment it matters.</h3>', '<h3>Shop closed.<br>Night alarm on.</h3>')
  .replace(
    '<p>After closing, alaro keeps watch and rings an alarm on your phone if anyone enters the shop.</p>',
    '<p>Set your closing time once. If someone unknown comes in after that, your phone rings loud, with the clip.</p>',
  )
  .replace('Set your closing hours once', 'Closing hours: set once')
  .replace('A loud alarm on your phone', 'Phone alarm: loud enough to wake you')
  .replace('The clip of the moment, instantly', 'Clip: see what happened, right there')
  .replace('Shop · after hours · 2:14 AM', 'After hours · 2:14 AM')
  .replace('Urgent WhatsApp alert sent too', 'A WhatsApp message goes out too.')
  .replace(
    '<p>Add anyone to your blocklist, and alaro alerts you as soon as they step into the store.</p>',
    '<p>Find them in a clip, tap their face and add them to your blocklist. If they come back, you’ll know.</p>',
  )
  .replace('Add a person straight from any clip', 'Add from a clip: one tap to add them')
  .replace('An instant alert when they enter', 'Entry update: as soon as they walk in')
  .replace('The list stays private to you', 'Private list: only you see it')
  .replace('Blocklist alert · Shop door', 'Blocklist · Shop door')
  .replace('data-face=".382,.345,.06"', 'data-face=".18,.38,.06"')
  .replace(
    'Easily Install Anywhere',
    '<span class="in-title-desktop">Easily Install<br>Anywhere</span><span class="in-title-mobile">Easily Install Anywhere</span>',
  )
  .replace(
    'Every hour of your shop, <br>right in your pocket.',
    '11:30 PM looks as clear<br>as 11:30 AM.',
  )
  .replace(
    'From the morning rush to the last customer and the quiet hours after, see your shop live from anywhere, day or night.',
    'With IR night vision, the live view stays sharp after the lights go out.',
  )
  .replace(/(<div class="pv2">[\s\S]*?<ul>)[\s\S]*?(<\/ul>)/, `$1${PRIVACY_ITEMS}$2`), 'day-view', 'more');

const CONTENT: PortedContent = {cls: 'biz', name: 'For Business', a: businessContent, b: BUSINESS_B, aBehaviours: BUSINESS_A_BEHAVIOURS, bBehaviours: BUSINESS_B_BEHAVIOURS};

export default function Page() {
  const {product, faq} = useLoaderData<typeof loader>();
  return (
    <>
      <PortedPage content={CONTENT} product={product} faq={faq} buyLabel="Pre-order" bundleSelector />
      <Plans variant="business" />
      <V2Bar product={product} showAtTopAfterScroll />
    </>
  );
}
