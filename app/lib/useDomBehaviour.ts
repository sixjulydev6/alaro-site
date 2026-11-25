import {useEffect, type RefObject} from 'react';
import {createDomScope, type DomScope} from './dom-scope';

export type DomBehaviour = (scope: DomScope) => void | (() => void);

/**
 * Runs one or more ported behaviours against a component's root element.
 * All listeners, timers, frames and observers they create are removed on unmount.
 */
export function useDomBehaviour(
  ref: RefObject<HTMLElement | null>,
  behaviours: DomBehaviour | DomBehaviour[],
  name = 'section',
  deps: unknown[] = [],
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const {scope, dispose} = createDomScope(root, name);
    const cleanups: Array<() => void> = [];
    for (const run of Array.isArray(behaviours) ? behaviours : [behaviours]) {
      // one failing behaviour never stops the others (as on the original page)
      try {
        const c = run(scope);
        if (typeof c === 'function') cleanups.push(c);
      } catch (e) {
        console.error(`[${name}]`, e);
      }
    }
    return () => {
      cleanups.forEach((c) => c());
      dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
