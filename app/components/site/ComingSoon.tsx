import {Link} from 'react-router';
import {PRE_ORDER_PATH, PRODUCT_PATH} from '~/config/site';

/**
 * Placeholder for pages that are linked from the nav but not ported yet.
 * The original designs are in ../_original-static-site/ (for-home.html, for-business.html, about.html, contact.html, journal.html).
 */
export function ComingSoon({kicker, title, text}: {kicker: string; title: string; text: string}) {
  return (
    <main className="pp po-page">
      <section className="po-intro" aria-labelledby="cs-h">
        <p className="po-k">{kicker}</p>
        <h1 id="cs-h">{title}</h1>
        <p>{text}</p>
        <p className="cs-actions">
          <Link className="cd-go ink" to={PRODUCT_PATH} prefetch="intent">
            See the camera
          </Link>
          <Link className="cs-link" to={PRE_ORDER_PATH} prefetch="intent">
            Pre-order
          </Link>
        </p>
      </section>
    </main>
  );
}
