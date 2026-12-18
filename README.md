# alaro storefront (Hydrogen)

The static alaro site (now in `../_original-static-site/`, left untouched) ported to Shopify Hydrogen
(React Router 7, TypeScript). It runs on **mock.shop** until the real store is linked.

## Run locally

> **Move or rename the folder first.** Shopify's GraphQL codegen can't read a path with parentheses, such as
> `alaro home (Copy)`. In that folder, `npm run dev` still works but prints a codegen error, and `npm run build`
> builds but then exits with an error. From a path without parentheses (e.g. `~/Desktop/alaro-storefront`),
> both run cleanly. (Checked: the full build passes there.)

```bash
cd alaro-storefront
npm install          # already done once
npm run dev          # http://localhost:3000
npm run build        # production build
npm run typecheck    # TypeScript
```

## Deploy to Vercel

The Vercel React Router preset builds the client assets and SSR functions. Keep the
Vercel Output Directory setting on its framework default; do not set it to `build`,
`dist`, or `dist/client`. The server functions use Vercel's Node.js runtime (Node 22
or 24, as allowed by `package.json`). Configure the storefront and session variables
listed below in the Vercel project's Environment Variables.

`npm run build:oxygen` remains available for an Oxygen-targeted Hydrogen build. The
development and preview scripts continue to use Oxygen locally.

Pages: `/` (homepage), `/products/alaro-indoor-cam` (product), `/pre-order`, `/for-family`, `/for-business`, `/our-story`. The cart is a drawer (nav **Cart**, or `/cart`).

## Switch to the real store

```bash
npx shopify hydrogen link       # pick the store / storefront
npx shopify hydrogen env pull   # writes .env (store domain, tokens)
```
Then add to `.env`: `PUBLIC_PRODUCT_HANDLE=<the camera's handle>` (default `alaro-indoor-cam`).
Product links always use `/products/alaro-indoor-cam`. While on mock.shop, the pages show a **mock Alaro Indoor Cam**
(`mockAlaroProduct` in `app/lib/mock-content.ts`, loaded by `app/lib/load-product.ts`) with the static site's values:
₹2,999 a camera (MRP ₹6,000), bundles of 1/2/4, White in stock, Charcoal and Red sold out ("Notify me"). Its variants
borrow real mock.shop variant ids so the cart works; tagged cart lines show the camera in the drawer.

## How the port is built

- **CSS**: `app/styles/alaro.css` holds every `<style>` block and `shared/*.css` file, verbatim and in order. Only
  the asset paths were changed. One corrupted declaration that browsers already ignored was removed.
  CSS rules that could never match (the hidden variations and the sections that were not ported) were then pruned;
  computed styles of every element on /, the product page and /pre-order were checked identical before and after.
  `cart-drawer.css` is the drawer design from `cart.html`. `pages.css` styles the new pieces.
- **Markup**: each section is a component converted from `index.html`. The changes that `site-chrome.js` and
  `product-name.js` used to make at runtime are now in the markup: logo mask, AI icon, product name, section order.
- **Behaviour**: the original vanilla JS sits in `components/*/behaviours/*.ts`. Each section runs its own file
  through `useDomBehaviour(ref, init)` (`app/lib/useDomBehaviour.ts`, `app/lib/dom-scope.ts`):
  - `document` queries only look inside that component's ref.
  - Every listener, timer, animation frame, observer and video is cleaned up on unmount.
  - Sections talk to each other through events (`alaro:reached`, `alaro:colour`) or a small `bridge` object, never
    through each other's DOM.
  - These files are `// @ts-nocheck`: they are the original JS, rewired mechanically.
- Code that only ran for layout "variations" 1/3/4/5/6 was dropped, along with sections the site hid under its
  live variation (v2). These are verified hidden on desktop and on a phone-width window.
- `<StrictMode>` is off in `entry.client.tsx`. Its development-only double mount would start the animation
  scripts twice.

## TODO: things that need the real store

**Product**
- Create the camera product, handle `alaro-indoor-cam`, with these options:
  - `Colour`: White, Charcoal (or Black), Red. These names pick the matching films and photos; see `COLOUR_KEYS` in `mock-content.ts`.
  - `Bundle`: `1`, `2`, `4`. These show as "1 camera", "Bundle of 2", "Bundle of 4".
- Set **compare-at prices** on every variant. They drive "MRP", "You saved ₹X" and the JSON-LD.
- Set the store currency to **INR** and the market to **India**. The storefront context already asks for country `IN`.
- Optional: colour swatches on the Colour option values (otherwise the site's own colours are used).
- Product images: the new gallery and the JSON-LD use them.

**Metafields / metaobjects** (Storefront access must be enabled for each)
| What | Where | Type | Shape |
|---|---|---|---|
| Specs | product `alaro.specs` | JSON | `[{"id":"camera","title":"Camera","rows":[{"label":"Video","value":"4MP, 2K"}]}]` |
| In the box | product `alaro.in_the_box` | JSON | `[{"title":"Power adapter","note":"1 ×","icon":"adapter","image":"https://…"}]` (`icon`: camera, plate, adapter, screws) |
| Product FAQ | product `alaro.faq` | list of metaobject references → `faq` | |
| FAQ entry | metaobject definition `faq` | fields `question` (single line), `answer` (multi-line or rich text) | used by the product FAQ; all `faq` entries also feed the homepage FAQ |
| Coupon card | metaobject definition `coupon` | fields `code`, `title`, `description` | cart drawer coupon cards |

After this, delete `app/lib/mock-content.ts`, its fallbacks in `app/lib/product-content.ts`, the mock branch in
`app/lib/load-product.ts` and the `MOCK_LINE_ATTRIBUTE` uses in `CartDrawer.tsx` / `ColourBuy.tsx`.

**Notify me**: sold-out colours collect a mobile number into localStorage only (as the static site did). Connect
`app/components/site/Notify.tsx` to a back-in-stock app or list.

**Discount codes** (Admin → Discounts). Each coupon card's `code` must exist here. The mock cards use
`WELCOME10`, `BUNDLE2` and `PREPAID5`. Until a code exists, Shopify returns it as not applicable, and the drawer says so.

**Frequently bought together**: set complementary products in the **Shopify Search & Discovery** app.
Until then the drawer shows related products.

**Checkout / GoKwik**: the one swap point is `app/lib/checkout.ts`, `goToCheckout()`. It uses
`cart.checkoutUrl` today.

**Videos / Bunny Stream**: `app/components/AutoplayVideo.tsx` accepts an `.m3u8` URL in `src` and uses hls.js
outside Safari. The CSP in `app/entry.server.tsx` already allows `*.b-cdn.net` and `*.mediadelivery.net`.

**Env vars** (`.env`, filled by `env pull`): `SESSION_SECRET`, `PUBLIC_STORE_DOMAIN`,
`PUBLIC_STOREFRONT_API_TOKEN`, `PRIVATE_STOREFRONT_API_TOKEN`, `PUBLIC_STOREFRONT_ID`, `PUBLIC_CHECKOUT_DOMAIN`,
`PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID`, `PUBLIC_CUSTOMER_ACCOUNT_API_URL`, `SHOP_ID`. Add `PUBLIC_PRODUCT_HANDLE` yourself.

**For Family / For Business / Our Story** are generated from `for-home.html` / `for-business.html` / `about.html` by
`node scripts/port-static-page.cjs family|business|story`: the page's sections as HTML, its CSS scoped under `.fam` / `.biz` / `.sto`,
and its scripts run through `useDomBehaviour` (`app/components/site/PortedPage.tsx`). The colour picker and FAQ are the
storefront's own components; the old nav, sticky bar, pre-book sheet and footer are left out.

**Pages not ported yet**: Contact and Journal are linked in the nav and footer
(`FEATURES` in `app/config/site.ts`) but show a "coming soon" placeholder (`app/components/site/ComingSoon.tsx`,
routes `contact`, `journal._index`, `journal.$slug`). Their original designs are in
`../_original-static-site/`. Set a flag to `false` to hide a link again.

**Copy to confirm**: the coupon wording in `mock-content.ts`, the pre-order page intro, and the warranty pop-up's
sample terms (marked "Sample terms" in the pop-up, as in the original).
