import {ALARO_FAQ_QUERY} from '~/graphql/alaro';
import {loadAlaroProduct} from '~/lib/load-product';
import {faqFromMetaobjects} from '~/lib/product-content';

type Ctx = Parameters<typeof loadAlaroProduct>[0] & {storefront: {query: (q: string, o?: Record<string, unknown>) => Promise<any>}};

/** The camera (for the colour picker) and the site FAQ, for the For Family / For Business pages. */
export async function loadPortedPage({storefront, env}: Ctx, request: Request) {
  const [product, faq] = await Promise.all([
    loadAlaroProduct({storefront, env}, request),
    storefront
      .query(ALARO_FAQ_QUERY, {cache: storefront.CacheLong()})
      .then((r) => faqFromMetaobjects(r.metaobjects?.nodes))
      .catch(() => faqFromMetaobjects([])),
  ]);
  if (!product) throw new Response('The camera product was not found in the store', {status: 404});
  return {product, faq};
}
