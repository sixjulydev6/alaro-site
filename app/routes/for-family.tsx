import {useLoaderData} from 'react-router';
import type {Route} from './+types/for-family';
import {SITE} from '~/config/site';
import {loadPortedPage} from '~/lib/load-ported-page';
import {PortedPage, type PortedContent} from '~/components/site/PortedPage';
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

const CONTENT: PortedContent = {cls: 'fam', name: 'For Family', a: FAMILY_A, b: FAMILY_B, aBehaviours: FAMILY_A_BEHAVIOURS, bBehaviours: FAMILY_B_BEHAVIOURS};

export default function Page() {
  const {product, faq} = useLoaderData<typeof loader>();
  return <PortedPage content={CONTENT} product={product} faq={faq} />;
}
