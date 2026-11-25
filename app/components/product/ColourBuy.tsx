import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {useFetcher, useNavigate, useRouteLoaderData} from 'react-router';
import {CartForm, getProductOptions, useOptimisticVariant, type MappedProductOptions} from '@shopify/hydrogen';
import type {AlaroProductFragment} from 'storefrontapi.generated';
import {SiteImage} from '~/components/SiteImage';
import {useCartUI} from '~/components/cart/CartUI';
import {BELL, useNotify} from '~/components/site/Notify';
import {MOCK_LINE_ATTRIBUTE} from '~/lib/mock-content';
import type {RootLoader} from '~/root';
import {bridge} from '~/lib/dom-scope';
import {formatMoney, money} from '~/lib/money';
import {bundleLabel, bundleOption, colourKey, colourOption, swatchColour} from '~/lib/product-content';

type Mode = 'home' | 'product' | 'preorder';

/* The colour renders from the static site (one per camera colour). Design assets, not product data. */
const SHOTS = [
  {cls: 'v1c-a', pos: '50% 62%', file: 'col-front', alt: 'from the front, against a blue sky'},
  {cls: 'v1c-b', pos: '50% 62%', file: 'col-side', alt: 'from the side'},
] as const;
const KEYS = ['white', 'black', 'red'] as const;
const KEY_NAME = {white: 'white', black: 'charcoal', red: 'red'};

/**
 * "Every colour is a vibe. Pick yours." The colour, bundle/quantity, price and buy button.
 * Options, prices and availability come from the Storefront API product; the selected variant lives in the URL
 * (?Colour=Red&Bundle=2), so it can be shared and the server renders the right price.
 */
export function ColourBuy({product, mode}: {product: AlaroProductFragment; mode: Mode}) {
  const navigate = useNavigate();
  const {open} = useCartUI();
  const notify = useNotify();
  const variant = useOptimisticVariant(product.selectedOrFirstAvailableVariant, product.adjacentVariants);
  const options = getProductOptions({...product, selectedOrFirstAvailableVariant: variant} as never) as MappedProductOptions[];
  const colourOpt = colourOption(options);
  const bundleOpt = bundleOption(options);
  const colourValue = colourOpt?.optionValues.find((v) => v.selected);
  const key = colourKey(colourValue?.name);
  const [qty, setQty] = useState(1);
  const isHome = mode === 'home';
  const onCls = isHome ? 'on' : 'cur';
  const swatches = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLParagraphElement>(null);

  // the product page's films follow the colour (see behaviours/product.ts)
  useEffect(() => {
    if (mode === 'product') window.dispatchEvent(new CustomEvent('alaro:colour', {detail: key}));
  }, [key, mode]);

  const pick = (variantUriQuery: string) =>
    navigate(`?${variantUriQuery}`, {replace: true, preventScrollReset: true});

  const price = variant?.price;
  const compare = variant?.compareAtPrice && Number(variant.compareAtPrice.amount) > Number(price?.amount ?? 0) ? variant.compareAtPrice : null;
  const times = (m: typeof price, n: number) => (m ? money(Number(m.amount) * n, m.currencyCode) : null);
  const available = !!variant?.availableForSale;
  // the homepage sells by quantity (one camera each, like the static site); the product pages by bundle
  const units = isHome ? qty : 1;

  // the sold-out note sits beside the swatches (static site: site-chrome.js), on its own line only when there is no room
  useLayoutEffect(() => {
    const n = note.current;
    const g = swatches.current;
    if (!n || !g) return;
    const place = () => {
      n.classList.remove('so-float');
      Object.assign(n.style, {left: '', top: '', width: '', whiteSpace: ''});
      if (n.hidden || !g.offsetParent) return;
      const box = n.parentElement!;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      n.classList.add('so-float');
      const bs = [...g.querySelectorAll('button')];
      const gr = (bs[bs.length - 1] || g).getBoundingClientRect();
      const gt = (bs[0] || g).getBoundingClientRect();
      const br = box.getBoundingClientRect();
      const nr = n.getBoundingClientRect();
      const left = gr.right - br.left + 16;
      const room = br.width - left;
      if (nr.width > room) {
        if (room < 150) {
          n.classList.remove('so-float');
          return;
        }
        Object.assign(n.style, {width: `${room}px`, whiteSpace: 'normal'});
      }
      const nh = n.getBoundingClientRect().height;
      Object.assign(n.style, {left: `${left}px`, top: `${gt.top - br.top + (gt.height - nh) / 2}px`});
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [available, colourValue?.name]);

  const shot = (file: string, alt: string, pos: string) =>
    KEYS.map((k) => (
      <SiteImage
        key={k}
        className={`cv${k === key ? ` ${onCls}` : ''}`}
        {...(isHome ? {'data-c': k} : {'data-k': k})}
        src={`/images/${file}-${k}.jpg`}
        alt={`The ${KEY_NAME[k]} Alaro Indoor Cam ${alt}`}
        style={{objectPosition: pos}}
        loading="lazy"
      />
    ));

  const ids = isHome
    ? {section: 'v1-colour', h: 'v1c-h', total: 'v1c-total', mrp: 'v1c-mrp', qty: 'v1c-qty'}
    : {section: 'p-camera', h: 'ppc-h', total: undefined, mrp: undefined, qty: 'ppc-qty'};
  const swatchOf = (name?: string) => colourOpt?.optionValues.find((v) => v.name === name);

  return (
    <section className={isHome ? 'v1x v1-colour' : 'pp-colour'} id={ids.section} aria-labelledby={ids.h}>
      <div className="v1c-wrap" id={isHome ? undefined : 'ppc-media'}>
        <div className="v1c-left">
          <div className="v1c-pair">
            {SHOTS.map((s) => (
              <figure className={s.cls} key={s.cls}>
                {shot(s.file, s.alt, s.pos)}
              </figure>
            ))}
          </div>
          <div className="v1c-copy">
            <h2 id={ids.h}>{mode === 'preorder' ? 'Pre-order yours. Pick a colour.' : 'Every colour is a vibe. Pick yours.'}</h2>
            <p className="v1c-price">
              <span id={ids.total}>{formatMoney(times(price, units))}</span>
              {compare && <s id={ids.mrp}>MRP {formatMoney(times(compare, units))}</s>}
              {isHome && <small id="v1c-each">{units > 1 && price ? `${formatMoney(price)} each` : ''}</small>}
            </p>
            <p className="px-gst">Inclusive of 18% GST</p>
            <p className="v1c-inc" id={isHome ? undefined : 'ppc-note'}>
              {isHome
                ? 'Includes the camera, power adapter, mount and a quick-start card. The app is free.'
                : 'Camera, power adapter, mount and quick-start card included.'}
            </p>

            {colourOpt && colourOpt.optionValues.length > 1 && (
              <>
                <div className={isHome ? 'v1c-sw' : 'ppc-sw'}>
                  <p>
                    {'Colour '}
                    <b className={isHome ? 'v1c-name' : undefined} id={isHome ? undefined : 'ppc-colour'} aria-live="polite">
                      {colourValue?.name}
                    </b>
                  </p>
                  <div role="radiogroup" aria-label="Colour" ref={swatches}>
                    {colourOpt.optionValues.map((v) => (
                      <button
                        key={v.name}
                        type="button"
                        role="radio"
                        className={v.available ? undefined : 'sw-sold'}
                        aria-checked={v.selected}
                        aria-label={v.name}
                        data-c={colourKey(v.name)}
                        data-n={v.name}
                        disabled={!v.exists}
                        style={{'--sw': swatchColour(v)}}
                        onClick={() => !v.selected && pick(v.variantUriQuery)}
                      />
                    ))}
                  </div>
                </div>
                <p className="so-note" ref={note} hidden={available} aria-live="polite">
                  {!available && (
                    <>
                      <span>Sold out</span>
                      {colourValue?.name} is currently sold out.
                    </>
                  )}
                </p>
              </>
            )}

            <div className={`v1c-buyrow${isHome ? '' : ' pd-cta'}`}>
              <label className={`v1c-qty${available ? '' : ' so-hide'}`}>
                <span className="sr-only">{isHome || !bundleOpt ? 'Quantity' : 'How many cameras'}</span>
                {!isHome && bundleOpt && bundleOpt.optionValues.length > 1 ? (
                  <select
                    id={ids.qty}
                    aria-label="How many cameras"
                    value={bundleOpt.optionValues.find((v) => v.selected)?.name}
                    onChange={(e) => {
                      const v = bundleOpt.optionValues.find((o) => o.name === e.target.value);
                      if (v) pick(v.variantUriQuery);
                    }}
                  >
                    {bundleOpt.optionValues.map((v) => (
                      <option key={v.name} value={v.name} disabled={!v.exists}>
                        {bundleLabel(v.name)}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select id={ids.qty} aria-label="Quantity" value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        Qty {n}
                      </option>
                    ))}
                  </select>
                )}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </label>
              {available ? (
                <BuyButton
                  variantId={variant?.id}
                  selectedVariant={variant}
                  quantity={units}
                  className="v1c-buy"
                  label={isHome ? 'Pre-order now' : 'Pre-book now'}
                  onAdded={() => {
                    open();
                    const toast = bridge.__ppToast as ((m: string) => void) | undefined;
                    toast?.(`Added to cart · ${product.title}${colourValue ? `, ${colourValue.name}` : ''}`);
                  }}
                  labelWrap={!isHome}
                />
              ) : (
                <span className="so-row">
                  <NotifyButton className="v1c-buy" colour={colourValue?.name} swatch={swatchColour(swatchOf(colourValue?.name) ?? {name: colourValue?.name ?? ''})} notify={notify.open} />
                </span>
              )}
            </div>
          </div>
        </div>
        <figure className="v1c-c">
          <div className="v1c-cimg">{shot('col-highangle', 'from a high angle, under a soft band of light', '50% 58%')}</div>
        </figure>
      </div>
    </section>
  );
}

/** The orange "Notify me" that replaces a buy button while the chosen colour is sold out. */
export function NotifyButton({
  className,
  colour,
  swatch,
  notify,
}: {
  className?: string;
  colour?: string;
  swatch?: string;
  notify: (t: {key: string; name: string; swatch?: string}) => void;
}) {
  return (
    <button
      type="button"
      className={`${className ?? ''} so-bell`}
      onClick={() => notify({key: colourKey(colour), name: colour ?? 'This colour', swatch})}
    >
      {BELL}
      <span>Notify me</span>
    </button>
  );
}

/**
 * Adds a variant to the Shopify cart (the same request CartForm makes: POST /cart with cartFormInput), then calls
 * onAdded (opens the drawer). A plain button, not a <form>, so it sits in the original flex layouts untouched.
 */
export function BuyButton({
  variantId,
  selectedVariant,
  quantity = 1,
  disabled,
  className,
  label,
  onAdded,
  labelWrap,
  bare,
}: {
  variantId?: string;
  selectedVariant?: unknown;
  quantity?: number;
  disabled?: boolean;
  className?: string;
  label: string;
  onAdded?: () => void;
  labelWrap?: boolean;
  bare?: boolean;
}) {
  const fetcher = useFetcher({key: `buy-${variantId ?? 'none'}`});
  const mockShop = useRouteLoaderData<RootLoader>('root')?.mockShop;
  const opts = (selectedVariant as {selectedOptions?: Array<{name: string; value: string}>} | undefined)?.selectedOptions;
  // mock.shop only: say which mock camera this borrowed variant stands for (see mock-content.ts)
  const attributes = mockShop && opts ? [{key: MOCK_LINE_ATTRIBUTE, value: opts.map((o) => o.value).join('|')}] : undefined;
  const pending = useRef(false);
  useEffect(() => {
    if (pending.current && fetcher.state === 'idle') {
      pending.current = false;
      if (fetcher.data) onAdded?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher.state, fetcher.data]);
  const busy = fetcher.state !== 'idle';
  const add = () => {
    if (!variantId) return;
    pending.current = true;
    fetcher.submit(
      {
        [CartForm.INPUT_NAME]: JSON.stringify({
          action: CartForm.ACTIONS.LinesAdd,
          inputs: {lines: [{merchandiseId: variantId, quantity, selectedVariant, ...(attributes ? {attributes} : {})}]},
        }),
      },
      {method: 'POST', action: '/cart'},
    );
  };
  const arrow = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
  return (
    <button className={className} type="button" onClick={add} disabled={disabled || busy || !variantId} aria-busy={busy}>
      {bare ? label : labelWrap ? <span className="btn-label">{label}</span> : `${label} `}
      {!bare && arrow}
    </button>
  );
}
