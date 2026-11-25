import {useLoaderData} from 'react-router';
import type {Route} from './+types/pre-order';
import {loadAlaroProduct} from '~/lib/load-product';
import {productContent} from '~/lib/product-content';
import {SITE} from '~/config/site';
import {ColourBuy} from '~/components/product/ColourBuy';
import {Specs} from '~/components/product/Specs';
import {Faq} from '~/components/site/Faq';
import type {RouteHandle} from '~/root';

export const handle: RouteHandle = {htmlClass: 'on-product'};

export const meta: Route.MetaFunction = ({data}) => {
  const title = `Pre-order the Alaro Indoor Cam · ${SITE.name}`;
  const description =
    'Pre-order alaro, the AI indoor camera. Pick a colour and a bundle; free shipping, a 7-day replacement and a 1-year warranty.';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    ...(data?.url ? [{tagName: 'link', rel: 'canonical', href: data.url}] : []),
  ];
};

export async function loader({request, context}: Route.LoaderArgs) {
  const {storefront, env} = context;
  const product = await loadAlaroProduct({storefront, env}, request);
  if (!product?.id) throw new Response(null, {status: 404});
  const u = new URL(request.url);
  return {product, content: productContent(product), url: `${u.origin}${u.pathname}`};
}

export default function PreOrder() {
  const {product, content} = useLoaderData<typeof loader>();
  return (
    <div className="pp po-page" id="pre-order">
      <section className="po-intro" aria-labelledby="po-h">
        <p className="po-k">Pre-order</p>
        <h1 id="po-h">Bring alaro home first.</h1>
        <p>Reserve yours today. We email you a delivery date before it ships, and shipping is free on every order.</p>
      </section>
      <ColourBuy product={product} mode="preorder" />
      <ol className="po-steps">
        <li>
          <i>1</i>
          <b>Reserve</b>
          <span>Pick a colour and how many cameras, and check out securely.</span>
        </li>
        <li>
          <i>2</i>
          <b>We email you</b>
          <span>You get a delivery date before your camera leaves us.</span>
        </li>
        <li>
          <i>3</i>
          <b>Set it up in minutes</b>
          <span>Plug it in, scan the code in the app, and you’re done.</span>
        </li>
      </ol>
      <Specs specs={content.specs} inTheBox={content.inTheBox} />
      <Faq items={content.faq} id="po-faq" idPrefix="fp-ofq" start={21} />
    </div>
  );
}
