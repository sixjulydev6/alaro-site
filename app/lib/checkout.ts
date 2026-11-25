/**
 * The one place where the shopper leaves for checkout.
 *
 * Today: Shopify's own checkout (cart.checkoutUrl).
 * GoKwik: replace the body of `goToCheckout` with the GoKwik flow (e.g. load their SDK and open it with
 * the cart id / line items), and keep `checkoutUrl` as the fallback if GoKwik fails to load.
 * Every Checkout button in the site calls this function and nothing else.
 */
export type CheckoutCart = {
  id?: string | null;
  checkoutUrl?: string | null;
  totalQuantity?: number | null;
};

export async function goToCheckout(cart: CheckoutCart | null | undefined) {
  if (!cart?.checkoutUrl || !cart.totalQuantity) return false;
  // TODO(GoKwik): open GoKwik checkout here instead, using cart.id.
  window.location.href = cart.checkoutUrl;
  return true;
}
