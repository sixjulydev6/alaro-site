import {Link, useLoaderData} from 'react-router';
import type {Route} from './+types/journal.$slug';
import {SITE} from '~/config/site';
import {storyBySlug} from '~/lib/journal';
import {Journal} from '~/components/home/Journal';
import styles from '~/styles/journal.css?url';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export async function loader({params}: Route.LoaderArgs) {
  const story = storyBySlug(params.slug);
  if (!story) throw new Response('Not Found', {status: 404});
  return {story};
}

export const meta: Route.MetaFunction = ({data}) => {
  const s = data?.story;
  return s
    ? [{title: `${s.title} · ${SITE.name} Journal`}, {name: 'description', content: s.text}]
    : [{title: `Journal · ${SITE.name}`}];
};

const ARROW = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

export default function JournalStory() {
  const {story: s} = useLoaderData<typeof loader>();
  return (
    <main className="jx jx-story" id="main">
      <header className="jxs-hero">
        <img src={s.hero ?? s.img} alt="" style={{objectPosition: s.heroPos ?? s.pos}} decoding="async" />
        <div className="jxs-hero-txt">
          <p className="jxs-cat">{s.cat}</p>
          <h1>{s.title}</h1>
        </div>
      </header>

      <article className="jxs-body">
        <Link className="jxs-back" to="/journal" prefetch="intent">
          <span aria-hidden="true">←</span> All stories
        </Link>
        <div className="jxs-meta">
          <p>
            By <b>{s.author ?? 'The Alaro team'}</b>
          </p>
          {(s.date || s.read) && <p>{[s.date, s.read].filter(Boolean).join(' | ')}</p>}
        </div>

        <h2 className="jxs-title">{s.title}</h2>
        <p className="jxs-lead">{s.lead ?? s.text}</p>

        {s.body ? (
          s.body.map((b, i) =>
            b.img ? (
              <figure className="jxs-fig" key={i}>
                <img src={b.img} alt={b.alt ?? ''} loading="lazy" decoding="async" />
              </figure>
            ) : (
              <section className="jxs-sec" key={i}>
                {b.h && <h3>{b.h}</h3>}
                {b.p?.map((t) => <p key={t}>{t}</p>)}
              </section>
            ),
          )
        ) : (
          <p className="jxs-soon">The full story is on its way. Check back soon.</p>
        )}

        <div className="jxs-foot">
          <Link to="/journal" prefetch="intent">
            Back to all stories {ARROW}
          </Link>
          <span>{s.cat}</span>
        </div>
      </article>

      <div className="jxs-more">
        <Journal />
      </div>
    </main>
  );
}
