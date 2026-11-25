import type {Route} from './+types/api.recommendations';
import {ALARO_RECOMMENDATIONS_QUERY} from '~/graphql/alaro';

/**
 * GET /api/recommendations?productId=gid://shopify/Product/1
 * "Frequently bought together" for the cart drawer: complementary products (set them up in the
 * Shopify Search & Discovery app). Falls back to related products while none are configured.
 */
export async function loader({request, context}: Route.LoaderArgs) {
  const productId = new URL(request.url).searchParams.get('productId');
  if (!productId) return {products: []};
  const {storefront} = context;
  const ask = (intent: 'COMPLEMENTARY' | 'RELATED') =>
    storefront
      .query(ALARO_RECOMMENDATIONS_QUERY, {variables: {productId, intent}, cache: storefront.CacheShort()})
      .then((r) => r.productRecommendations ?? [])
      .catch(() => []);
  let products = await ask('COMPLEMENTARY');
  if (!products.length) products = await ask('RELATED');
  return {products};
}
