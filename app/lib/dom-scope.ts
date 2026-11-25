/**
 * DomScope: the bridge between the site's original vanilla JS animations and React.
 *
 * Every section component owns a root element (a ref). Its behaviour module receives a scope where:
 *  - `document` is scoped: getElementById / querySelector(All) only search inside the component's root,
 *    so no component can reach into another one's DOM. Everything else (documentElement, body, fonts,
 *    createElement, ...) is the real document.
 *  - `window` is the real window, except that listeners and timers are tracked, and `window.__name`
 *    values (the small hooks the original scripts used to talk to each other) live in `bridge`.
 *  - `on`, timers, animation frames and observers are tracked, so `dispose()` removes all of them.
 *
 * Used through `useDomBehaviour(ref, init)` (app/lib/useDomBehaviour.ts).
 */

type Listener = [EventTarget, string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined];

/** Shared values the original scripts exchanged through `window.__name`. */
export const bridge: Record<string, unknown> = {};

export interface DomScope {
  root: HTMLElement;
  document: Document;
  window: Window & typeof globalThis;
  on(target: EventTarget | null | undefined, type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | AddEventListenerOptions): void;
  off(target: EventTarget | null | undefined, type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | EventListenerOptions): void;
  requestAnimationFrame(cb: FrameRequestCallback): number;
  cancelAnimationFrame(id: number): void;
  setTimeout(cb: (...a: unknown[]) => void, ms?: number, ...args: unknown[]): number;
  clearTimeout(id?: number): void;
  setInterval(cb: (...a: unknown[]) => void, ms?: number, ...args: unknown[]): number;
  clearInterval(id?: number): void;
  IntersectionObserver: typeof IntersectionObserver;
  ResizeObserver: typeof ResizeObserver;
  MutationObserver: typeof MutationObserver;
  /** Register any extra teardown (e.g. a WebGL renderer). */
  onDispose(fn: () => void): void;
  readonly disposed: boolean;
}

const DEV = typeof process !== 'undefined' ? process.env.NODE_ENV !== 'production' : true;

export function createDomScope(root: HTMLElement, name = 'section') {
  let disposed = false;
  const listeners: Listener[] = [];
  const timeouts = new Set<number>();
  const intervals = new Set<number>();
  const frames = new Set<number>();
  const observers: Array<{disconnect(): void}> = [];
  const extra: Array<() => void> = [];

  const warnOutside = (what: string, found: unknown) => {
    if (DEV && !found) {
      // eslint-disable-next-line no-console
      console.debug(`[${name}] ${what} is not inside this component`);
    }
    return found;
  };

  const scopedDoc = {
    getElementById(id: string) {
      if (root.id === id) return root;
      return warnOutside(`#${id}`, root.querySelector(`#${CSS.escape(id)}`)) as HTMLElement | null;
    },
    querySelector(sel: string) {
      if (root.matches(sel)) return root;
      return warnOutside(sel, root.querySelector(sel));
    },
    querySelectorAll(sel: string) {
      const list = Array.from(root.querySelectorAll(sel));
      if (root.matches(sel)) list.unshift(root);
      return Object.assign(list, {item: (i: number) => list[i] ?? null}) as unknown as NodeListOf<Element>;
    },
    addEventListener(type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | AddEventListenerOptions) {
      api.on(document as unknown as EventTarget, type, fn, opts);
    },
    removeEventListener(type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | EventListenerOptions) {
      api.off(document as unknown as EventTarget, type, fn, opts);
    },
    // effects run after hydration: the page is always loaded by then
    get readyState() {
      return 'complete';
    },
  };
  const docProxy = new Proxy(document, {
    get(target, prop) {
      if (prop in scopedDoc) return (scopedDoc as Record<string | symbol, unknown>)[prop];
      const v = Reflect.get(target, prop, target);
      return typeof v === 'function' ? v.bind(target) : v;
    },
  });

  const winProxy = new Proxy(window, {
    get(target, prop) {
      if (typeof prop === 'string' && prop.startsWith('__')) return bridge[prop];
      if (prop === 'document') return docProxy;
      if (prop === 'addEventListener') return (t: string, f: EventListener, o?: AddEventListenerOptions) => api.on(window, t, f, o);
      if (prop === 'removeEventListener') return (t: string, f: EventListener, o?: EventListenerOptions) => api.off(window, t, f, o);
      if (prop in timerApi) return (timerApi as Record<string, unknown>)[prop as string];
      const v = Reflect.get(target, prop, target);
      return typeof v === 'function' && !/^[A-Z]/.test(String(prop)) ? v.bind(target) : v;
    },
    set(target, prop, value) {
      if (typeof prop === 'string' && prop.startsWith('__')) {
        bridge[prop] = value;
        return true;
      }
      return Reflect.set(target, prop, value, target);
    },
  });

  const timerApi = {
    requestAnimationFrame(cb: FrameRequestCallback) {
      if (disposed) return 0;
      const id = window.requestAnimationFrame((t) => {
        frames.delete(id);
        if (!disposed) cb(t);
      });
      frames.add(id);
      return id;
    },
    cancelAnimationFrame(id: number) {
      frames.delete(id);
      window.cancelAnimationFrame(id);
    },
    setTimeout(cb: (...a: unknown[]) => void, ms?: number, ...args: unknown[]) {
      if (disposed) return 0;
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        if (!disposed) cb(...args);
      }, ms);
      timeouts.add(id);
      return id;
    },
    clearTimeout(id?: number) {
      if (id == null) return;
      timeouts.delete(id);
      window.clearTimeout(id);
    },
    setInterval(cb: (...a: unknown[]) => void, ms?: number, ...args: unknown[]) {
      if (disposed) return 0;
      const id = window.setInterval(() => {
        if (!disposed) cb(...args);
      }, ms);
      intervals.add(id);
      return id;
    },
    clearInterval(id?: number) {
      if (id == null) return;
      intervals.delete(id);
      window.clearInterval(id);
    },
  };

  const track = <T extends new (...a: any[]) => {disconnect(): void}>(Base: T): T =>
    class extends Base {
      constructor(...a: any[]) {
        const cb = a[0];
        a[0] = (...args: unknown[]) => {
          if (!disposed) cb(...args);
        };
        super(...a);
        observers.push(this);
      }
    };

  const api: DomScope = {
    root,
    document: docProxy,
    window: winProxy,
    on(target, type, fn, opts) {
      if (!target) throw new TypeError(`[${name}] cannot listen for "${type}" on a missing element`);
      target.addEventListener(type, fn, opts);
      listeners.push([target, type, fn, opts]);
    },
    off(target, type, fn, opts) {
      if (!target) return;
      target.removeEventListener(type, fn, opts);
    },
    ...timerApi,
    IntersectionObserver: track(IntersectionObserver),
    ResizeObserver: track(ResizeObserver),
    MutationObserver: track(MutationObserver),
    onDispose(fn) {
      extra.push(fn);
    },
    get disposed() {
      return disposed;
    },
  };

  function dispose() {
    if (disposed) return;
    disposed = true;
    listeners.forEach(([t, type, fn, opts]) => t.removeEventListener(type, fn, opts));
    timeouts.forEach((id) => window.clearTimeout(id));
    intervals.forEach((id) => window.clearInterval(id));
    frames.forEach((id) => window.cancelAnimationFrame(id));
    observers.forEach((o) => o.disconnect());
    extra.forEach((fn) => {
      try {
        fn();
      } catch (e) {
        console.error(e);
      }
    });
    root.querySelectorAll('video').forEach((v) => v.pause());
  }

  return {scope: api, dispose};
}
