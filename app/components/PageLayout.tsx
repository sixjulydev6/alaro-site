import {useCallback, useEffect, useState} from 'react';
import {useLocation} from 'react-router';
import {CartUIProvider} from '~/components/cart/CartUI';
import {CartDrawer} from '~/components/cart/CartDrawer';
import {Nav} from '~/components/site/Nav';
import {Footer} from '~/components/site/Footer';
import {SmoothScroll} from '~/components/site/SmoothScroll';
import {TapHover} from '~/components/site/TapHover';
import {WarrantyModal} from '~/components/site/WarrantyModal';
import {NotifyProvider} from '~/components/site/Notify';
import {LanguageProvider} from '~/components/site/Language';

/**
 * The alaro site chrome around every route: nav, footer, cart drawer, Warranty & Returns pop-up, smooth scroll.
 */
export function PageLayout({children = null}: {children?: React.ReactNode}) {
  const [warranty, setWarranty] = useState(false);
  const closeWarranty = useCallback(() => setWarranty(false), []);
  const {pathname} = useLocation();
  useEffect(() => {
    const openWarranty = () => setWarranty(true);
    window.addEventListener('alaro:open-warranty', openWarranty);
    return () => window.removeEventListener('alaro:open-warranty', openWarranty);
  }, []);
  return (
    <LanguageProvider>
      <CartUIProvider>
        <NotifyProvider>
          <SmoothScroll />
          <TapHover />
          <Nav />
          {/* keyed by page, so each new page fades in (styles/pages.css .route-in) */}
          <div className="route-in" key={pathname}>
            {children}
          </div>
          <Footer onWarranty={() => setWarranty(true)} />
          <CartDrawer />
          <WarrantyModal open={warranty} onClose={closeWarranty} />
        </NotifyProvider>
      </CartUIProvider>
    </LanguageProvider>
  );
}
