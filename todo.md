# Go-live checklist: Alaro Storefront

Store: Alaro Website (`4g1ski-1i.myshopify.com`) · Hydrogen storefront: **Alaro Storefront**

## 0. Before anything else
- [ ] Rename the project folder so it has no brackets (e.g. `alaro home (Copy)` → `alaro-home`). Brackets break `npm run build` (codegen can't read the schema path).
- [ ] Commit all current changes (cart page, responsive fixes, load-flash fix, footer Cart link).
- [ ] Create a **private** GitHub repo and push `main`.
- [ ] Connect the repo in **Hydrogen → Alaro Storefront → Storefront settings → Deployments** (every push to `main` deploys to Production; other branches get preview URLs).

## 1. Secrets and `.env`
- [ ] `.env` is never committed or uploaded (already excluded in `.gitignore`). Oxygen gets the store keys from the linked storefront.
- [ ] Add `PUBLIC_CHECKOUT_DOMAIN` in **Storefront settings → Environments and variables → Production** (and to local `.env`: `PUBLIC_CHECKOUT_DOMAIN=4g1ski-1i.myshopify.com`). It fixes the Analytics consent error in the console.
- [ ] Don't share `.env` in chats, screenshots or zips. If it leaks, regenerate tokens with `npx shopify hydrogen link` + `npx shopify hydrogen env pull`.

## 2. Shopify store settings
- [ ] **Plan:** pick a paid plan, so the store password page goes away.
- [ ] **Payments:** set up and verify Shopify Payments or Razorpay.
- [ ] **Taxes:** add the GST registration and turn on "All prices include tax".
- [ ] **Shipping:** set up a free-shipping zone for India.
- [ ] **Policies** (Settings → Policies): Privacy (done), Terms of service, Refund, Shipping. The last three currently show a 404 in the footer.
- [ ] **Store details** (Settings → General): legal business name, address, GSTIN.
- [ ] **Notifications:** check the order confirmation and shipping emails, the sender address and the logo.
- [ ] **Product: Alaro Indoor Cam**
  - [ ] Add a `Bundle` option with values `1`, `2`, `4`, so the cart page shows the "Choose your pack" cards.
  - [ ] Set prices per bundle: 3009 / 6018 / 12036.
  - [ ] Set compare-at prices: 6000 / 12000 / 24000, so the site shows the crossed-out price and "You save".
  - [ ] Set real stock quantities and SKUs.

## 3. Code: not live-ready yet
- [ ] **"Notify me" (sold-out colours)** only saves to the visitor's browser, so signups are lost. Connect it to a backend (Shopify customer + tag, Klaviyo, or a sheet) or hide it. File: `app/components/site/Notify.tsx`.
- [ ] **Placeholder pages** For Family, For Business, Our Story, Contact and Journal show "coming soon" but are linked in the menu. Build them, or set their flags to `false` in `app/config/site.ts`.
- [ ] **Built-in content** (not from Shopify): FAQs, Key specifications, In the box and journal articles. Check the text, or move it into Shopify (`faq` metaobjects, `alaro.specs` / `alaro.in_the_box` metafields, blog articles).
- [ ] **Coupons** in the cart drawer: create `coupon` metaobjects if you want coupon cards.
- [ ] **Alaro AI Pro price** (₹299/month) on the cart page is a placeholder. Confirm it. File: `app/routes/cart.tsx`.

## 4. Legal (India)
- [ ] All four policies published and linked in the footer.
- [ ] Business name, address, email and phone visible (Contact page or footer). Indian e-commerce rules require this, and payment providers check it.
- [ ] Add a cookie/consent banner if you add analytics or ads tracking.

## 5. Deploy, domain and SEO
- [ ] First deploy: push to `main` (or run `npx shopify hydrogen deploy` → Production), then check the `.myshopify.dev` URL.
- [ ] Connect your domain in **Settings → Domains** and add its DNS records.
- [ ] Assign the domain to the **Production** environment in **Storefront settings → Domains**.
- [ ] Keep the old Online Store theme unpublished or redirected, so Google doesn't index two sites.
- [ ] Submit `https://<your-domain>/sitemap.xml` to Google Search Console.
- [ ] Check page titles and share previews (WhatsApp / social).

## 6. Final test on the live site
- [ ] Full real order (cart → pay → confirmation email), then refund it.
- [ ] Cart page: change colour, pack and quantity, remove items, empty cart.
- [ ] Customer login, account page and order history (only works on the live domain).
- [ ] Real iPhone (Safari) and Android (Chrome), portrait and landscape.
- [ ] Every footer and menu link: no 404s.
