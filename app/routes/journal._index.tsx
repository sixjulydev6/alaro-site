import {Link} from 'react-router';
import type {Route} from './+types/journal._index';
import {SITE} from '~/config/site';
import styles from '~/styles/journal.css?url';
import {FEATURE, STORIES} from '~/lib/journal';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => [
  {title: `Journal · ${SITE.name}`},
  {name: 'description', content: 'Stories about the moments that matter, from the Alaro Journal.'},
];

const ARROW = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

export default function JournalPage() {
  return (
    <main className="jx" id="main">
      <section className="jx-top" aria-labelledby="jx-h">
        <h1 id="jx-h">
          Stories about the
          <br />
          moments that matter.
        </h1>
        <Link className="jx-hero" to={`/journal/${FEATURE.slug}`} prefetch="intent">
          <img src={FEATURE.img} alt="" style={{objectPosition: FEATURE.pos}} decoding="async" />
          <span className="jx-hero-txt">
            <span className="jx-hero-t">
              {FEATURE.lines
                ? FEATURE.lines.map((l, i) => (
                    <span key={l}>
                      {i > 0 && <br />}
                      {l}
                    </span>
                  ))
                : FEATURE.title}
            </span>
            <span className="jx-more">Read more {ARROW}</span>
          </span>
        </Link>
      </section>

      <section className="jx-list" aria-labelledby="jx-more-h">
        <h2 id="jx-more-h">More from the Journal</h2>
        <ul className="jx-grid">
          {STORIES.map((s) => (
            <li key={s.slug}>
              <article className="jx-card">
                <Link className="jx-media" to={`/journal/${s.slug}`} tabIndex={-1} aria-hidden="true" prefetch="intent">
                  <img src={s.img} alt="" loading="lazy" decoding="async" style={s.pos ? {objectPosition: s.pos} : undefined} />
                </Link>
                <p className="jx-cat">{s.cat}</p>
                <h3 className="jx-title">
                  <Link to={`/journal/${s.slug}`} prefetch="intent">
                    {s.title}
                  </Link>
                </h3>
                <p className="jx-text">{s.text}</p>
                <Link className="jx-more" to={`/journal/${s.slug}`} aria-label={`Read more: ${s.title}`} prefetch="intent">
                  Read more {ARROW}
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
