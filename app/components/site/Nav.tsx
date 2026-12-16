import {Suspense, useEffect, useState} from 'react';
import {Await, Link, useLocation, useMatches, useNavigate, useRouteLoaderData} from 'react-router';
import {useOptimisticCart} from '@shopify/hydrogen';
import type {RootLoader, RouteHandle} from '~/root';
import {NAV_LINKS, PRODUCT_PATH, isOn} from '~/config/site';
import {useCartUI} from '~/components/cart/CartUI';
import {LanguageSelector} from '~/components/site/LanguageSelector';
import {useLanguage} from '~/components/site/Language';

/* the Pre-order button's bag (the design's 18px icon; stroke follows the button's text colour) */
const BAG = (
  <svg className="cta-ic" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M3.90039 6.375H14.1004L13.3504 14.775C13.3139 15.0467 13.1794 15.2957 12.9722 15.4752C12.7651 15.6547 12.4995 15.7524 12.2254 15.75H5.77539C5.50128 15.7524 5.23571 15.6547 5.02855 15.4752C4.8214 15.2957 4.68693 15.0467 4.65039 14.775L3.90039 6.375Z" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.59961 7.87498V5.24998C6.59961 4.61346 6.85247 4.00301 7.30255 3.55292C7.75264 3.10283 8.36309 2.84998 8.99961 2.84998C9.63613 2.84998 10.2466 3.10283 10.6967 3.55292C11.1468 4.00301 11.3996 4.61346 11.3996 5.24998V7.87498" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * The top navigation and the phone menu (ported from index.html #nav / #menu).
 * Clear over the top of the page, frosted once you scroll. Links to pages that are not built yet are hidden
 * by the feature flags in app/config/site.ts.
 */
export function Nav() {
  const [clear, setClear] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const {language, setLanguage} = useLanguage();
  const {pathname} = useLocation();
  const {close} = useCartUI();
  const navigate = useNavigate();
  const links = NAV_LINKS.filter((l) => isOn(l.feature));
  const isBusinessPage = pathname === '/for-business';
  const isFamilyOrStoryPage = pathname === '/for-family' || pathname === '/our-story';
  const heroNav = useMatches().some((m) => (m.handle as RouteHandle | undefined)?.heroNav);

  useEffect(() => {
    const onScroll = () => setClear(window.scrollY < 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    // the page behind holds still while the menu is open (SmoothScroll stops Lenis on this class)
    document.documentElement.classList.add('menu-lock');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-lock');
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const current = (to: string) => (to === PRODUCT_PATH ? pathname.startsWith('/products/') : pathname === to);
  const openCart = () => {
    setMenuOpen(false);
    close();
    // the full cart page (the drawer still opens after adding to cart)
    navigate('/cart');
  };

  const changeLanguage = (nextLanguage: 'en' | 'hi') => {
    setLanguage(nextLanguage);
    if (isBusinessPage) window.scrollTo({top: 0, behavior: 'auto'});
  };

  return (
    <>
      <header className={`nav${clear && (heroNav || isFamilyOrStoryPage) ? ' clear' : ''}${isBusinessPage ? ' for-business-nav' : ''}`} id="nav">
        <div
          className="nav-bar"
          style={
            isBusinessPage
              ? {
                  backgroundColor: clear ? 'transparent' : '#ffffff',
                  WebkitBackdropFilter: clear ? 'none' : 'saturate(1.4) blur(16px)',
                  backdropFilter: clear ? 'none' : 'saturate(1.4) blur(16px)',
                }
              : undefined
          }
        >
          <Link className="logo has-brand-logo" to="/" aria-label="alaro home" prefetch="intent">
            <span className="brand-logo brand-mask" aria-hidden="true" style={{width: '62px', height: '18.43px'}} />
          </Link>
          <nav aria-label="Main">
            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.to}>
                  <Link className="nl" to={l.to} prefetch="intent" aria-current={current(l.to) ? 'page' : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-end">
            {/* one button: bag + Pre-order. Goes to /buy; once something is in the cart the bag shows the count and it opens the cart */}
            <CartCount>{(n) =>
              n > 0 ? (
                <Link
                  className="btn cta"
                  to="/cart"
                  data-cart=""
                  aria-label={`Pre-order, ${n} item${n === 1 ? '' : 's'} in cart`}
                  onClick={(e) => { e.preventDefault(); openCart(); }}
                >
                  <span className="cta-bag">
                    {BAG}
                    <span className="cta-badge" aria-hidden="true">{n > 9 ? '9+' : n}</span>
                  </span>
                  <span className="cta-txt">Pre-order</span>
                </Link>
              ) : (
                <Link className="btn cta" to="/buy" aria-label="Pre-order">
                  <span className="cta-bag">{BAG}</span>
                  <span className="cta-txt">Pre-order</span>
                </Link>
              )
            }</CartCount>
            {isBusinessPage && (
              <LanguageSelector value={language} onChange={changeLanguage} />
            )}
            <button
              className="menu-btn"
              id="menu-btn"
              data-open={menuOpen ? "" : undefined}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {/* two lines that turn into an ✕; the word is for screen readers */}
              <span className="mb-ic" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>
      <div className="nav-veil" id="nav-veil" />
      <div className={`menu-veil${menuOpen ? ' on' : ''}`} aria-hidden="true" onClick={() => setMenuOpen(false)} />
      {/* always in the page so it can animate open and closed; inert (unfocusable, hidden from readers) while closed */}
      <div className={`menu${menuOpen ? ' on' : ''}`} id="menu" data-lenis-prevent inert={!menuOpen} aria-hidden={!menuOpen}>
        {links.map((l, i) => (
          <Link key={l.to} to={l.to} aria-current={current(l.to) ? 'page' : undefined} style={{'--i': i} as React.CSSProperties}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}

/** The cart's item count (optimistic, so it updates as soon as something is added). */
export function CartCount({children}: {children: (n: number) => React.ReactNode}) {
  const root = useRouteLoaderData<RootLoader>('root');
  return (
    <Suspense fallback={children(0)}>
      <Await resolve={root?.cart}>{(cart) => <Count cart={cart}>{children}</Count>}</Await>
    </Suspense>
  );
}

function Count({cart, children}: {cart: Parameters<typeof useOptimisticCart>[0]; children: (n: number) => React.ReactNode}) {
  const c = useOptimisticCart(cart);
  return <>{children(c?.totalQuantity ?? 0)}</>;
}
