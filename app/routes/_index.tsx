import {useLoaderData} from 'react-router';
import type {Route} from './+types/_index';
import {ALARO_FAQ_QUERY} from '~/graphql/alaro';
import {loadAlaroProduct} from '~/lib/load-product';
import {faqFromMetaobjects} from '~/lib/product-content';
import {SITE} from '~/config/site';
import {Hero} from '~/components/home/Hero';
import {Pick} from '~/components/home/Pick';
import {Features} from '~/components/home/Features';
import {AiIntro} from '~/components/home/AiIntro';
import {EveryMoment} from '~/components/home/EveryMoment';
import {Memories} from '~/components/home/Memories';
import {NeverFar} from '~/components/home/NeverFar';
import {ColourSection} from '~/components/home/ColourSection';
import {Stories} from '~/components/home/Stories';
import {Journal} from '~/components/home/Journal';
import {HomeFaq} from '~/components/home/HomeFaq';
import {MeetAlaro} from '~/components/home/MeetAlaro';
import {V2Bar} from '~/components/site/PriceBars';
import type {RouteHandle} from '~/root';

export const handle: RouteHandle = {heroNav: true};

export const meta: Route.MetaFunction = ({data, location}) => {
  const url = data?.origin ? `${data.origin}${location.pathname}` : undefined;
  return [
    {title: SITE.title},
    {name: 'description', content: SITE.description},
    {property: 'og:type', content: 'website'},
    {property: 'og:title', content: SITE.title},
    {property: 'og:description', content: SITE.description},
    {property: 'og:image', content: data?.origin ? `${data.origin}/images/end-cta.jpg` : '/images/end-cta.jpg'},
    {name: 'twitter:card', content: 'summary_large_image'},
    ...(url ? [{tagName: 'link', rel: 'canonical', href: url}, {property: 'og:url', content: url}] : []),
  ];
};

export async function loader({context, request}: Route.LoaderArgs) {
  const {storefront, env} = context;
  const [product, faq] = await Promise.all([
    loadAlaroProduct({storefront, env}, request),
    storefront
      .query(ALARO_FAQ_QUERY, {cache: storefront.CacheLong()})
      .then((r) => faqFromMetaobjects(r.metaobjects?.nodes))
      .catch(() => faqFromMetaobjects([])),
  ]);
  if (!product) throw new Response('The camera product was not found in the store', {status: 404});
  return {product, faq, origin: new URL(request.url).origin};
}

export default function Homepage() {
  const {product, faq} = useLoaderData<typeof loader>();
  return (
    <>
      <main id="top">
        <div className="v5-track" id="v5-track">
          <Hero />
        </div>
        <Pick />
        <Features />
        <AiIntro />
        <EveryMoment />
        <Memories />
        <NeverFar />
        <ColourSection product={product} />
        <Stories />
        <Journal />
        <HomeFaq items={faq} />
        <MeetAlaro />
      </main>
      <V2Bar product={product} />
    </>
  );
}
