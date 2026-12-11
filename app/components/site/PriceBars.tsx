import {useRef} from 'react';
import {useOptimisticVariant} from '@shopify/hydrogen';
import type {AlaroProductFragment} from 'storefrontapi.generated';
import {SiteImage} from '~/components/SiteImage';
import {BuyButton, NotifyButton} from '~/components/product/ColourBuy';
import {useNotify} from '~/components/site/Notify';
import {useCartUI} from '~/components/cart/CartUI';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import {formatMoney} from '~/lib/money';
import initV2Bar from './behaviours/v2bar';
import initProductBar from '~/components/product/behaviours/product-bar';

function usePrice(product: AlaroProductFragment) {
  const v = useOptimisticVariant(product.selectedOrFirstAvailableVariant, product.adjacentVariants);
  const compare = v?.compareAtPrice && Number(v.compareAtPrice.amount) > Number(v.price.amount) ? v.compareAtPrice : null;
  const colour = v?.selectedOptions.find((o) => /^colou?r$/i.test(o.name))?.value;
  return {variant: v, price: v?.price, compare, colour};
}

/** Homepage floating price pill (#v2bar): slides up past the hero, reads what is behind it for contrast. */
export function V2Bar({product, showAtTopAfterScroll = false}: {product: AlaroProductFragment; showAtTopAfterScroll?: boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  const {open} = useCartUI();
  const {variant, price, compare, colour} = usePrice(product);
  const notify = useNotify();
  useDomBehaviour(ref, initV2Bar, 'V2Bar');
  return (
    <div className={`v2bar${showAtTopAfterScroll ? ' v2bar-return-to-top' : ''}`} id="v2bar" role="region" aria-label="Pre-order alaro" ref={ref}>
      <span className="v2b-thumb" aria-hidden="true">
        <SiteImage alt="" src="/fhp/24-784fd5ab96.png" />
      </span>
      <span className="v2b-price">
        <strong>{formatMoney(price)}</strong>
        <small className="px-gst">Inclusive of GST</small>
      </span>
      {variant?.availableForSale ? (
        <BuyButton variantId={variant.id} selectedVariant={variant} className="v2b-btn" label="Pre-order" onAdded={open} bare />
      ) : (
        // the colour chosen on the page is sold out: Notify me, as on the static site
        <span className="so-row">
          <NotifyButton className="v2b-btn" colour={colour} notify={notify.open} />
        </span>
      )}
    </div>
  );
}

/** Product page buy bar (#pp-bar). Its little film follows the camera colour (behaviours/product.ts). */
export function ProductBar({product}: {product: AlaroProductFragment}) {
  const ref = useRef<HTMLDivElement>(null);
  const {open} = useCartUI();
  const {variant, price, compare, colour} = usePrice(product);
  const notify = useNotify();
  useDomBehaviour(ref, initProductBar, 'ProductBar');
  return (
    <div className="pp-bar" id="pp-bar" role="region" aria-label="Buy alaro" ref={ref}>
      <span className="pp-mini" aria-hidden="true">
        <video data-pvc="wo" data-pos="50% 55%" muted loop playsInline preload="none" />
      </span>
      <span className="pp-bar-txt">
        <small>Get alaro at just</small>
        <b className="pp-bar-price">
          {`${formatMoney(price)} `}
          {compare && <s className="px-mrp">{formatMoney(compare)}</s>}
        </b>
        <small className="px-gst">Inclusive of 18% GST</small>
      </span>
      {variant?.availableForSale ? (
        <BuyButton variantId={variant.id} selectedVariant={variant} className="pp-buynow" label="Pre-order now" onAdded={open} bare />
      ) : (
        // the colour chosen on the page is sold out: Notify me, as on the static site
        <span className="so-row">
          <NotifyButton className="pp-buynow" colour={colour} notify={notify.open} />
        </span>
      )}
    </div>
  );
}
