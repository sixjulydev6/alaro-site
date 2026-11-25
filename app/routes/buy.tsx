import {redirect} from 'react-router';
import type {Route} from './+types/buy';
import {loadAlaroProduct} from '~/lib/load-product';

/**
 * Where the nav's Pre-order button goes: straight to the full cart page.
 * If the cart is empty, one camera (the default colour, single pack) is added first, so the cart page has something to show.
 */
export async function loader({request, context}: Route.LoaderArgs) {
  const {cart, storefront, env} = context;
  const current = await cart.get();
  if (current?.totalQuantity) return redirect('/cart');

  const product = await loadAlaroProduct({storefront, env}, new Request(new URL('/', request.url)));
  const variantId = product?.selectedOrFirstAvailableVariant?.id;
  if (!variantId) return redirect('/pre-order');

  const result = await cart.addLines([{merchandiseId: variantId, quantity: 1}]);
  const headers = result.cart?.id ? cart.setCartId(result.cart.id) : new Headers();
  return redirect('/cart', {headers});
}
