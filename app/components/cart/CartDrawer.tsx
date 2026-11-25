import {Suspense, useEffect, useRef, useState} from 'react';
import {Await, Link, useFetcher, useRouteLoaderData} from 'react-router';
import {CartForm, useOptimisticCart, type OptimisticCartLine} from '@shopify/hydrogen';
import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {RootLoader} from '~/root';
import {SiteImage} from '~/components/SiteImage';
import {goToCheckout} from '~/lib/checkout';
import {formatMoney, money} from '~/lib/money';
import {MOCK_LINE_ATTRIBUTE, mockLine} from '~/lib/mock-content';
import type {Coupon} from '~/lib/product-content';
import {bundleLabel, swatchColour} from '~/lib/product-content';
import {PRODUCT_PATH} from '~/config/site';
import {useCartUI} from './CartUI';
import type {loader as recommendationsLoader} from '~/routes/api.recommendations';

type CartLine = OptimisticCartLine<CartApiQueryFragment>;

/** What a cart line shows. Lines tagged on mock.shop show the mock camera they stand for (mock-content.ts). */
type LineView = {
  line: CartLine;
  title: string;
  image: {src?: string; data?: CartLine['merchandise']['image']; alt: string};
  colour?: string;
  labels: string[];
  unit: number;
  unitCompare: number;
  currency: string;
};

function viewOf(line: CartLine): LineView {
  const m = mockLine(line.attributes?.find((a) => a.key === MOCK_LINE_ATTRIBUTE)?.value);
  if (m) {
    return {
      line,
      title: m.title,
      image: {src: m.image.url, alt: m.image.altText},
      colour: m.colour,
      labels: [m.colour, bundleLabel(m.bundle)],
      unit: m.price,
      unitCompare: m.compareAt,
      currency: 'INR',
    };
  }
  const {merchandise, cost} = line;
  const colour = merchandise.selectedOptions.find((o) => /^colou?r$/i.test(o.name))?.value;
  const others = merchandise.selectedOptions.filter((o) => !/^colou?r$/i.test(o.name) && o.value !== 'Default Title').map((o) => o.value);
  const unit = Number(cost?.amountPerQuantity?.amount ?? 0);
  return {
    line,
    title: merchandise.product.title,
    image: {data: merchandise.image, alt: merchandise.product.title},
    colour,
    labels: [colour, ...others].filter((x): x is string => !!x),
    unit,
    unitCompare: Math.max(unit, Number(cost?.compareAtAmountPerQuantity?.amount ?? 0)),
    currency: cost?.totalAmount?.currencyCode ?? 'INR',
  };
}

const X = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const ARROW = (
  <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * The cart, as a side drawer. Mounted once in the root layout; opened by the nav Cart button and buy buttons.
 */
export function CartDrawer() {
  const root = useRouteLoaderData<RootLoader>('root');
  const {isOpen, close} = useCartUI();
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('cd-lock', isOpen);
    if (!isOpen) return;
    const last = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('.cd-x')?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
      document.documentElement.classList.remove('cd-lock');
      last?.focus?.();
    };
  }, [isOpen, close]);

  return (
    <div
      className={`cd-veil${isOpen ? ' on' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <aside className="cd" ref={panel} role="dialog" aria-modal="true" aria-labelledby="cd-h" inert={!isOpen}>
        <Suspense fallback={<DrawerBody cart={null} coupons={[]} />}>
          <Await resolve={root?.cart}>
            {(cart) => (
              <Suspense fallback={<DrawerBody cart={cart as unknown as CartApiQueryFragment | null} coupons={[]} />}>
                <Await resolve={root?.coupons}>{(coupons) => <DrawerBody cart={cart as unknown as CartApiQueryFragment | null} coupons={coupons ?? []} />}</Await>
              </Suspense>
            )}
          </Await>
        </Suspense>
      </aside>
    </div>
  );
}

function DrawerBody({cart: original, coupons}: {cart: CartApiQueryFragment | null; coupons: Coupon[]}) {
  const cart = useOptimisticCart(original);
  const {close, isOpen} = useCartUI();
  const lines = (cart?.lines?.nodes ?? []) as CartLine[];
  const count = cart?.totalQuantity ?? 0;
  const mockShop = useRouteLoaderData<RootLoader>('root')?.mockShop;
  const views = lines.map(viewOf);
  const currency = views[0]?.currency ?? cart?.cost?.totalAmount?.currencyCode ?? 'INR';
  // mock lines are priced by the mock camera, not by the borrowed mock.shop item
  const hasMock = views.some((v) => v.line.attributes?.some((a) => a.key === MOCK_LINE_ATTRIBUTE));

  // "You saved": compare-at price minus price, for every unit in the cart
  const saved = views.reduce((sum, v) => sum + (v.unitCompare - v.unit) * v.line.quantity, 0);
  const mrp = views.reduce((sum, v) => sum + v.unitCompare * v.line.quantity, 0);
  const couponSaved = (cart?.discountAllocations ?? []).reduce((s, d) => s + Number(d.discountedAmount.amount), 0);
  const total = hasMock
    ? money(views.reduce((sum, v) => sum + v.unit * v.line.quantity, 0) - couponSaved, currency)
    : cart?.cost?.totalAmount;

  return (
    <>
      <header className="cd-top">
        <div>
          <h2 id="cd-h">Your cart</h2>
          <small>
            {count} item{count === 1 ? '' : 's'}
          </small>
        </div>
        <button className="cd-x" type="button" onClick={close} aria-label="Close cart">
          {X}
        </button>
      </header>

      <div className="cd-body" data-lenis-prevent>
        {!lines.length ? (
          <div className="cd-empty">
            <p>Your cart is empty.</p>
            <Link className="cd-go ink" to={PRODUCT_PATH} onClick={close} prefetch="intent">
              See the camera {ARROW}
            </Link>
          </div>
        ) : (
          <>
            <ul className="cd-lines">
              {views.map((v) => (
                <CartLineItem key={v.line.id} view={v} />
              ))}
            </ul>

            {coupons.length > 0 && <CouponCards coupons={coupons} applied={cart?.discountCodes ?? []} />}

            {/* mock.shop recommends clothing: shown only with the real store */}
            {!mockShop && <FrequentlyBought productId={lines[0]?.merchandise?.product?.id} enabled={isOpen} inCart={lines} />}

            <div className="cd-sec">
              <p className="cd-label">Price details</p>
              <dl className="cd-rows">
                <div>
                  <dt>MRP</dt>
                  <dd>{formatMoney(money(mrp, currency))}</dd>
                </div>
                {saved > 0 && (
                  <div>
                    <dt>Discount on MRP</dt>
                    <dd className="save">−{formatMoney(money(saved, currency))}</dd>
                  </div>
                )}
                {couponSaved > 0 && (
                  <div>
                    <dt>Coupon</dt>
                    <dd className="save">−{formatMoney(money(couponSaved, currency))}</dd>
                  </div>
                )}
                <div>
                  <dt>Shipping</dt>
                  <dd className="free">Free</dd>
                </div>
              </dl>
            </div>
          </>
        )}
      </div>

      {lines.length > 0 && (
        <footer className="cd-foot">
          <p className="cd-save">
            {saved + couponSaved > 0 ? `You saved ${formatMoney(money(saved + couponSaved, currency))}` : ''}
          </p>
          <div className="cd-tot">
            <span>
              Total payable<small>Including GST</small>
            </span>
            <b className="num">{formatMoney(total)}</b>
          </div>
          <button className="cd-go" type="button" disabled={!cart?.checkoutUrl} onClick={() => goToCheckout(cart)}>
            Checkout {ARROW}
          </button>
          <Link className="cd-view" to="/cart" onClick={close} prefetch="intent">
            View cart
          </Link>
          <p className="cd-sec-note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
              <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
            Secure payment with GoKwik
          </p>
        </footer>
      )}
    </>
  );
}

function CartLineItem({view}: {view: LineView}) {
  const {line, title, image, colour, labels, unit, unitCompare, currency} = view;
  const {quantity, id, isOptimistic} = line;

  return (
    <li className={`cd-item${isOptimistic ? ' is-busy' : ''}`}>
      <div className="cd-th">
        {image.data ? <SiteImage data={image.data} alt={image.alt} sizes="84px" /> : image.src && <SiteImage src={image.src} alt={image.alt} />}
      </div>
      <div className="cd-info">
        <b>{title}</b>
        <small>
          {colour && <i className="cd-sw" style={{background: swatchColour({name: colour})}} />}
          {labels.join(' · ')}
        </small>
        <div className="cd-qty" role="group" aria-label="Quantity">
          <CartForm route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id, quantity: Math.max(0, quantity - 1)}]}}>
            <button type="submit" aria-label="Remove one" disabled={isOptimistic}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 12h12" />
              </svg>
            </button>
          </CartForm>
          <output aria-live="polite">{quantity}</output>
          <CartForm route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id, quantity: quantity + 1}]}}>
            <button type="submit" aria-label="Add one" disabled={isOptimistic}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 6v12M6 12h12" />
              </svg>
            </button>
          </CartForm>
        </div>
        <CartForm route="/cart" action={CartForm.ACTIONS.LinesRemove} inputs={{lineIds: [id]}}>
          <button className="cd-rm" type="submit" disabled={isOptimistic}>
            Remove
          </button>
        </CartForm>
      </div>
      <div className="cd-pr">
        <b className="num">{formatMoney(money(unit * quantity, currency))}</b>
        {unitCompare > unit && <s className="num">{formatMoney(money(unitCompare * quantity, currency))}</s>}
      </div>
    </li>
  );
}

/** Coupon cards: one tap applies the code with cartDiscountCodesUpdate (CartForm DiscountCodesUpdate). */
function CouponCards({coupons, applied}: {coupons: Coupon[]; applied: Array<{code: string; applicable: boolean}>}) {
  const codes = applied.map((d) => d.code);
  return (
    <div className="cd-sec">
      <p className="cd-label">Coupons</p>
      <div className="cd-cps">
        {coupons.map((c) => {
          const hit = applied.find((d) => d.code.toUpperCase() === c.code.toUpperCase());
          const nextCodes = hit ? codes.filter((x) => x !== hit.code) : [...codes, c.code];
          return (
            <div className={`cd-cp${hit?.applicable ? ' is-on' : ''}`} key={c.code}>
              <div>
                <b>{c.title}</b>
                {c.description && <small>{c.description}</small>}
                <code>{c.code}</code>
                {hit && !hit.applicable && <p className="cd-cp-note">This code can’t be used with this cart.</p>}
              </div>
              <CartForm route="/cart" action={CartForm.ACTIONS.DiscountCodesUpdate} inputs={{discountCodes: nextCodes}}>
                {(fetcher) => (
                  <button type="submit" disabled={fetcher.state !== 'idle'}>
                    {hit ? 'Remove' : 'Apply'}
                  </button>
                )}
              </CartForm>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** "Frequently bought together": productRecommendations (intent: COMPLEMENTARY) for the first product in the cart. */
function FrequentlyBought({productId, enabled, inCart}: {productId?: string; enabled: boolean; inCart: CartLine[]}) {
  const fetcher = useFetcher<typeof recommendationsLoader>();
  const [asked, setAsked] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled || !productId || asked === productId || fetcher.state !== 'idle') return;
    setAsked(productId);
    fetcher.load(`/api/recommendations?productId=${encodeURIComponent(productId)}`);
  }, [enabled, productId, asked, fetcher]);

  const inCartIds = new Set(inCart.map((l) => l.merchandise.product.id));
  const items = (fetcher.data?.products ?? []).filter((p) => !inCartIds.has(p.id) && p.selectedOrFirstAvailableVariant?.availableForSale).slice(0, 6);
  if (!items.length) return null;

  return (
    <div className="cd-sec">
      <p className="cd-label">Frequently bought together</p>
      <div className="cd-fbt">
        {items.map((p) => {
          const v = p.selectedOrFirstAvailableVariant!;
          return (
            <div className="cd-fb" key={p.id}>
              <div className="cd-th">{p.featuredImage && <SiteImage data={p.featuredImage} alt={p.title} sizes="160px" />}</div>
              <b>{p.title}</b>
              <span>{formatMoney(v.price)}</span>
              <CartForm route="/cart" action={CartForm.ACTIONS.LinesAdd} inputs={{lines: [{merchandiseId: v.id, quantity: 1, selectedVariant: v}]}}>
                {(f) => (
                  <button type="submit" disabled={f.state !== 'idle'}>
                    {f.state !== 'idle' ? 'Adding…' : 'Add'}
                  </button>
                )}
              </CartForm>
            </div>
          );
        })}
      </div>
    </div>
  );
}
