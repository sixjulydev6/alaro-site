/**
 * Site configuration: the one place for feature flags, navigation and the main product handle.
 */

/**
 * Feature flags. Pages that are not built yet stay hidden from the navigation, the phone menu and the footer.
 * Flip a flag to `true` once its route exists.
 */
export const FEATURES = {
  forFamily: true, // /for-family
  forBusiness: true, // /for-business
  ourStory: true, // /our-story
  contact: true, // /contact
  journal: true, // /journal (also the "Read" links on the homepage journal cards)
} as const;

export type FeatureKey = keyof typeof FEATURES;

/**
 * The camera's product handle in Shopify.
 * Until the real store is linked, the site runs on mock.shop, which has no camera: it shows a mock.shop product
 * with two options (Size, Color) so variants, prices and the cart can be exercised end to end.
 * Set PUBLIC_PRODUCT_HANDLE in .env (or change the default below) once the real product exists.
 */
export const DEFAULT_PRODUCT_HANDLE = 'alaro-indoor-cam';
export const MOCK_SHOP_PRODUCT_HANDLE = 'half-zip';

/** True until the real store is linked (no store domain, or the mock.shop sample store). */
export const isMockShop = (env?: {PUBLIC_STORE_DOMAIN?: string}) =>
  !env?.PUBLIC_STORE_DOMAIN || env.PUBLIC_STORE_DOMAIN.includes('mock.shop');

export function productHandle(env?: {PUBLIC_STORE_DOMAIN?: string; PUBLIC_PRODUCT_HANDLE?: string}) {
  if (env?.PUBLIC_PRODUCT_HANDLE) return env.PUBLIC_PRODUCT_HANDLE;
  return isMockShop(env) ? MOCK_SHOP_PRODUCT_HANDLE : DEFAULT_PRODUCT_HANDLE;
}

/** Path of the product page. Links use this; the product route accepts any handle. */
export const PRODUCT_PATH = '/products/alaro-indoor-cam';
export const PRE_ORDER_PATH = '/pre-order';

/** Main navigation, in order. Items with a `feature` only show when that flag is on. */
export const NAV_LINKS: Array<{label: string; to: string; feature?: FeatureKey}> = [
  {label: 'Product', to: PRODUCT_PATH},
  {label: 'For Family', to: '/for-family', feature: 'forFamily'},
  {label: 'For Business', to: '/for-business', feature: 'forBusiness'},
  {label: 'Our Story', to: '/our-story', feature: 'ourStory'},
  {label: 'Contact', to: '/contact', feature: 'contact'},
];

export const FOOTER_COLUMNS: Array<{
  title: string;
  links: Array<{label: string; to: string; feature?: FeatureKey; action?: 'cart' | 'warranty'}>;
}> = [
  {
    title: 'Product',
    links: [
      {label: 'Alaro Indoor Cam', to: PRODUCT_PATH},
      {label: 'For Family', to: '/for-family', feature: 'forFamily'},
      {label: 'For Business', to: '/for-business', feature: 'forBusiness'},
    ],
  },
  {
    title: 'Explore',
    links: [
      {label: 'Our Story', to: '/our-story', feature: 'ourStory'},
      {label: 'Journal', to: '/journal', feature: 'journal'},
      {label: 'FAQs', to: '/#fp-faq'},
      {label: 'Contact', to: '/contact', feature: 'contact'},
      {label: 'Cart', to: '/cart', action: 'cart'},
    ],
  },
  {
    title: 'Legal',
    links: [
      {label: 'Privacy Policy', to: '/policies/privacy-policy'},
      {label: 'Terms and Conditions', to: '/policies/terms-of-service'},
      {label: 'Warranty & Returns', to: '#warranty-returns', action: 'warranty'},
    ],
  },
];

export const isOn = (feature?: FeatureKey) => !feature || FEATURES[feature];

export const SITE = {
  name: 'alaro',
  title: 'alaro · The AI indoor camera that notices the little things',
  description:
    'alaro is an AI indoor camera for homes and shops in India. It notices the moments that matter, answers questions in plain words, and keeps your footage yours.',
  locale: 'en_IN',
};

/** App store links for the "Get the Alaro app" card on the product page. Replace with the real listings. */
export const APP_LINKS = {
  appStore: '#p-app',
  playStore: '#p-app',
};
