import {useLoaderData} from 'react-router';
import type {Route} from './+types/for-family';
import {SITE} from '~/config/site';
import {loadPortedPage} from '~/lib/load-ported-page';
import {PortedPage, type PortedContent} from '~/components/site/PortedPage';
import {PRIVACY_ITEMS} from '~/components/site/privacy-items';
import {V2Bar} from '~/components/site/PriceBars';
import {Plans} from '~/components/product/Plans';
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

const FAMILY_A_CONTENT = swapMarkupElements(
  swapMarkupElements(FAMILY_A, 'button', '>Kids</button>', '>Elders</button>'),
  'article',
  'id="uc-kids"',
  'id="uc-care"',
)
  .replace(
    '<div class="uc-ask" data-st="talk">',
    '<div class="uc-ask" data-st="talk"><span class="ua-tag" aria-hidden="true"><i></i>Living room · 9:00 PM</span><div class="ua-res" aria-hidden="true"><div class="ua-think"><i class="ua-tic"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="9"/><path d="M12.4424 6.10327C12.8174 9.16577 15.3174 11.6658 18.3799 12.0408C15.3174 12.4158 12.8174 14.9158 12.4424 17.9783C12.0674 14.9158 9.56738 12.4158 6.50488 12.0408C9.56738 11.6658 12.0674 9.16577 12.4424 6.10327Z" fill="#fff"/></svg></i><p>Finding the moment…</p></div><div class="ua-card"><div class="ua-nh"><i class="ua-ic"><span class="ua-aib"><svg viewBox="0 0 24 24"><path d="M12.4424 6.10327C12.8174 9.16577 15.3174 11.6658 18.3799 12.0408C15.3174 12.4158 12.8174 14.9158 12.4424 17.9783C12.0674 14.9158 9.56738 12.4158 6.50488 12.0408C9.56738 11.6658 12.0674 9.16577 12.4424 6.10327Z" fill="#fff"/></svg></span></i><div><p class="ua-meta"><span>Living room</span><small>9:00 PM</small></p><p class="ua-ans">Yes, Kabir finished his milk at 9:00 PM and is now playing with building blocks.</p></div></div><div class="ua-ths"><span class="ua-th"><img src="/videos/kid-night.jpg" alt="" decoding="async"><small>9:00 PM</small></span></div></div></div><i class="ua-cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5.5 3.2v15.6c0 .5.6.8 1 .4l3.7-3.6 2.4 5.6c.2.4.6.5 1 .4l2-.9c.4-.2.5-.6.4-1l-2.4-5.5h5.2c.5 0 .8-.6.4-1L6.5 2.8c-.4-.4-1-.1-1 .4Z"/></svg></i>',
  )
  .replace('<b>Fort Builders</b><small>Last weekend</small>', '<b>The weekend crew</b><small>Last weekend</small>')
  .replace('<b>Naps with Bruno</b><small>Lazy Sundays</small>', '<b>Bruno, off duty</b><small>Lazy Sundays</small>')
  .replace('<b>Sunset Smiles</b><small>Last month</small>', '<b>Grins all round</b><small>Last month</small>')
  .replace('<b>Tea with Nani</b><small>Monsoon evenings</small>', '<b>Nani’s evening company</b><small>Monsoon evenings</small>')
  .replace('alaro keeps the laughs, firsts and get-togethers, ready to look back on or share.', 'Alaro gathers your family’s moments into albums and brings old memories back when it’s their turn to shine.')
  .replace('Each day’s key moments as short stories you can tap through.', 'Alaro picks out the key moments of your day, so you don’t scrub 24 hours of footage.')
  .replace(
    /<h2 id="ak2-title">[\s\S]*?<\/h2>/,
  '<h2 id="ak2-title">Ask in your native language.</h2><h2 class="ak2-subtitle">Alaro answers and takes you straight to the moment.</h2><p class="ak2-languages">हिंदी, English, मराठी, தமிழ், ಕನ್ನಡ, ગુજરાતી</p>',
  )
  .replace(/<p>Ask anything about home,[\s\S]*?<\/p>/, '')
  .replace('Is Kabir still up?', 'Did Kabir have his milk? What is he up to?')
  .replace('Kabir’s room', 'Living room')
  .replace('10:42 PM', '9:00 PM')
  .replace('Still up, building with his blocks', 'Yes, Kabir finished his milk at 9:00 PM and is now playing with building blocks.')
  .replace('A mother asks the alaro app at night: Did Kabir have his milk? What is he up to? alaro shows Kabir in his room, still up and building with his blocks.', 'A mother asks Alaro: Did Kabir have his milk? What is he up to? Alaro shows that Kabir finished his milk at 9:00 PM and is now playing with building blocks in the living room.')
  .replace(
    'Whether your dog is home alone or your cat is up to something, alaro helps you stay in the loop with meaningful, pet-specific updates.',
    'Alaro knows each pet by name and tells you when they’re barking non-stop, sleeping for hours or heading out an open door. If it hasn’t seen them for a while, you’ll hear about it, and you can call them through the app to check.',
  )
  .replace('Know when your pet is active or resting', 'Pet recognition: each pet, by name and face')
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
  .replace(/(<div class="pv2">[\s\S]*?<ul>)[\s\S]*?(<\/ul>)/, `$1${PRIVACY_ITEMS}$2`);

const CONTENT: PortedContent = {cls: 'fam', name: 'For Family', a: FAMILY_A_CONTENT, b: FAMILY_B, aBehaviours: FAMILY_A_BEHAVIOURS, bBehaviours: FAMILY_B_BEHAVIOURS};

export default function Page() {
  const {product, faq} = useLoaderData<typeof loader>();
  return (
    <>
      <PortedPage content={CONTENT} product={product} faq={faq} buyLabel="Pre-order" bundleSelector />
      <Plans variant="family" />
      <V2Bar product={product} />
    </>
  );
}
