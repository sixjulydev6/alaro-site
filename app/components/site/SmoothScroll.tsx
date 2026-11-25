import {useEffect} from 'react';
import {useLocation} from 'react-router';
import Lenis from 'lenis';
import {bridge} from '~/lib/dom-scope';
import {SCROLL_DURATION, SCROLL_EASE} from '~/lib/page-scroll';

/** <html> classes that mean an overlay owns the scroll (cart drawer, warranty pop-up): the page holds still. */
const LOCKS = ['cd-lock', 'wr-lock', 'menu-lock'];

/**
 * Smooth scrolling across the whole page (Lenis), with one feel everywhere: the wheel, trackpad, keyboard-driven
 * jumps, in-page links (#section) and the scripted jumps in the page sections (lib/page-scroll.ts).
 * The instance is shared with the ported scripts as `bridge.__lenis` (see dom-scope.ts).
 *
 * Phones keep native touch scrolling (syncTouch off): it already has momentum, and smoothing it adds lag.
 */
export function SmoothScroll() {
  const {pathname} = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lenis: Lenis | null = null;
    try {
      lenis = new Lenis({
        // lerp is time-based in Lenis, so the glide is the same at 60, 120 or 144 Hz
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        syncTouch: false,
        // scroll areas inside the page (cart drawer, phone menu, carousels) scroll themselves first
        allowNestedScroll: true,
        autoRaf: false,
        overscroll: true,
      });
    } catch (e) {
      console.error(e);
      return;
    }
    bridge.__lenis = lenis;

    // one frame loop drives Lenis; the page's own rAF animations read the scroll position it sets
    let raf = 0;
    const loop = (t: number) => {
      lenis!.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // overlays that lock the page: stop Lenis so the wheel doesn't move the page underneath
    const html = document.documentElement;
    const syncLock = () => (LOCKS.some((c) => html.classList.contains(c)) ? lenis!.stop() : lenis!.start());
    const mo = new MutationObserver(syncLock);
    mo.observe(html, {attributes: true, attributeFilter: ['class']});

    // links to a section of this page glide there (the nav sits over the top, hence the offset)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute('href')!.slice(1);
      if (!id || id === 'cart' || id === 'warranty-returns') return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      lenis!.scrollTo(target, {offset: -84, duration: SCROLL_DURATION, easing: SCROLL_EASE});
    };
    document.addEventListener('click', onClick);

    // images and films load late and change the page height: keep Lenis' scroll limit right
    const ro = new ResizeObserver(() => lenis!.resize());
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      ro.disconnect();
      document.removeEventListener('click', onClick);
      lenis?.destroy();
      delete bridge.__lenis;
    };
  }, []);

  // a new page starts at the top (the static site did the same on every load)
  useEffect(() => {
    const lenis = bridge.__lenis as Lenis | undefined;
    if (!lenis) return;
    // React rewrites <html class> on navigation (route classes such as on-product): put Lenis' own classes back
    document.documentElement.classList.add('lenis', 'lenis-smooth');
    if (!window.location.hash) lenis.scrollTo(0, {immediate: true, force: true});
  }, [pathname]);

  return null;
}
