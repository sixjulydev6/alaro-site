import {useLoaderData} from 'react-router';
import type {Route} from './+types/for-family';
import {SITE} from '~/config/site';
import {loadPortedPage} from '~/lib/load-ported-page';
import {PortedPage, type PortedContent} from '~/components/site/PortedPage';
import {V2Bar} from '~/components/site/PriceBars';
import {FAMILY_A, FAMILY_B} from '~/components/family/markup';
import {FAMILY_A_BEHAVIOURS, FAMILY_B_BEHAVIOURS} from '~/components/family/behaviours';
import styles from '~/styles/family.css?url';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => {
  const title = `For Family · ${SITE.name}`;
  const description = 'Closer to every little moment. Alaro Indoor Cam helps families stay close to everyday moments at home.';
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

function swapMarkupElements(markup: string, tag: string, firstMarker: string, secondMarker: string) {
  const firstStart = markup.lastIndexOf(`<${tag}`, markup.indexOf(firstMarker));
  const firstEnd = markup.indexOf(`</${tag}>`, firstStart) + tag.length + 3;
  const secondStart = markup.lastIndexOf(`<${tag}`, markup.indexOf(secondMarker));
  const secondEnd = markup.indexOf(`</${tag}>`, secondStart) + tag.length + 3;
  if (firstStart < 0 || firstEnd < tag.length + 3 || secondStart < firstEnd || secondEnd < tag.length + 3) {
    throw new Error(`Could not find ordered ${tag} elements to swap in Family page markup`);
  }
  return `${markup.slice(0, firstStart)}${markup.slice(secondStart, secondEnd)}${markup.slice(firstEnd, secondStart)}${markup.slice(firstStart, firstEnd)}${markup.slice(secondEnd)}`;
}

const FAMILY_PRIVACY_ITEMS = `
<li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="9" cy="5" rx="5" ry="2.5"/><path d="M4 5v10c0 1.7 2.2 3 5 3 1 0 1.9-.1 2.7-.4M4 10c0 1.7 2.2 3 5 3 1.3 0 2.4-.3 3.4-.7"/><path d="M17 13.5c1.7 0 3 1.3 3 3 0 2.2-3 5-3 5s-3-2.8-3-5c0-1.7 1.3-3 3-3Z"/><circle cx="17" cy="16.5" r=".5"/></svg></i><div><b>Data stored in India</b></div></li>
<li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></i><div><b>End-to-end encryption</b></div></li>
<li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.4-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.4 6.5-9.5 6.5S2.5 12 2.5 12Z"/><path d="M3 3l18 18"/></svg></i><div><b>One-tap privacy mode</b></div></li>
<li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3"/><path d="M3 19c.5-3.1 2.7-5 6-5 1.3 0 2.3.3 3.2.8M17 13l4 1.5v3.2c0 1.7-1.2 2.8-4 4.3-2.8-1.5-4-2.6-4-4.3v-3.2L17 13Z"/></svg></i><div><b>You control access</b></div></li>
`;

const FAMILY_A_CONTENT = swapMarkupElements(
  swapMarkupElements(FAMILY_A, 'button', '>Kids</button>', '>Elders</button>'),
  'article',
  'id="uc-kids"',
  'id="uc-care"',
)
  .replace('<b>Fort Builders</b><small>Last weekend</small>', '<b>The weekend crew</b><small>Last weekend</small>')
  .replace('<b>Naps with Bruno</b><small>Lazy Sundays</small>', '<b>Bruno, off duty</b><small>Lazy Sundays</small>')
  .replace('<b>Sunset Smiles</b><small>Last month</small>', '<b>Grins all round</b><small>Last month</small>')
  .replace('<b>Tea with Nani</b><small>Monsoon evenings</small>', '<b>Nani’s evening company</b><small>Monsoon evenings</small>')
  .replace(
    /<h2 id="ak2-title">[\s\S]*?<\/h2>/,
  '<h2 id="ak2-title">Ask in your native language.</h2><h2 class="ak2-subtitle">Alaro answers and takes you straight to the moment.</h2><p class="ak2-languages">हिंदी, English, मराठी, தமிழ், ಕನ್ನಡ, ગુજરાતી</p>',
  )
  .replace(/<p>Ask anything about home,[\s\S]*?<\/p>/, '')
  .replace(
    'Whether your dog is home alone or your cat is up to something, alaro helps you stay in the loop with meaningful, pet-specific updates.',
    'Alaro knows each pet by name and tells you when they’re barking non-stop, sleeping for hours or heading out an open door. If it hasn’t seen them for a while, you’ll hear about it, and you can call them through the app to check.',
  )
  .replace('Know when your pet is active or resting', 'Pet recognition: each pet, by name')
  .replace('Relevant alerts, without needless motion pings', 'Activity updates: barking, long naps, out the door')
  .replace(
    'Ask “Has Bruno eaten?” or “What has Bruno been up to?”',
    'Two-way audio: call them from wherever you are',
  )
  .replace('3:45 PM', '4:00 PM')
  .replace('Bruno has been resting since 2 PM', 'Bruno hasn’t been seen in the last 4 hours.')
  .replace('Hears the baby before you do.', 'You’ll hear the cry, even three rooms away.')
  .replace(
    'When crying doesn’t settle, alaro lets you know right away, even from another room.',
    'Alaro listens to the baby cry and lets you know instantly. So you can talk through the app to calm them down immediately.',
  )
  .replace('Cry alerts that skip the small fusses', 'Cry detection: from the baby crib to your phone')
  .replace('Soothe them with your voice', 'Two-way audio: soothe them with your voice')
  .replace('Night vision for the nursery', 'Night vision: a clear view of the cot after dark')
  .replace('<span>Nursery</span><small>2 min</small>', '<span>Baby room</span><small>2 min</small>')
  .replace('Help, the moment someone falls.', 'The moment someone falls, the right people know.')
  .replace(
    'If someone falls and doesn’t get up, alaro alerts you and your emergency contacts, with the clip.',
    'Alaro tells you about every fall, and messages your emergency contacts with the clip at the same time. So whoever’s closest can get there first.',
  )
  .replace('Fall alerts in seconds', 'Fall detection: any fall, with the clip attached')
  .replace('Emergency contacts told at once', 'Emergency contacts: told at the same moment as you')
  .replace('Talk to them through the camera', 'Two-way audio: check in through the camera')
  .replace(
    'Whether you’re at work or away from home, alaro helps you stay connected to your children and see what’s happening while they’re with their nanny.',
    'Alaro knows your children and the people who look after them by name. So instead of lots of small updates, you get one clear message: who’s home, who they’re with and what they’re doing.',
  )
  .replace(
    'Know when they’re home and what they’re up to',
    'Person recognition: each child and caregiver, by name',
  )
  .replace('See how they spend time with their nanny', 'Arrival updates: told when they’re home')
  .replace(
    'Ask alaro what happened through the day',
    'Ask Alaro: “What did they do after school?”',
  )
  .replace(
    'alaro knows family from strangers, even at night, and tells you when someone it doesn’t recognise turns up.',
    'Add the faces you know, and Alaro names them when they arrive. Anyone it hasn’t been introduced to, like a guest, a delivery person or someone with their face covered, comes through as an unfamiliar face.',
  )
  .replace('Family faces recognised', 'Face recognition: family, friends and helpers you add')
  .replace(
    'Unknown faces flagged at once',
    'Unfamiliar faces: guests, delivery people, even covered faces',
  )
  .replace('Clear night vision at the door', 'Night vision: the front door after dark')
  .replace('<span>Front door</span><small>Just now</small>', '<span>Front door · Recognised</span><small>6:15 PM</small>')
  .replace('Unknown face detected near the front door', 'Unfamiliar face detected at your front door.')
  .replace('More ways alaro<br>fits your day.', 'App features that do<br>the checking for you.')
  .replace('Small things that make staying close to home effortless.', '')
  .replace(
    'Every hour at home,<br>right in your pocket.',
    '11:30 PM looks as clear<br>as 11:30 AM.',
  )
  .replace(
    'From busy mornings to quiet nights, see home live from anywhere, day or night.',
    'With IR night vision, the live view stays sharp after the lights go out.',
  )
  .replace('Easy to Install Anywhere', 'Easy to Install<br>Anywhere')
  .replace(
    'Place Alaro on a table or shelf, mount it on a wall, or position it on the ceiling. Choose the setup that works naturally for your space.',
    'Put Alaro on a shelf, on a wall or on the ceiling, and take it along when you travel. Plug it in, scan the code in the app, and it’s ready.',
  )
  .replace(/(<div class="pv2">[\s\S]*?<ul>)[\s\S]*?(<\/ul>)/, `$1${FAMILY_PRIVACY_ITEMS}$2`);

const CONTENT: PortedContent = {cls: 'fam', name: 'For Family', a: FAMILY_A_CONTENT, b: FAMILY_B, aBehaviours: FAMILY_A_BEHAVIOURS, bBehaviours: FAMILY_B_BEHAVIOURS};

export default function Page() {
  const {product, faq} = useLoaderData<typeof loader>();
  return (
    <>
      <PortedPage content={CONTENT} product={product} faq={faq} buyLabel="Pre-order" bundleSelector />
      <V2Bar product={product} />
    </>
  );
}
