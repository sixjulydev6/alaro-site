/**
 * MOCK CONTENT: fallbacks for things mock.shop does not have.
 *
 * Everything here is used ONLY when the Storefront API returns nothing for it (no metafield, no metaobject).
 * Once the real store has the metafields/metaobjects listed in README-ALARO.md, this file can be deleted:
 * remove it and the `?? MOCK_*` fallbacks in app/lib/product-content.ts.
 *
 * The copy below is the copy the static site shipped with.
 */
import type {AlaroProductFragment, AlaroVariantFragment} from 'storefrontapi.generated';
import type {Coupon, FaqItem, InTheBoxItem, SpecGroup} from './product-content';

export const MOCK_FAQ: FaqItem[] = [
  {
    question: 'Do I need to be technical to set it up?',
    answer:
      'Not at all. Plug it in, scan the code in the app, and you’re done. If you’d like a hand, we can set it up with you over a call.',
  },
  {
    question: 'What does “ask in plain words” mean?',
    answer:
      'You can type something like “Show me the moments that made me smile this week” and alaro finds the clips and answers back.',
  },
  {
    question: 'Does it work on 5GHz Wi-Fi?',
    answer:
      'Yes. alaro works on 2.4GHz and 5GHz, and connects on the faster band for a steadier live view.',
  },
  {
    question: 'Can I fix it to a wall?',
    answer:
      'Yes. It stands on a shelf or table, or fixes flat to the wall with the plate in the box. Bracket and soffit mounts are coming as add-ons.',
  },
  {
    question: 'When will my pre-order ship?',
    answer:
      'We will email you with a date before it leaves, and shipping is free on every order.',
  },
  {
    question: 'What if it isn’t right for me?',
    answer: 'There is a 7 day replacement, and a 1 year warranty.',
  },
];

export const MOCK_SPECS: SpecGroup[] = [
  {id: 'camera', title: 'Camera', rows: [{label: 'Video', value: '4MP, 2K'}, {label: 'Field of view', value: 'Around 110°'}]},
  {id: 'movement', title: 'Movement', rows: [{label: 'Pan', value: '355°'}, {label: 'Tilt', value: '75°'}]},
  {id: 'connectivity', title: 'Connectivity', rows: [{label: 'Wi-Fi', value: 'Single-band'}]},
  {id: 'audio', title: 'Audio', rows: [{label: 'Two-way talk', value: 'Built-in microphone and speaker'}]},
  {id: 'design', title: 'Design', rows: [{label: 'Mounting', value: 'Tabletop or wall'}, {label: 'Colours', value: 'Black, Red, White'}]},
  {
    id: 'shipping',
    title: 'Shipping',
    rows: [
      {label: 'Delivery', value: 'Free shipping on every order'},
      {label: 'Pre-orders', value: 'Ship as soon as they’re ready, with an email before dispatch'},
    ],
  },
  {id: 'warranty', title: 'Warranty', rows: [{label: 'Warranty', value: '1 year'}, {label: 'Replacement', value: '7 days, if it isn’t right'}]},
  {
    id: 'privacy',
    title: 'Privacy',
    rows: [{label: 'Your footage', value: 'Yours. You choose what is kept, who can see it, and when to switch it off.'}],
  },
];

export const MOCK_IN_THE_BOX: InTheBoxItem[] = [
  {title: 'alaro home camera', note: '1 ×', image: '/images/alaro-camera-front.png', icon: 'camera'},
  {title: 'Wall-mount plate', note: 'With screws', icon: 'plate'},
  {title: 'Power adapter', note: '1 ×', icon: 'adapter'},
  {title: 'Screws & anchors', note: 'For the wall', icon: 'screws'},
];

/** Coupon cards in the cart. The codes must exist as discounts in Shopify Admin to actually apply. */
export const MOCK_COUPONS: Coupon[] = [
  {code: 'WELCOME10', title: '10% off your first alaro', description: 'For first orders.'},
  {code: 'BUNDLE2', title: '₹500 off a bundle of 2', description: 'When you pick the 2-camera bundle.'},
  {code: 'PREPAID5', title: 'Extra 5% off prepaid', description: 'Pay online at checkout.'},
];

/**
 * The static site's films and photos exist per camera colour: white, black (charcoal) and red.
 * A Shopify colour value is mapped to one of those keys by name; anything else uses the white films.
 */
export const COLOUR_KEYS: Record<string, 'white' | 'black' | 'red'> = {
  white: 'white',
  black: 'black',
  charcoal: 'black',
  red: 'red',
};

/** Swatch colours used when a colour value has no swatch in Shopify (from the static site). */
export const MOCK_SWATCHES: Record<string, string> = {
  white: '#F4F2EE',
  black: '#2B2B2E',
  charcoal: '#2B2B2E',
  red: '#C8291F',
};

/**
 * Option names. The real product is expected to have "Colour" and "Bundle" (values "1", "2", "4" or
 * "1 camera" / "Bundle of 2" / "Bundle of 4"). mock.shop products use "Color" and "Size", so those are
 * accepted as stand-ins until the real store is linked.
 */
export const COLOUR_OPTION_NAMES = ['colour', 'color'];
export const BUNDLE_OPTION_NAMES = ['bundle', 'pack', 'size' /* mock.shop stand-in */];

/* ---------------------------------------------------------------------------------------------------------------
 * MOCK PRODUCT: the Alaro Indoor Cam as the static site sold it, used only while running on mock.shop.
 * mock.shop has no camera, so its sample product would show clothing names, photos and CAD prices. Instead the pages
 * show this product. Each variant borrows a real mock.shop variant id so the Shopify cart still works end to end,
 * and cart lines carry MOCK_LINE_ATTRIBUTE so the cart drawer can show the camera instead of the borrowed item.
 * Values from the static site: ₹2,999 a camera (MRP ₹6,000, GST included), bundles of 1/2/4 at the same unit price
 * (cart.html CONFIG), White in stock, Charcoal and Red sold out (site-chrome.js).
 * ------------------------------------------------------------------------------------------------------------- */


export const MOCK_LINE_ATTRIBUTE = '_alaro_mock_variant';

/** Ids of real mock.shop variants to borrow for the cart. */
export const MOCK_SHOP_VARIANTS_QUERY = `#graphql
  query MockShopVariants($handle: String!) {
    product(handle: $handle) {
      variants(first: 20) {
        nodes {
          id
        }
      }
    }
  }
`;

const UNIT = 2999;
const UNIT_MRP = 6000;
const bundlePrice = (bundle: string) => {
  const quantity = Number(bundle) || 1;
  const discount = quantity === 2 ? 0.2 : quantity === 4 ? 0.3 : 0;
  return Math.round(UNIT * quantity * (1 - discount));
};
const COLOURS = [
  {name: 'White', key: 'white', swatch: '#F4F2EE', inStock: true},
  {name: 'Charcoal', key: 'black', swatch: '#2B2B2E', inStock: false},
  {name: 'Red', key: 'red', swatch: '#C8291F', inStock: false},
] as const;
const BUNDLES = ['1', '2', '4'] as const;

const inr = (n: number) => ({amount: n.toFixed(1), currencyCode: 'INR' as const});
const image = (key: string) => ({
  id: `mock-image-${key}`,
  url: `/images/col-front-${key}.jpg`,
  altText: `The ${key === 'black' ? 'charcoal' : key} Alaro Indoor Cam from the front`,
  width: 1600,
  height: 1600,
});

export type MockLine = {title: string; colour: string; bundle: string; image: ReturnType<typeof image>; price: number; compareAt: number};

/** What a cart line tagged with MOCK_LINE_ATTRIBUTE ("White|2") stands for. */
export function mockLine(value?: string | null): MockLine | null {
  if (!value) return null;
  const [colourName, bundle] = value.split('|');
  const c = COLOURS.find((x) => x.name === colourName);
  if (!c || !BUNDLES.includes(bundle as (typeof BUNDLES)[number])) return null;
  const n = Number(bundle);
  return {title: 'Alaro Camera', colour: c.name, bundle, image: image(c.key), price: bundlePrice(bundle), compareAt: UNIT_MRP * n};
}

/**
 * The camera as a Storefront API product (same shape as the ALARO_PRODUCT_QUERY result), with the variant chosen
 * from the URL (?Colour=White&Bundle=2).
 */
export function mockAlaroProduct(
  borrowedVariantIds: string[],
  selectedOptions: Array<{name: string; value: string}>,
): AlaroProductFragment {
  const want = (name: string) => selectedOptions.find((o) => o.name.toLowerCase() === name.toLowerCase())?.value;
  const variants: AlaroVariantFragment[] = [];
  COLOURS.forEach((c, ci) =>
    BUNDLES.forEach((b, bi) => {
      const n = Number(b);
      variants.push({
        id: borrowedVariantIds[(ci * BUNDLES.length + bi) % Math.max(1, borrowedVariantIds.length)] ?? `mock-${c.key}-${b}`,
        title: `${c.name} / ${b}`,
        availableForSale: c.inStock,
        sku: `ALARO-CAM-${c.key.toUpperCase()}-${b}`,
        price: inr(bundlePrice(b)),
        compareAtPrice: inr(UNIT_MRP * n),
        selectedOptions: [
          {name: 'Colour', value: c.name},
          {name: 'Bundle', value: b},
        ],
        image: image(c.key),
        product: {handle: 'alaro-indoor-cam', title: 'Alaro Camera'},
      } as AlaroVariantFragment);
    }),
  );
  const byOptions = (colour?: string, bundle?: string) =>
    variants.find((v) => v.selectedOptions[0].value === colour && v.selectedOptions[1].value === bundle);
  const selected =
    byOptions(want('Colour') ?? 'White', want('Bundle') ?? '1') ?? byOptions('White', want('Bundle') ?? '1') ?? variants[0];

  return {
    id: 'gid://shopify/Product/mock-alaro-indoor-cam',
    handle: 'alaro-indoor-cam',
    title: 'Alaro Camera',
    description:
      'alaro is an AI indoor camera that notices the little things: 2K video, 355° pan and 75° tilt, two-way talk, and answers to questions in plain words. Your footage stays yours.',
    vendor: 'alaro',
    // every colour exists in every bundle; only White is in stock (Hydrogen's option encoding)
    encodedVariantExistence: 'v1_0:0-2,1:0-2,2:0-2,',
    encodedVariantAvailability: 'v1_0:0-2,',
    featuredImage: image('white'),
    images: {nodes: COLOURS.map((c) => image(c.key))},
    options: [
      {
        name: 'Colour',
        optionValues: COLOURS.map((c) => ({
          name: c.name,
          firstSelectableVariant: byOptions(c.name, '1'),
          swatch: {color: c.swatch, image: null},
        })),
      },
      {
        name: 'Bundle',
        optionValues: BUNDLES.map((b) => ({name: b, firstSelectableVariant: byOptions(selected.selectedOptions[0].value, b), swatch: null})),
      },
    ],
    selectedOrFirstAvailableVariant: selected,
    adjacentVariants: variants,
    priceRange: {minVariantPrice: inr(UNIT)},
    seo: {title: 'Alaro Camera · alaro', description: null},
    specs: null,
    inTheBox: null,
    faq: null,
  } as unknown as AlaroProductFragment;
}
