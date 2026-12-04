import {Analytics, getShopAnalytics, useNonce} from '@shopify/hydrogen';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useMatches,
  useRouteLoaderData,
} from 'react-router';
import type {Route} from './+types/root';
import favicon from '~/assets/favicon.svg?no-inline';
import alaroStyles from '~/styles/alaro.css?url';
import cartStyles from '~/styles/cart-drawer.css?url';
import pageStyles from '~/styles/pages.css?url';
import edgeStyles from '~/styles/layout-edges.css?url';
import {PageLayout} from './components/PageLayout';
import {useNoOrphans} from '~/lib/no-orphans';
import {ALARO_COUPONS_QUERY} from '~/graphql/alaro';
import {couponsFromMetaobjects} from '~/lib/product-content';
import {SITE, isMockShop} from '~/config/site';

export type RootLoader = typeof loader;

/** A route can add classes to <html> through its handle, e.g. the product page's `on-product`. */
export type RouteHandle = {htmlClass?: string; /** the page opens on a full-bleed photo/film: the nav starts clear over it */ heroNav?: boolean};

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({formMethod, currentUrl, nextUrl}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') return true;
  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) return true;
  return false;
};

export function links() {
  return [
    {rel: 'preconnect', href: 'https://cdn.shopify.com'},
    {rel: 'preconnect', href: 'https://shop.app'},
    {rel: 'icon', type: 'image/svg+xml', href: favicon},
    // the brand font, as the static site loaded it (both weights are used above the fold)
    {rel: 'preload', as: 'font', type: 'font/woff2', href: '/assets/inline/4ca7c26458.woff2', crossOrigin: 'anonymous'},
    {rel: 'preload', as: 'font', type: 'font/woff2', href: '/assets/inline/840a94453e.woff2', crossOrigin: 'anonymous'},
  ];
}

export const meta: Route.MetaFunction = () => [
  {title: SITE.title},
  {name: 'description', content: SITE.description},
  {property: 'og:site_name', content: SITE.name},
  {property: 'og:locale', content: SITE.locale},
];

export async function loader(args: Route.LoaderArgs) {
  const {storefront, env, cart, customerAccount} = args.context;

  // coupon cards for the cart drawer (metaobjects "coupon"; mock fallback): not needed for the first paint
  const coupons = storefront
    .query(ALARO_COUPONS_QUERY, {cache: storefront.CacheLong()})
    .then((r) => couponsFromMetaobjects(r.metaobjects?.nodes))
    .catch((error: Error) => {
      console.error(error);
      return couponsFromMetaobjects([]);
    });

  return {
    cart: cart.get(),
    coupons,
    isLoggedIn: customerAccount.isLoggedIn(),
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    /** no real store linked yet: the pages show the mock camera from mock-content.ts */
    mockShop: isMockShop(env),
    shop: getShopAnalytics({storefront, publicStorefrontId: env.PUBLIC_STOREFRONT_ID}),
    consent: {
      checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      withPrivacyBanner: false,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
  };
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();
  const matches = useMatches();
  // `js v2`: the static site's script flag and its only layout variation (its CSS is written against them)
  const htmlClass = ['js', 'v2', ...matches.map((m) => (m.handle as RouteHandle | undefined)?.htmlClass)].filter(Boolean).join(' ');

  return (
    <html lang="en" className={htmlClass}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
        {/* No flash of unstyled page: <html> stays hidden until layout-edges.css (the last sheet) reveals it.
            The 4s animation is a safety net, so the page still shows if a stylesheet ever fails to load. */}
        <style
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{__html: 'html{visibility:hidden;animation:alaro-reveal 0s 4s forwards}@keyframes alaro-reveal{to{visibility:visible}}'}}
        />
        <link rel="stylesheet" href={alaroStyles} />
        <link rel="stylesheet" href={cartStyles} />
        <link rel="stylesheet" href={pageStyles} />
        <link rel="stylesheet" href={edgeStyles} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  const data = useRouteLoaderData<RootLoader>('root');
  useNoOrphans();
  if (!data) return <Outlet />;
  return (
    <Analytics.Provider cart={data.cart} shop={data.shop} consent={data.consent}>
      <PageLayout>
        <Outlet />
      </PageLayout>
    </Analytics.Provider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = 'Unknown error';
  let errorStatus = 500;
  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }
  return (
    <main className="alaro-error">
      <h1>{errorStatus === 404 ? 'We couldn’t find that page.' : 'Something went wrong.'}</h1>
      <p>{errorStatus}</p>
      {errorMessage && errorStatus !== 404 && <pre>{errorMessage}</pre>}
      <a href="/">Back to alaro</a>
    </main>
  );
}
