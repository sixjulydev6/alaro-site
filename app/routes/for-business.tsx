import {useLoaderData} from 'react-router';
import type {Route} from './+types/for-business';
import {SITE} from '~/config/site';
import {loadPortedPage} from '~/lib/load-ported-page';
import {PortedPage, type PortedContent} from '~/components/site/PortedPage';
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

const CONTENT: PortedContent = {cls: 'biz', name: 'For Business', a: BUSINESS_A, b: BUSINESS_B, aBehaviours: BUSINESS_A_BEHAVIOURS, bBehaviours: BUSINESS_B_BEHAVIOURS};

export default function Page() {
  const {product, faq} = useLoaderData<typeof loader>();
  return <PortedPage content={CONTENT} product={product} faq={faq} />;
}
