import {bridge} from '~/lib/dom-scope';

type LenisLike = {scrollTo(target: number | HTMLElement, opts?: Record<string, unknown>): void};

/** Same feel for every programmatic scroll on the site (anchor links, step buttons, pinned-section jumps). */
export const SCROLL_EASE = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)); // easeOutExpo
export const SCROLL_DURATION = 1.2;

/**
 * Scroll the page through Lenis when it is running, so a jump and the wheel use one smoothing engine.
 * Native `behavior: 'smooth'` fights Lenis (two animations on the same scroll position), which shows as a stutter.
 */
export function pageScrollTo(top: number, opts: {immediate?: boolean; duration?: number} = {}) {
  const lenis = bridge.__lenis as LenisLike | undefined;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) {
    lenis.scrollTo(top, {immediate: opts.immediate || reduce, duration: opts.duration ?? SCROLL_DURATION, easing: SCROLL_EASE});
    return;
  }
  window.scrollTo({top, behavior: opts.immediate || reduce ? 'auto' : 'smooth'});
}
