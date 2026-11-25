import {useRef} from 'react';
import {useLoaderData} from 'react-router';
import {Analytics, useOptimisticVariant} from '@shopify/hydrogen';
import type {Route} from './+types/products.$handle';
import type {AlaroProductFragment} from 'storefrontapi.generated';
import {loadAlaroProduct} from '~/lib/load-product';
import {colourKey, colourOption, productContent} from '~/lib/product-content';
import {DEFAULT_PRODUCT_HANDLE, SITE, productHandle} from '~/config/site';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import {ProductHero} from '~/components/product/ProductHero';
import {Places} from '~/components/product/Places';
import {Wide} from '~/components/product/Wide';
import {Near} from '~/components/product/Near';
import {Privacy} from '~/components/product/Privacy';
import {Plans} from '~/components/product/Plans';
import {WhyAlaro} from '~/components/product/WhyAlaro';
import {Fx} from '~/components/product/Fx';
import {Specs} from '~/components/product/Specs';
import {ColourBuy} from '~/components/product/ColourBuy';
import {Faq} from '~/components/site/Faq';
import {ProductBar} from '~/components/site/PriceBars';
import initProduct from '~/components/product/behaviours/product';
import type {RouteHandle} from '~/root';

export const handle: RouteHandle = {htmlClass: 'on-product', heroNav: true};

export const meta: Route.MetaFunction = ({data}) => {
  if (!data?.product) return [{title: `Not found · ${SITE.name}`}];
  const {product, origin, url} = data;
  const title = product.seo?.title || `${product.title} · ${SITE.name}`;
  const description = product.seo?.description || product.description || SITE.description;
  const image = product.selectedOrFirstAvailableVariant?.image?.url || product.featuredImage?.url;
  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: url},
    {property: 'og:type', content: 'product'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:url', content: url},
    ...(image ? [{property: 'og:image', content: image}] : []),
    {name: 'twitter:card', content: 'summary_large_image'},
    {'script:ld+json': productJsonLd(product, url, origin)},
  ];
};

/** schema.org Product with one Offer per variant (Google rich results). */
function productJsonLd(product: AlaroProductFragment, url: string, origin: string) {
  const variants = [product.selectedOrFirstAvailableVariant, ...(product.adjacentVariants ?? [])].filter(
    (v, i, all): v is NonNullable<typeof v> => !!v && all.findIndex((x) => x?.id === v.id) === i,
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    brand: {'@type': 'Brand', name: product.vendor || 'alaro'},
    url,
    image: product.images.nodes.map((i) => (i.url.startsWith('/') ? origin + i.url : i.url)).slice(0, 6),
    sku: product.selectedOrFirstAvailableVariant?.sku || undefined,
    offers: variants.map((v) => ({
      '@type': 'Offer',
      name: v.title,
      sku: v.sku || undefined,
      price: v.price.amount,
      priceCurrency: v.price.currencyCode,
      availability: v.availableForSale ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${url}?${v.selectedOptions.map((o) => `${encodeURIComponent(o.name)}=${encodeURIComponent(o.value)}`).join('&')}`,
      seller: {'@type': 'Organization', name: 'alaro', url: origin},
    })),
  };
}

export async function loader({params, request, context}: Route.LoaderArgs) {
  const {storefront, env} = context;
  if (!params.handle) throw new Error('Expected product handle to be defined');
  // /products/alaro-indoor-cam is the camera's address; until the real store is linked it shows the mock.shop stand-in
  const handle = params.handle === DEFAULT_PRODUCT_HANDLE ? productHandle(env) : params.handle;
  const product = await loadAlaroProduct({storefront, env}, request, handle);
  if (!product?.id) throw new Response(null, {status: 404});
  const u = new URL(request.url);
  return {product, content: productContent(product), origin: u.origin, url: `${u.origin}${u.pathname}`};
}

export default function ProductPage() {
  const {product, content} = useLoaderData<typeof loader>();
  const ref = useRef<HTMLDivElement>(null);
  const variant = useOptimisticVariant(product.selectedOrFirstAvailableVariant, product.adjacentVariants);
  const colour = colourKey(colourOption(product.options)?.optionValues.find((v) =>
    variant?.selectedOptions.some((o) => o.value === v.name),
  )?.name);
  // the page's films, hero canvas, guide and tab bar (ported from the static site's product view)
  useDomBehaviour(ref, initProduct, 'ProductPage');

  return (
    <>
      <div className="pp" id="product-page" aria-label={product.title} data-colour={colour} ref={ref}>
        <ProductHero />
        <Places />
        <Fx />
        <Privacy />
        <Wide />
        <Plans />
        <WhyAlaro product={product} />
        <Near />
        <ColourBuy product={product} mode="product" />
        <Specs specs={content.specs} inTheBox={content.inTheBox} />
        <Faq items={content.faq} id="p-faq" idPrefix="fp-pfq" start={11} />
        <ProductBar product={product} />
        <div className="pp-toast" id="pp-toast" role="status" aria-live="polite" hidden />
      </div>
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: variant?.price.amount || '0',
              vendor: product.vendor,
              variantId: variant?.id || '',
              variantTitle: variant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </>
  );
}
