import {getSelectedProductOptions} from '@shopify/hydrogen';
import type {AlaroProductFragment} from 'storefrontapi.generated';
import {ALARO_PRODUCT_QUERY} from '~/graphql/alaro';
import {MOCK_SHOP_PRODUCT_HANDLE, isMockShop, productHandle} from '~/config/site';
import {MOCK_SHOP_VARIANTS_QUERY, mockAlaroProduct} from './mock-content';

type Ctx = {
  storefront: {
    query: (q: string, o?: Record<string, unknown>) => Promise<any>;
    CacheLong: () => unknown;
  };
  env: {PUBLIC_STORE_DOMAIN?: string; PUBLIC_PRODUCT_HANDLE?: string};
};

/**
 * The camera product for a page, with the variant from the URL.
 * On mock.shop (no real store yet) this is the mock Alaro Indoor Cam from mock-content.ts; otherwise the Storefront API.
 */
export async function loadAlaroProduct(
  {storefront, env}: Ctx,
  request: Request,
  handle = productHandle(env),
): Promise<AlaroProductFragment | null> {
  const selectedOptions = getSelectedProductOptions(request);
  if (isMockShop(env) && handle === productHandle(env)) {
    const r = await storefront.query(MOCK_SHOP_VARIANTS_QUERY, {
      variables: {handle: MOCK_SHOP_PRODUCT_HANDLE},
      cache: storefront.CacheLong(),
    });
    const ids: string[] = (r?.product?.variants?.nodes ?? []).map((v: {id: string}) => v.id);
    return mockAlaroProduct(ids, selectedOptions);
  }
  const {product} = await storefront.query(ALARO_PRODUCT_QUERY, {variables: {handle, selectedOptions}});
  return product ?? null;
}
