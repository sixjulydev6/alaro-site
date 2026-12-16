import {useEffect, useRef, useState} from 'react';
import {data, Link, useLoaderData, type HeadersFunction} from 'react-router';
import type {Route} from './+types/cart';
import type {CartQueryDataReturn} from '@shopify/hydrogen';
import {CartForm, useOptimisticCart, type OptimisticCartLine} from '@shopify/hydrogen';
import type {AlaroProductFragment, AlaroVariantFragment, CartApiQueryFragment} from 'storefrontapi.generated';
import {ALARO_PRODUCT_QUERY} from '~/graphql/alaro';
import {isMockShop, MOCK_SHOP_PRODUCT_HANDLE, PRODUCT_PATH} from '~/config/site';
import {goToCheckout} from '~/lib/checkout';
import {formatMoney, money} from '~/lib/money';
import {bundleLabel, bundleOption, colourKey, colourOption, swatchColour} from '~/lib/product-content';
import {MOCK_LINE_ATTRIBUTE, MOCK_SHOP_VARIANTS_QUERY, mockAlaroProduct, mockLine} from '~/lib/mock-content';
import cartPageStyles from '~/styles/cart-page.css?url';
import {WhyAlaro} from '~/components/product/WhyAlaro';
import {CartUseCases} from '~/components/product/CartUseCases';
import {Fx} from '~/components/product/Fx';
import {CartStorage} from '~/components/product/CartStorage';
import {Privacy} from '~/components/product/Privacy';
import {NotifyButton} from '~/components/product/ColourBuy';
import {useNotify} from '~/components/site/Notify';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: cartPageStyles}];

export const meta: Route.MetaFunction = () => {
  return [{title: `Cart · alaro`}, {name: 'robots', content: 'noindex'}];
};

export const headers: HeadersFunction = ({actionHeaders}) => actionHeaders;

export async function action({request, context}: Route.ActionArgs) {
  const {cart} = context;

  const formData = await request.formData();

  const {action, inputs} = CartForm.getFormInput(formData);

  if (!action) {
    throw new Error('No action provided');
  }

  let status = 200;
  let result: CartQueryDataReturn;

  switch (action) {
    case CartForm.ACTIONS.LinesAdd:
      result = await cart.addLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesUpdate:
      result = await cart.updateLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesRemove:
      result = await cart.removeLines(inputs.lineIds);
      break;
    case CartForm.ACTIONS.DiscountCodesUpdate: {
      const formDiscountCode = inputs.discountCode;

      // User inputted discount code
      const discountCodes = (
        formDiscountCode ? [formDiscountCode] : []
      ) as string[];

      // Combine discount codes already applied on cart
      discountCodes.push(...inputs.discountCodes);

      result = await cart.updateDiscountCodes(discountCodes);
      break;
    }
    case CartForm.ACTIONS.GiftCardCodesAdd: {
      const formGiftCardCode = inputs.giftCardCode;

      const giftCardCodes = (
        formGiftCardCode ? [formGiftCardCode] : []
      ) as string[];

      result = await cart.addGiftCardCodes(giftCardCodes);
      break;
    }
    case CartForm.ACTIONS.GiftCardCodesRemove: {
      const appliedGiftCardIds = inputs.giftCardCodes as string[];
      result = await cart.removeGiftCardCodes(appliedGiftCardIds);
      break;
    }
    case CartForm.ACTIONS.BuyerIdentityUpdate: {
      result = await cart.updateBuyerIdentity({
        ...inputs.buyerIdentity,
      });
      break;
    }
    default:
      throw new Error(`${action} cart action is not defined`);
  }

  const cartId = result?.cart?.id;
  const headers = cartId ? cart.setCartId(result.cart.id) : new Headers();
  const {cart: cartResult, errors, warnings} = result;

  const redirectTo = formData.get('redirectTo') ?? null;
  if (typeof redirectTo === 'string') {
    status = 303;
    headers.set('Location', redirectTo);
  }

  return data(
    {
      cart: cartResult,
      errors,
      warnings,
      analytics: {
        cartId,
      },
    },
    {status, headers},
  );
}

type CartLine = OptimisticCartLine<CartApiQueryFragment>;

function cartLineForDisplay(line: CartLine): CartLine {
  const mock = mockLine(line.attributes?.find((a) => a.key === MOCK_LINE_ATTRIBUTE)?.value);
  if (!mock) return line;
  return {
    ...line,
    merchandise: {
      ...line.merchandise,
      selectedOptions: [
        {name: 'Colour', value: mock.colour},
        {name: 'Bundle', value: mock.bundle},
      ],
      image: mock.image,
      product: {...line.merchandise.product, title: mock.title, handle: 'alaro-indoor-cam'},
    },
    cost: {
      ...line.cost,
      amountPerQuantity: {amount: mock.price.toFixed(2), currencyCode: 'INR'},
      compareAtAmountPerQuantity: {amount: mock.compareAt.toFixed(2), currencyCode: 'INR'},
      totalAmount: {amount: (mock.price * line.quantity).toFixed(2), currencyCode: 'INR'},
    },
  } as CartLine;
}

/**
 * The full cart page (the static site's cart.html). The first line is shown large, with its colour and pack
 * editable in place (cartLinesUpdate with a new merchandiseId); any other lines are listed under it.
 * The camera product is loaded for the first line's options, so adjacentVariants holds exactly the variants
 * one tap away: the other colours in the same pack, and the other packs in the same colour.
 */
export async function loader({context}: Route.LoaderArgs) {
  const {cart, storefront, env} = context;
  const current = (await cart.get()) as CartApiQueryFragment | null;
  const first = current?.lines?.nodes?.[0];
  let product: AlaroProductFragment | null = null;
  if (isMockShop(env)) {
    const mock = mockLine(first?.attributes?.find((a) => a.key === MOCK_LINE_ATTRIBUTE)?.value);
    if (mock) {
      const result = await storefront.query(MOCK_SHOP_VARIANTS_QUERY, {
        variables: {handle: MOCK_SHOP_PRODUCT_HANDLE},
        cache: storefront.CacheShort(),
      });
      const ids: string[] = (result?.product?.variants?.nodes ?? []).map((v: {id: string}) => v.id);
      product = mockAlaroProduct(ids, [
        {name: 'Colour', value: mock.colour},
        {name: 'Bundle', value: mock.bundle},
      ]);
    }
    return {cart: current, product, mockShop: true};
  }
  if (first) {
    const r = await storefront
      .query(ALARO_PRODUCT_QUERY, {
        variables: {handle: first.merchandise.product.handle, selectedOptions: first.merchandise.selectedOptions},
        cache: storefront.CacheShort(),
      })
      .catch(() => null);
    product = r?.product ?? null;
  }
  return {cart: current, product, mockShop: false};
}

const ARROW = (
  <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const TRUCK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 6.5h11v9H3zM14 9.5h3.5l3 3v3H14" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);
const GST = 0.18;
const BIN = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M9 7V5h6v2M6.5 7l1 12.5h9l1-12.5" />
  </svg>
);
const PI = {viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true} as const;
const PERKS: [string, React.ReactNode][] = [
  [
    'COD Available',
    <svg key="cod" {...PI}>
      <rect x="3" y="6.5" width="18" height="11" rx="2" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M6.5 9.5v5M17.5 9.5v5" />
    </svg>,
  ],
  [
    'Free Shipping',
    <svg key="ship" {...PI}>
      <path d="M3 6.5h11v9H3zM14 9.5h3.5l3 3v3H14" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>,
  ],
  [
    '1-Year Warranty',
    <svg key="war" {...PI}>
      <path d="M12 3 5 5.5v5.8c0 4.3 2.9 7.6 7 9.2 4.1-1.6 7-4.9 7-9.2V5.5z" />
      <path d="M9 12l2 2 4-4" />
    </svg>,
  ],
  [
    '7-Day Replacement',
    <svg key="rep" {...PI}>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
      <path d="M4 3.5V8h4.5" />
      <path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" />
      <path d="M20 20.5V16h-4.5" />
    </svg>,
  ],
];
const PACK_INFO: Record<string, {note: string; tag?: string; best?: boolean; popular?: boolean; extra?: string}> = {
  '1': {note: 'Single purchase'},
  '2': {note: 'Bundle offer', tag: 'Most ordered', popular: true, extra: 'Save extra 20%'},
  '4': {note: 'Best-value bundle', tag: 'Best value', best: true, extra: 'Save extra 30%'},
};

const amount = (m?: {amount?: string | null} | null) => Number(m?.amount ?? 0);
const optionValue = (opts: Array<{name: string; value: string}>, names: RegExp) => opts.find((o) => names.test(o.name))?.value;
const COLOUR_RE = /^colou?r$/i;
const BUNDLE_RE = /^(bundle|pack|pack size)$/i;

export default function CartPage() {
  const {cart: original, product, mockShop} = useLoaderData<typeof loader>();
  const cart = useOptimisticCart(original);
  const lines = ((cart?.lines?.nodes ?? []) as CartLine[]).map(cartLineForDisplay);
  const count = cart?.totalQuantity ?? 0;
  const [sheetOpen, setSheetOpen] = useState(false);
  const [previewColour, setPreviewColour] = useState<string | null>(null);
  const firstLineId = lines[0]?.merchandise.id;

  useEffect(() => {
    setPreviewColour(null);
  }, [firstLineId]);

  if (!lines.length) {
    return (
      <main className="cart-page" id="main">
        <section aria-labelledby="cart-h">
          <div className="wrap">
            <div className="empty">
              <h2 id="cart-h">Your cart is empty.</h2>
              <p>The Alaro Indoor Cam is waiting where you left it.</p>
              <Link className="btn" to={PRODUCT_PATH} prefetch="intent">
                Continue shopping {ARROW}
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const [line, ...others] = lines;
  const currency = mockShop ? 'INR' : cart?.cost?.totalAmount?.currencyCode ?? line.cost?.totalAmount?.currencyCode ?? 'INR';
  const fmt = (n: number) => formatMoney(money(n, currency));
  const unitOf = (l: CartLine) => amount(l.cost?.amountPerQuantity);
  const compareOf = (l: CartLine) => Math.max(unitOf(l), amount(l.cost?.compareAtAmountPerQuantity));

  // order summary: prices include 18% GST; the rows show it split out, as in the design
  const mrp = lines.reduce((s, l) => s + compareOf(l) * l.quantity, 0);
  const total = (mockShop ? 0 : amount(cart?.cost?.totalAmount)) || lines.reduce((s, l) => s + unitOf(l) * l.quantity, 0);
  const subtotal = Math.round(total / (1 + GST));
  const saved = Math.max(0, mrp - total);

  const cartColourName = optionValue(line.merchandise.selectedOptions, COLOUR_RE);
  const colourName = previewColour ?? cartColourName;
  const selectedColourVariant = colourName && product
    ? variantWith(product, line, colourOption(product.options)?.name ?? '', colourName)
    : undefined;
  const showingUnavailableColour = !!colourName && (!selectedColourVariant || !selectedColourVariant.availableForSale);
  const bundle = optionValue(line.merchandise.selectedOptions, BUNDLE_RE);

  return (
    <main className="cart-page" id="main">
      <section aria-labelledby="cart-h">
        <div className="wrap">
          <div className="pdp">
            <Gallery colour={colourName} title={line.merchandise.product.title} />

            <div className="pd">
              <p className="pd-kicker">
                <span>Your cart</span>
                <span className="dot" aria-hidden="true" />
                <span className="num">
                  {count} item{count === 1 ? '' : 's'}
                </span>
              </p>
              <h1 id="cart-h">{line.merchandise.product.title}</h1>
              <p className="lede">See more. Miss less.</p>
              <p className="pd-price">
                <b className="num">{fmt(unitOf(line))}</b>
                {compareOf(line) > unitOf(line) && <s className="num">{fmt(compareOf(line))}</s>}
                <small>Inclusive of 18% GST</small>
              </p>

              <div className={`pd-sec pd-row${line.isOptimistic ? ' is-busy' : ''}`}>
                <div className="pd-col">
                  <p className="pd-label">
                    Colour {colourName && <span>{colourName}</span>}
                  </p>
                  <Swatches
                    line={line}
                    product={product}
                    selectedColour={colourName}
                    mockShop={mockShop}
                    onSelectUnavailable={setPreviewColour}
                    onSelectAvailable={() => setPreviewColour(null)}
                  />
                </div>
                {!showingUnavailableColour && (
                  <div className="pd-col">
                    <p className="pd-label">Quantity</p>
                    <div className="pd-qty">
                      <Qty line={line} />
                      <CartForm route="/cart" action={CartForm.ACTIONS.LinesRemove} inputs={{lineIds: [line.id]}}>
                        <button className="link remove" type="submit" disabled={line.isOptimistic}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 7h16M9 7V5h6v2M6.5 7l1 12.5h9l1-12.5" />
                          </svg>
                          Remove
                        </button>
                      </CartForm>
                    </div>
                  </div>
                )}
              </div>

              {!showingUnavailableColour &&
                (bundle ? (
                  <Packs line={line} product={product} current={bundle} fmt={fmt} mockShop={mockShop} />
                ) : (
                  <QtyPacks line={line} unit={unitOf(line)} compare={compareOf(line)} fmt={fmt} />
                ))}

              {!showingUnavailableColour && others.length > 0 && (
                <div className="pd-sec pd-more">
                  <p className="pd-label">Also in your cart</p>
                  <ul>
                    {others.map((l) => (
                      <li key={l.id} className={l.isOptimistic ? 'is-busy' : undefined}>
                        <span>
                          {l.merchandise.product.title}
                          <small>
                            {l.merchandise.selectedOptions
                              .filter((o) => o.value !== 'Default Title')
                              .map((o) => (BUNDLE_RE.test(o.name) ? bundleLabel(o.value) : o.value))
                              .join(' · ')}
                          </small>
                        </span>
                        <span className="pd-qty">
                          <Qty line={l} />
                          <b className="num">{fmt(unitOf(l) * l.quantity)}</b>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pd-ai">
                <span className="ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.79 7.30L17.34 7.07 16.97 6.94 16.44 6.84 15.78 6.82 15.57 6.74 15.42 6.64 15.28 6.47 15.19 6.27 15.17 6.12 15.15 5.49 15.04 4.96 14.90 4.59 14.69 4.18 14.40 3.80 14.01 3.42 13.56 3.11 13.07 2.89 12.55 2.75 12.00 2.70 11.46 2.75 10.93 2.88 10.44 3.11 9.99 3.42 9.60 3.80 9.30 4.21 11.29 8.48 12.00 7.77 13.52 9.29ZM6.21 12.70L6.66 12.93 7.03 13.06 7.56 13.16 8.22 13.18 8.40 13.24 8.58 13.36 8.72 13.53 8.81 13.73 8.83 13.88 8.85 14.51 8.96 15.04 9.10 15.41 9.31 15.82 9.60 16.20 9.99 16.58 10.43 16.88 10.93 17.11 11.45 17.25 12.00 17.30 12.54 17.25 13.07 17.12 13.56 16.89 14.01 16.58 14.40 16.20 14.70 15.79 12.71 11.52 12.00 12.23 10.48 10.71Z" />
                    <path
                      d="M8.83 6.15L8.77 6.37 8.68 6.53 8.56 6.66 8.40 6.76 8.19 6.82 7.57 6.84 7.10 6.92 6.59 7.10 6.11 7.36 5.74 7.65 5.42 7.99 5.15 8.37 4.94 8.79 4.84 9.08 4.76 9.38 4.70 9.92 4.73 10.46 4.86 10.99 5.07 11.49 5.38 11.96 5.75 12.36 6.21 12.70 10.48 10.71 9.77 10.00 11.29 8.48 9.30 4.21 9.07 4.66 8.92 5.11 8.84 5.57ZM14.70 15.79L14.93 15.34 15.06 14.97 15.16 14.44 15.18 13.78 15.26 13.57 15.36 13.42 15.53 13.28 15.73 13.19 15.88 13.17 16.51 13.15 17.04 13.04 17.41 12.90 17.82 12.69 18.20 12.40 18.58 12.01 18.88 11.57 19.11 11.07 19.25 10.55 19.30 10.00 19.25 9.46 19.12 8.93 18.89 8.44 18.58 7.99 18.20 7.60 17.79 7.30 13.52 9.29 14.23 10.00 12.71 11.52Z"
                      fillOpacity=".72"
                    />
                  </svg>
                </span>
                <div className="ai-txt">
                  <div className="ai-head">
                    <b>Alaro AI Premium subscription included</b>
                    <span className="ai-price">
                      <span className="free">FREE</span>
                    </span>
                  </div>
                  <p>
                    Your first month. Starts when you set up your camera in the alaro app.
                    <br />
                    Nothing extra to pay today.
                  </p>
                </div>
              </div>
              <p className="ai-note">Few advanced features require a paid subscription plan.</p>
              <ul className="pd-perks" aria-label="Included with your order">
                {PERKS.map(([label, icon]) => (
                  <li key={label}>
                    {icon}
                    {label}
                  </li>
                ))}
              </ul>

              <div className="pd-sec pd-sum" aria-label="Order summary">
                <p className="pd-label">Order summary</p>
                <ul className="sum-items">
                  {lines.map((l) => (
                    <li key={`i-${l.id}`} className={l.isOptimistic ? 'is-busy' : undefined}>
                      <span className="si-name">
                        {l.quantity} × {l === line ? 'Individual camera' : l.merchandise.product.title}
                        <small>
                          {l.quantity} camera{l.quantity === 1 ? '' : 's'}
                        </small>
                      </span>
                      <CartForm route="/cart" action={CartForm.ACTIONS.LinesRemove} inputs={{lineIds: [l.id]}}>
                        <button className="si-del" type="submit" aria-label={`Remove ${l.merchandise.product.title}`} disabled={l.isOptimistic}>
                          {BIN}
                        </button>
                      </CartForm>
                      <span className="si-price">
                        <b className="num">{fmt(unitOf(l) * l.quantity)}</b>
                        {compareOf(l) > unitOf(l) && <s className="num">{fmt(compareOf(l) * l.quantity)}</s>}
                      </span>
                    </li>
                  ))}
                </ul>
                <dl className="rows sum-count">
                  <div className="row">
                    <dt>Total cameras</dt>
                    <dd className="num">{count}</dd>
                  </div>
                </dl>
                <dl className="rows">
                  {lines.map((l) => (
                    <div className="row" key={`m-${l.id}`}>
                      <dt>
                        MRP ({l.quantity} × {fmt(compareOf(l))})
                      </dt>
                      <dd>{compareOf(l) > unitOf(l) ? <s>{fmt(compareOf(l) * l.quantity)}</s> : fmt(compareOf(l) * l.quantity)}</dd>
                    </div>
                  ))}
                  {lines.map((l) => (
                    <div className="row" key={`p-${l.id}`}>
                      <dt>
                        Price ({l.quantity} × {fmt(Math.round(unitOf(l) / (1 + GST)))})
                      </dt>
                      <dd>{fmt(Math.round((unitOf(l) * l.quantity) / (1 + GST)))}</dd>
                    </div>
                  ))}
                  <div className="row">
                    <dt>Subtotal</dt>
                    <dd>{fmt(subtotal)}</dd>
                  </div>
                  <div className="row">
                    <dt>GST (18%)</dt>
                    <dd>{fmt(total - subtotal)}</dd>
                  </div>
                  <div className="row">
                    <dt>Alaro AI Premium (30 days)</dt>
                    <dd className="free">FREE</dd>
                  </div>
                  <div className="row total">
                    <dt>
                      Total payable<small>Including GST</small>
                    </dt>
                    <dd className="num">{fmt(total)}</dd>
                  </div>
                  {saved > 0 && (
                    <div className="row saving">
                      <dt>Your total savings</dt>
                      <dd>{fmt(saved)}</dd>
                    </div>
                  )}
                </dl>
                <div className="pd-eta">
                  {TRUCK}
                  <div>
                    <b>Delivery in 3–7 business days</b>
                    <p>Estimated arrival dates are indicative and not guaranteed.</p>
                  </div>
                </div>
                <div className="actions">
                  <button className="btn lg block" type="button" disabled={!cart?.checkoutUrl || showingUnavailableColour} onClick={() => goToCheckout(cart)}>
                    Proceed to checkout {ARROW}
                  </button>
                </div>
              </div>

              <Accordion onWarranty={() => window.dispatchEvent(new Event('alaro:open-warranty'))} />
            </div>
          </div>
        </div>
      </section>
      <CartSectionNav />
      <CartUseCases />
      <div className="cart-product-features" id="specs">
        <Fx manual />
      </div>
      <CartStorage />
      <div className="cart-product-privacy" id="privacy">
        <Privacy />
      </div>
      {product && (
        <div className="cart-why">
          <WhyAlaro product={product} />
        </div>
      )}
      <CheckoutSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        cart={cart}
        lines={lines}
        product={product}
        count={count}
        fmt={fmt}
        unitOf={unitOf}
        compareOf={compareOf}
        totals={{mrp, total, subtotal, saved}}
      />
    </main>
  );
}

function CartSectionNav() {
  const [activeSection, setActiveSection] = useState('use-cases');
  const sections = [
    {id: 'use-cases', target: 'use-cases', label: 'Use cases'},
    {id: 'specs', target: 'specs', label: 'Specs'},
    {id: 'storage', target: 'storage', label: 'Storage'},
    {id: 'privacy', target: 'privacy', label: 'Privacy'},
    {id: 'compare', target: 'p-why', label: 'Compare'},
  ];

  useEffect(() => {
    const observedSections = sections
      .map(({id, target}) => ({id, element: document.getElementById(target)}))
      .filter((section): section is {id: string; element: HTMLElement} => !!section.element);
    const updateActiveSection = () => {
      let active: (typeof observedSections)[number] | undefined;
      for (let index = observedSections.length - 1; index >= 0; index -= 1) {
        if (observedSections[index].element.getBoundingClientRect().top <= 150) {
          active = observedSections[index];
          break;
        }
      }
      setActiveSection((active ?? observedSections[0])?.id ?? 'use-cases');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, {passive: true});
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  function navigateToSection(target: string, id: string) {
    setActiveSection(id);
    document.getElementById(target)?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  return (
    <nav className="cart-section-nav" aria-label="Alaro Camera sections">
      {sections.map(({id, target, label}) => (
        <button
          key={id}
          type="button"
          className={activeSection === id ? 'on' : undefined}
          aria-pressed={activeSection === id}
          onClick={() => navigateToSection(target, id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

/** One large photo over two smaller ones, in the line's colour (design photos from the static site). */
function Gallery({colour, title}: {colour?: string; title: string}) {
  const key = colourKey(colour);
  const shots = [
    {file: 'col-highangle', alt: `The ${title} from a high angle, under a soft band of light`},
    {file: 'col-front', alt: `The ${title} from the front`},
    {file: 'col-side', alt: `The ${title} from the side`},
  ];
  const [main, setMain] = useState(0);
  const thumbs = shots.map((_, i) => i).filter((i) => i !== main);
  return (
    <div className="gal" aria-label={`${title} photos`}>
      <figure className="gal-main">
        <img src={`/images/${shots[main].file}-${key}.jpg`} alt={shots[main].alt} />
      </figure>
      <div className="gal-thumbs">
        {thumbs.map((i) => (
          <button type="button" key={shots[i].file} onClick={() => setMain(i)} aria-label={`Show ${shots[i].file.replace('col-', '')} view`}>
            <img src={`/images/${shots[i].file}-${key}.jpg`} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Qty({line}: {line: CartLine}) {
  const {id, quantity, isOptimistic} = line;
  return (
    <div className="qty" role="group" aria-label="Quantity">
      <CartForm route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id, quantity: Math.max(0, quantity - 1)}]}}>
        <button type="submit" aria-label="Remove one" disabled={isOptimistic || quantity <= 1}>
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
  );
}

/** The variant that matches the line on every option except `name`, where it has `value`. */
function variantWith(product: AlaroProductFragment | null, line: CartLine, name: string, value: string): AlaroVariantFragment | undefined {
  if (!product) return undefined;
  const want = line.merchandise.selectedOptions.map((o) => (o.name === name ? {name, value} : o));
  const all = [product.selectedOrFirstAvailableVariant, ...(product.adjacentVariants ?? [])].filter(Boolean) as AlaroVariantFragment[];
  return all.find((v) => want.every((w) => v.selectedOptions.some((o) => o.name === w.name && o.value === w.value)));
}

/** Swap the line to another variant, keeping its quantity. */
function SwapForm({
  line,
  variant,
  mockShop = false,
  children,
}: {
  line: CartLine;
  variant?: AlaroVariantFragment;
  mockShop?: boolean;
  children: (disabled: boolean) => React.ReactNode;
}) {
  const nextMockValue = variant
    ? `${optionValue(variant.selectedOptions, COLOUR_RE) ?? ''}|${optionValue(variant.selectedOptions, BUNDLE_RE) ?? ''}`
    : '';
  const currentMockValue = line.attributes?.find((attribute) => attribute.key === MOCK_LINE_ATTRIBUTE)?.value;
  const needsMockUpdate = mockShop && !!variant && nextMockValue !== currentMockValue;
  const usable = !!variant && variant.availableForSale && (variant.id !== line.merchandise.id || needsMockUpdate);
  if (!usable) return <>{children(!variant?.availableForSale)}</>;
  const attributes = mockShop && variant
    ? [
        ...(line.attributes ?? [])
          .filter((attribute): attribute is {key: string; value: string} => !!attribute.key && attribute.value != null && attribute.key !== MOCK_LINE_ATTRIBUTE),
        {
          key: MOCK_LINE_ATTRIBUTE,
          value: nextMockValue,
        },
      ]
    : undefined;
  return (
    <CartForm route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id: line.id, merchandiseId: variant.id, quantity: line.quantity, ...(attributes ? {attributes} : {})}]}}>
      {children(false)}
    </CartForm>
  );
}

/** The cart lists the colours White, Black, Red (as in the design); any other colour keeps its place after them. */
const COLOUR_ORDER = ['white', 'black', 'charcoal', 'red'];
function byColourOrder<T extends {name: string}>(values: T[]): T[] {
  const rank = (n: string) => {
    const i = COLOUR_ORDER.findIndex((c) => n.toLowerCase().includes(c));
    return i < 0 ? COLOUR_ORDER.length : i;
  };
  return values.map((v, i) => ({v, i})).sort((a, b) => rank(a.v.name) - rank(b.v.name) || a.i - b.i).map((x) => x.v);
}

function Swatches({
  line,
  product,
  selectedColour,
  mockShop,
  onSelectUnavailable,
  onSelectAvailable,
}: {
  line: CartLine;
  product: AlaroProductFragment | null;
  selectedColour?: string;
  mockShop: boolean;
  onSelectUnavailable: (colour: string) => void;
  onSelectAvailable: () => void;
}) {
  const notify = useNotify();
  const opt = product && colourOption(product.options);
  const current = optionValue(line.merchandise.selectedOptions, COLOUR_RE);
  if (!opt) return null;
  const selected = selectedColour ?? current;
  const selectedOption = opt.optionValues.find((value) => value.name === selected);
  const selectedVariant = selected ? variantWith(product, line, opt.name, selected) : undefined;
  const selectedIsUnavailable = !!selected && (!selectedVariant || !selectedVariant.availableForSale);
  return (
    <div className="sw">
      <div role="radiogroup" aria-label="Colour">
        {byColourOrder(opt.optionValues).map((v) => {
          const variant = variantWith(product, line, opt.name, v.name);
          const on = v.name === selected;
          const unavailable = !variant || !variant.availableForSale;
          const button = (
            <button
              key={v.name}
              type={unavailable || v.name === current ? 'button' : 'submit'}
              role="radio"
              aria-checked={on}
              aria-label={`${v.name}${unavailable ? ', out of stock' : ''}`}
              title={unavailable ? `${v.name} (out of stock)` : v.name}
              style={{'--sw': swatchColour(v)} as React.CSSProperties}
              onClick={unavailable ? () => onSelectUnavailable(v.name) : onSelectAvailable}
            />
          );
          if (unavailable) {
            return button;
          }
          return (
            <SwapForm key={v.name} line={line} variant={variant} mockShop={mockShop}>
              {(disabled) =>
                disabled ? (
                  <button type="button" role="radio" aria-checked={on} aria-disabled="true" aria-label={v.name} style={{'--sw': swatchColour(v)} as React.CSSProperties} />
                ) : (
                  button
                )
              }
            </SwapForm>
          );
        })}
      </div>
      {selectedIsUnavailable && selected && (
        <div className="sw-stock-row">
          <NotifyButton
            className="v1c-buy"
            colour={selected}
            swatch={swatchColour(selectedOption ?? {name: selected})}
            notify={notify.open}
          />
          <p className="so-stock-message" aria-live="polite">
            <span className="so-stock-label">Out of stock</span>
            <span className="so-stock-copy">
            We’re not sure when {selected} will be back. <br />White is available if you’d like to order now.
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

function Packs({line, product, current, fmt, mockShop}: {line: CartLine; product: AlaroProductFragment | null; current: string; fmt: (n: number) => string; mockShop: boolean}) {
  const opt = product && bundleOption(product.options);
  if (!opt) return null;
  return (
    <div className={`pd-sec pd-packs${line.isOptimistic ? ' is-busy' : ''}`}>
      <p className="pd-label">Choose your pack</p>
      <div className="packs" role="radiogroup" aria-label="Pack size">
        {byColourOrder(opt.optionValues).map((v) => {
          const variant = variantWith(product, line, opt.name, v.name);
          const info = PACK_INFO[v.name] ?? {note: bundleLabel(v.name)};
          const n = Number(v.name) || 1;
          const price = amount(variant?.price);
          const compare = Math.max(price, amount(variant?.compareAtPrice));
          const on = v.name === current;
          return (
            <SwapForm key={v.name} line={line} variant={variant} mockShop={mockShop}>
              {(disabled) => (
                <button
                  type={on || disabled ? 'button' : 'submit'}
                  className={`pk${info.best ? ' pk-best' : ''}${info.popular ? ' pk-popular' : ''}`}
                  role="radio"
                  aria-checked={on}
                  aria-disabled={!on && disabled}
                >
                  {info.tag && <span className="pk-tag">{info.tag}</span>}
                  <span className="pk-head">
                    <span className="pk-n">
                      {n} Camera{n === 1 ? '' : 's'}
                    </span>
                    {info.extra && <span className="pk-extra">{info.extra}</span>}
                  </span>
                  {variant && (
                    <span className="pk-price">
                      <b className="num">{fmt(price)}</b>
                      {compare > price && <s className="num">{fmt(compare)}</s>}
                    </span>
                  )}
                  {compare > price && <span className="pk-save">You save {fmt(compare - price)}</span>}
                  {!on && disabled && <span className="pk-note pk-soon">Sold out</span>}
                </button>
              )}
            </SwapForm>
          );
        })}
      </div>
    </div>
  );
}

/** "Choose your pack" when the product has no pack option: 1, 2 or 4 cameras, chosen by setting the line's quantity. */
function QtyPacks({line, unit, compare, fmt}: {line: CartLine; unit: number; compare: number; fmt: (n: number) => string}) {
  return (
    <div className={`pd-sec pd-packs${line.isOptimistic ? ' is-busy' : ''}`}>
      <p className="pd-label">Choose your pack</p>
      <div className="packs" role="radiogroup" aria-label="Pack size">
        {(['1', '2', '4'] as const).map((k) => {
          const n = Number(k);
          const info = PACK_INFO[k];
          const on = line.quantity === n;
          const btn = (
            <button type={on ? 'button' : 'submit'} className={`pk${info.best ? ' pk-best' : ''}`} role="radio" aria-checked={on}>
              {info.tag && <span className="pk-tag">{info.tag}</span>}
              <span className="pk-n">
                {n} Camera{n === 1 ? '' : 's'}
              </span>
              <span className="pk-price">
                <b className="num">{fmt(unit * n)}</b>
                {compare > unit && <s className="num">{fmt(compare * n)}</s>}
              </span>
              {compare > unit && <span className="pk-save">You save {fmt((compare - unit) * n)}</span>}
            </button>
          );
          return on ? (
            <div key={k}>{btn}</div>
          ) : (
            <CartForm key={k} route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id: line.id, quantity: n}]}}>
              {btn}
            </CartForm>
          );
        })}
      </div>
      <p className="pk-foot">Bundle discount coming soon</p>
    </div>
  );
}

const ACC = [
  {
    id: 'specs',
    title: 'Key Specs',
    rows: [
      ['Video', '4MP, 2K'],
      ['Field of view', 'Around 110°'],
      ['Pan', '355°'],
      ['Tilt', '75°'],
      ['Night vision', 'Colour night vision'],
      ['Two-way talk', 'Built-in microphone and speaker'],
      ['Wi-Fi', 'Single-band 2.4 GHz'],
      ['Storage', 'Supports microSD card up to 256 GB (card not included). Optional paid Cloud plan.'],
    ],
  },
  {id: 'box', title: 'In the box', items: ['Alaro Camera', 'Power Adapter', 'Cable', 'Mount', 'Quick Start Guide']},
  {id: 'war', title: 'Warranty information', items: ['1-year limited product warranty.']},
  {
    id: 'ship',
    title: 'Shipping details',
    items: ['Free shipping on every order.', 'Pre-orders ship as soon as they are ready.', 'Customers receive an email notification before dispatch.'],
  },
  {
    id: 'support',
    title: 'Installation & Support',
    items: [
      'Installation is DIY: Set it up yourself with the alaro app.',
      'Paid installation is available in limited PIN codes.',
      'Need help with installation or setup? Email us at support@alaroworld.com',
    ],
  },
] as const;

/** Product information, collapsed by default. */
function Accordion({onWarranty}: {onWarranty: () => void}) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="pd-acc">
      {ACC.map((a) => {
        const on = open === a.id;
        return (
          <div className={`acc-item${on ? ' open' : ''}`} key={a.id}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`acc-${a.id}`} id={`acc-${a.id}-b`} onClick={() => setOpen(on ? null : a.id)}>
                {a.title}
                <i aria-hidden="true" />
              </button>
            </h3>
            <div className="acc-panel" id={`acc-${a.id}`} role="region" aria-labelledby={`acc-${a.id}-b`}>
              <div>
                {'rows' in a ? (
                  <dl>
                    {a.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                ) : a.id === 'war' ? (
                  <p className="acc-warranty">
                    {a.items[0]}{' '}
                    <button type="button" onClick={onWarranty}>
                      See warranty terms
                    </button>
                  </p>
                ) : a.id === 'support' ? (
                  <ul>
                    {a.items.map((item, index) => (
                      <li key={item}>
                        {index === 2 ? (
                          <>
                            Need help with installation or setup? Email us at{' '}
                            <a href="mailto:support@alaroworld.com">support@alaroworld.com</a>
                          </>
                        ) : (
                          item
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul>
                    {a.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const X = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/**
 * "Proceed to checkout" opens this sheet (the checkout drawer design from the static site's cart.html, .cd-* in
 * cart-drawer.css): the camera, quantity and pack, the AI Pro note, the price breakdown and the total.
 * "Continue to payment" goes on to checkout (goToCheckout, the GoKwik swap point).
 */
function CheckoutSheet({
  open,
  onClose,
  cart,
  lines,
  product,
  count,
  fmt,
  unitOf,
  compareOf,
  totals,
}: {
  open: boolean;
  onClose: () => void;
  cart: ReturnType<typeof useOptimisticCart<CartApiQueryFragment | null>>;
  lines: CartLine[];
  product: AlaroProductFragment | null;
  count: number;
  fmt: (n: number) => string;
  unitOf: (l: CartLine) => number;
  compareOf: (l: CartLine) => number;
  totals: {mrp: number; total: number; subtotal: number; saved: number};
}) {
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('cd-lock');
    const last = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('.cd-x')?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
      document.documentElement.classList.remove('cd-lock');
      last?.focus?.();
    };
  }, [open, onClose]);

  // the last line was removed while the sheet was open: nothing left to check out
  useEffect(() => {
    if (open && !lines.length) onClose();
  }, [open, lines.length, onClose]);

  const [first] = lines;
  const bundle = first && optionValue(first.merchandise.selectedOptions, BUNDLE_RE);
  const busy = lines.some((l) => l.isOptimistic);

  return (
    <div
      className={`cd-veil co-veil${open ? ' on' : ''}`}
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="cd" ref={panel} role="dialog" aria-modal="true" aria-labelledby="co-h" inert={!open}>
        <header className="cd-top">
          <div>
            <h2 id="co-h">Your cart</h2>
            <small>
              {count} item{count === 1 ? '' : 's'}
            </small>
          </div>
          <button className="cd-x" type="button" onClick={onClose} aria-label="Close">
            {X}
          </button>
        </header>

        <div className="cd-body" data-lenis-prevent>
          <ul className="cd-lines">
            {lines.map((l) => {
              const colour = optionValue(l.merchandise.selectedOptions, COLOUR_RE);
              const pack = optionValue(l.merchandise.selectedOptions, BUNDLE_RE);
              return (
                <li className={`cd-item${l.isOptimistic ? ' is-busy' : ''}`} key={l.id}>
                  <div className="cd-th">
                    <img src={`/images/col-highangle-${colourKey(colour)}.jpg`} alt="" />
                  </div>
                  <div className="cd-info">
                    <b>{l.merchandise.product.title}</b>
                    <small>
                      {colour && <i className="cd-sw" style={{background: swatchColour({name: colour})}} />}
                      {[colour, l !== first && pack ? bundleLabel(pack) : null].filter(Boolean).join(' · ')}
                    </small>
                    <div className="cd-qty" role="group" aria-label="Quantity">
                      <CartForm route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id: l.id, quantity: Math.max(1, l.quantity - 1)}]}}>
                        <button type="submit" aria-label="Remove one" disabled={l.isOptimistic || l.quantity <= 1}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M6 12h12" />
                          </svg>
                        </button>
                      </CartForm>
                      <output aria-live="polite">{l.quantity}</output>
                      <CartForm route="/cart" action={CartForm.ACTIONS.LinesUpdate} inputs={{lines: [{id: l.id, quantity: l.quantity + 1}]}}>
                        <button type="submit" aria-label="Add one" disabled={l.isOptimistic}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M12 6v12M6 12h12" />
                          </svg>
                        </button>
                      </CartForm>
                    </div>
                  </div>
                  <div className="cd-pr">
                    <b className="num">{fmt(unitOf(l) * l.quantity)}</b>
                    {compareOf(l) > unitOf(l) && <s className="num">{fmt(compareOf(l) * l.quantity)}</s>}
                  </div>
                </li>
              );
            })}
          </ul>

          {first && bundle && <SheetPacks line={first} product={product} current={bundle} fmt={fmt} />}

          <div className="cd-ai">
            <span className="cd-ai-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="#ffffff">
                <path d="M17.79 7.30L17.34 7.07 16.97 6.94 16.44 6.84 15.78 6.82 15.57 6.74 15.42 6.64 15.28 6.47 15.19 6.27 15.17 6.12 15.15 5.49 15.04 4.96 14.90 4.59 14.69 4.18 14.40 3.80 14.01 3.42 13.56 3.11 13.07 2.89 12.55 2.75 12.00 2.70 11.46 2.75 10.93 2.88 10.44 3.11 9.99 3.42 9.60 3.80 9.30 4.21 11.29 8.48 12.00 7.77 13.52 9.29ZM6.21 12.70L6.66 12.93 7.03 13.06 7.56 13.16 8.22 13.18 8.40 13.24 8.58 13.36 8.72 13.53 8.81 13.73 8.83 13.88 8.85 14.51 8.96 15.04 9.10 15.41 9.31 15.82 9.60 16.20 9.99 16.58 10.43 16.88 10.93 17.11 11.45 17.25 12.00 17.30 12.54 17.25 13.07 17.12 13.56 16.89 14.01 16.58 14.40 16.20 14.70 15.79 12.71 11.52 12.00 12.23 10.48 10.71Z" />
                <path
                  d="M8.83 6.15L8.77 6.37 8.68 6.53 8.56 6.66 8.40 6.76 8.19 6.82 7.57 6.84 7.10 6.92 6.59 7.10 6.11 7.36 5.74 7.65 5.42 7.99 5.15 8.37 4.94 8.79 4.84 9.08 4.76 9.38 4.70 9.92 4.73 10.46 4.86 10.99 5.07 11.49 5.38 11.96 5.75 12.36 6.21 12.70 10.48 10.71 9.77 10.00 11.29 8.48 9.30 4.21 9.07 4.66 8.92 5.11 8.84 5.57ZM14.70 15.79L14.93 15.34 15.06 14.97 15.16 14.44 15.18 13.78 15.26 13.57 15.36 13.42 15.53 13.28 15.73 13.19 15.88 13.17 16.51 13.15 17.04 13.04 17.41 12.90 17.82 12.69 18.20 12.40 18.58 12.01 18.88 11.57 19.11 11.07 19.25 10.55 19.30 10.00 19.25 9.46 19.12 8.93 18.89 8.44 18.58 7.99 18.20 7.60 17.79 7.30 13.52 9.29 14.23 10.00 12.71 11.52Z"
                  fillOpacity=".72"
                />
              </svg>
            </span>
            <div>
              <b>A month of Alaro AI premium subscription included</b>
              <small>Starts when you set up your camera in the alaro app.</small>
            </div>
            <span className="cd-free">Free</span>
          </div>

          <div className="cd-sec">
            <p className="cd-label">Price details</p>
            <dl className="cd-rows">
              {lines.map((l) => (
                <div key={`m-${l.id}`}>
                  <dt>
                    MRP <span>({l.quantity} × {fmt(compareOf(l))})</span>
                  </dt>
                  <dd>{fmt(compareOf(l) * l.quantity)}</dd>
                </div>
              ))}
              {lines.map((l) => (
                <div key={`p-${l.id}`}>
                  <dt>
                    Price <span>({l.quantity} × {fmt(Math.round(unitOf(l) / (1 + GST)))})</span>
                  </dt>
                  <dd>{fmt(Math.round((unitOf(l) * l.quantity) / (1 + GST)))}</dd>
                </div>
              ))}
              <div>
                <dt>Subtotal</dt>
                <dd>{fmt(totals.subtotal)}</dd>
              </div>
              <div>
                <dt>GST (18%)</dt>
                <dd>{fmt(totals.total - totals.subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd className="free">Free</dd>
              </div>
            </dl>
          </div>
        </div>

        <footer className="cd-foot">
          <p className="cd-save">{totals.saved > 0 ? `You save ${fmt(totals.saved)} on MRP` : ''}</p>
          <div className="cd-tot">
            <span>
              Total payable<small>Including GST</small>
            </span>
            <b className="num">{fmt(totals.total)}</b>
          </div>
          <button className="cd-go" type="button" disabled={!cart?.checkoutUrl || busy} onClick={() => goToCheckout(cart)}>
            Continue to payment {ARROW}
          </button>
          <p className="cd-sec-note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
              <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
            Secure payment with GoKwik
          </p>
        </footer>
      </aside>
    </div>
  );
}

/** The pack cards in the checkout sheet: the same swap as the page's "Choose your pack", in the drawer's card style. */
function SheetPacks({line, product, current, fmt}: {line: CartLine; product: AlaroProductFragment | null; current: string; fmt: (n: number) => string}) {
  const opt = product && bundleOption(product.options);
  if (!opt) return null;
  return (
    <div className={`cd-sec${line.isOptimistic ? ' is-busy' : ''}`}>
      <p className="cd-label">Packs</p>
      <div className="cd-packs" role="radiogroup" aria-label="Pack size">
        {byColourOrder(opt.optionValues).map((v) => {
          const variant = variantWith(product, line, opt.name, v.name);
          const n = Number(v.name) || 1;
          const price = amount(variant?.price);
          const compare = Math.max(price, amount(variant?.compareAtPrice));
          const on = v.name === current;
          return (
            <SwapForm key={v.name} line={line} variant={variant}>
              {(disabled) => (
                <button type={on || disabled ? 'button' : 'submit'} className="cd-pk" role="radio" aria-checked={on} aria-disabled={!on && disabled}>
                  <b>
                    {n} Camera{n === 1 ? '' : 's'}
                  </b>
                  {variant && <span className="num">{fmt(price)}</span>}
                  {compare > price && <s className="num">{fmt(compare)}</s>}
                  {!on && disabled && <em>Sold out</em>}
                </button>
              )}
            </SwapForm>
          );
        })}
      </div>
    </div>
  );
}
