/* "Every colour is a vibe. Pick yours." on the homepage: colours, price and buy button from the Storefront API. */
import type {AlaroProductFragment} from 'storefrontapi.generated';
import {ColourBuy} from '~/components/product/ColourBuy';

export function ColourSection({product}: {product: AlaroProductFragment}) {
  return <ColourBuy product={product} mode="home" />;
}
