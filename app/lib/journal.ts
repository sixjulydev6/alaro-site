/* The Alaro Journal: every story, shared by the index (/journal) and the story pages (/journal/:slug).
   Photos are placeholders from the site's own images until the journal's are supplied.
   A story with `body` gets its full article; the rest show their intro and a "full story is on its way" note. */

export type Block = {h?: string; p?: string[]; img?: string; alt?: string};

export type Story = {
  slug: string;
  cat: string;
  title: string;
  /** where the title breaks on the featured banner (one string per line) */
  lines?: string[];
  text: string;
  img: string;
  pos?: string;
  /** the story page's banner photo (defaults to img) */
  hero?: string;
  heroPos?: string;
  author?: string;
  date?: string;
  read?: string;
  /** the opening paragraph, shown large under the title */
  lead?: string;
  body?: Block[];
};

export const FEATURE: Story = {
  slug: 'technology-simpler',
  cat: 'From the founders',
  title: 'Technology should make life simpler.',
  lines: ['Technology should', 'make life simpler.'],
  text: 'Why we started alaro: a camera that understands what it sees, so you spend less time watching and more time living.',
  img: '/images/story-hero-family.webp',
  pos: '50% 55%',
};

const SMART_HOME_CONTENT: Pick<Story, 'lead' | 'body'> = {
  lead: 'We tend to think of a smart home as a collection of devices: lights that dim, speakers that answer, plugs that switch themselves off. But the homes that feel truly smart are the ones that understand the rhythm of the people living in them.',
  body: [
    {
      h: 'Every home has a rhythm',
      p: [
        'Morning tea at seven. The school bus at quarter past eight. A nap after lunch, the evening walk, the dog waiting by the door at six. These small patterns are what make a house a home, and they are also what tell you, quietly, that everything is fine.',
        'alaro learns these rhythms over time, so it can tell the difference between an ordinary afternoon and one that deserves a closer look.',
      ],
    },
    {
      h: 'Small signals, big reassurance',
      p: [
        'Noticing the little things means paying attention to what usually goes unseen: a door that stays open longer than it should, a room that has been quiet all morning, a pet pacing near the window. On their own they are small. Seen together, they tell a story.',
        'Instead of watching a live feed, you get the story in a sentence.',
      ],
    },
    {img: '/fhp/hero-dog.jpg', alt: 'A man sitting on the living room floor with his golden retriever'},
    {
      h: 'Smart, but never intrusive',
      p: ['The point is not to watch more. It is to worry less. A smarter home gives you just enough to feel connected, then gets out of the way so you can get on with your day.'],
    },
  ],
};

export const STORIES: Story[] = [
  {
    slug: 'smarter-home',
    cat: 'Smart living',
    title: 'A smarter home starts with noticing the little things.',
    text: 'A smart home isn’t about more devices. It’s about understanding the everyday rhythm of the people who live there.',
    img: '/images/journal-living.jpg',
    hero: '/images/journal-living.jpg',
    heroPos: '50% 55%',
    author: 'Arjun Mehta',
    date: 'Nov 5, 2026',
    read: '5 min read',
    ...SMART_HOME_CONTENT,
  },
  {
    slug: 'moments-remember',
    cat: 'Everyday moments',
    title: 'The moments you didn’t know you’d want to remember.',
    text: 'First words, a grandmother’s story at bedtime, the dog’s afternoon nap in the sun. Small moments that become the big ones.',
    img: '/fhp/27-e1b628d3bd.jpg',
    pos: '50% 40%',
  },
  {
    slug: 'right-place',
    cat: 'Getting started',
    title: 'Finding the right place for your Alaro Indoor Cam.',
    text: 'Height, light and the angle that tells the whole story. A short guide to placing your camera well on day one.',
    img: '/images/journal-camera.jpg',
    pos: '40% 50%',
  },
  {
    slug: 'parents-another-city',
    cat: 'Staying connected',
    title: 'Staying close to parents who live in another city.',
    text: 'How families use alaro to stay connected with ageing parents, without hovering or calling five times a day.',
    img: '/images/ai-grandma.webp',
  },
  {
    slug: 'privacy-by-design',
    cat: 'Privacy',
    title: 'Privacy, by design: what alaro sees and what it keeps.',
    text: 'A plain-language look at how alaro handles video, who can see it and the controls you have at every step.',
    img: '/fhp/in-ceiling.jpg',
  },
  {
    slug: 'first-week',
    cat: 'Getting started',
    title: 'Your first week with alaro: a gentle setup guide.',
    text: 'From unboxing to your first daily summary, here’s what to expect in the first seven days.',
    img: '/images/ft-cam-orange.webp',
  },
  {
    slug: 'dog-home-alone',
    cat: 'Home monitoring',
    title: 'What your dog does when you’re not home.',
    text: 'Long naps, window patrols and the occasional cushion incident. A gentle look at pets home alone.',
    img: '/fhp/hero-dog.jpg',
  },
  {
    slug: 'naptime',
    cat: 'Home monitoring',
    title: 'Naptime, without tiptoeing back to check.',
    text: 'How parents of little ones use alaro to rest a little easier during naps and quiet afternoons.',
    img: '/images/home-nursery.jpg',
  },
  {
    slug: 'camera-respectfully',
    cat: 'Privacy',
    title: 'Using a home camera respectfully, with everyone at home.',
    text: 'Family members, guests and household staff all deserve to know when a camera is on. A few simple habits help.',
    img: '/images/k5-m1.jpg',
  },
  {
    slug: 'small-rituals',
    cat: 'Everyday moments',
    title: 'The small rituals that make a house feel like home.',
    text: 'Sunday breakfasts, dance breaks in the living room, the evening walk. Why the smallest habits matter most.',
    img: '/images/k5-s3.jpg',
  },
];

export const storyBySlug = (slug?: string) => {
  const story = [FEATURE, ...STORIES].find((s) => s.slug === slug);
  return story && story.slug !== 'smarter-home' ? {...story, ...SMART_HOME_CONTENT} : story;
};
