import {createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode} from 'react';
import {useLocation} from 'react-router';

type CartUI = {isOpen: boolean; open(): void; close(): void};
const Ctx = createContext<CartUI>({isOpen: false, open() {}, close() {}});

/** Open/close state of the cart drawer, shared by the nav, buy buttons and the drawer. */
export function CartUIProvider({children}: {children: ReactNode}) {
  const [isOpen, setOpen] = useState(false);
  const location = useLocation();
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  // close it when the page changes
  useEffect(() => setOpen(false), [location.pathname]);

  // /?cart=open or #cart (e.g. from the /cart page or an old link) opens the drawer
  useEffect(() => {
    if (location.hash === '#cart' || new URLSearchParams(location.search).get('cart') === 'open') setOpen(true);
  }, [location.hash, location.search]);

  const value = useMemo(() => ({isOpen, open, close}), [isOpen, open, close]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCartUI = () => useContext(Ctx);
