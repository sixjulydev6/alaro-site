import {useEffect} from 'react';

/**
 * Hover effects on phones and tablets: a tap shows them.
 *
 * Touch screens only apply `:hover` on tap for some elements (iOS skips photos and tiles that have no click handler),
 * so hover-only effects (a photo zooming, a tip appearing, a light sweep) never showed there. On devices without a
 * hovering pointer this copies every same-origin `:hover` rule into a `.tap-hover` twin (inside the same @media /
 * @supports block), and a tap puts `.tap-hover` on the tapped element and its ancestors, exactly like a hover would.
 * Tapping somewhere else moves it. Stylesheets loaded later (each page's own CSS) are picked up on the next tap.
 * Rules kept to mouse devices with `@media (hover: hover)` / `(pointer: fine)` get their twin outside that test.
 */
const CLS = 'tap-hover';
const done = new WeakSet<CSSStyleSheet>();

function twinRules(list: CSSRuleList, into: CSSStyleSheet | CSSGroupingRule) {
  // walk backwards so inserting a twin right after its rule doesn't shift the rules still to visit
  for (let i = list.length - 1; i >= 0; i--) {
    const rule = list[i];
    if (rule instanceof CSSStyleRule) {
      if (!rule.selectorText.includes(':hover')) continue;
      const sel = rule.selectorText.replace(/:hover\b/g, '.' + CLS);
      try {
        into.insertRule(`${sel}{${rule.style.cssText}}`, i + 1);
      } catch {
        /* a selector this browser can't parse once rewritten: skip it */
      }
    } else if (rule instanceof CSSMediaRule && /\bhover\s*:\s*hover|pointer\s*:\s*fine/.test(rule.conditionText)) {
      // a mouse-only block: its twins go right after it, under the same media minus the hover/pointer test
      const rest = rule.conditionText
        .replace(/\(\s*(any-)?(hover\s*:\s*hover|pointer\s*:\s*fine)\s*\)/g, '')
        .replace(/\band\s+(?=and\b)/g, '')
        .replace(/^\s*and\b|\band\s*$/g, '')
        .trim();
      const twins: string[] = [];
      for (const inner of Array.from(rule.cssRules)) {
        if (inner instanceof CSSStyleRule && inner.selectorText.includes(':hover')) {
          twins.push(`${inner.selectorText.replace(/:hover\b/g, '.' + CLS)}{${inner.style.cssText}}`);
        }
      }
      for (const text of twins.reverse()) {
        try {
          into.insertRule(rest ? `@media ${rest}{${text}}` : text, i + 1);
        } catch {
          /* skip what doesn't parse */
        }
      }
    } else if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule || rule instanceof CSSLayerBlockRule) {
      twinRules(rule.cssRules, rule);
    }
  }
}

function twinAll() {
  for (const sheet of Array.from(document.styleSheets)) {
    if (done.has(sheet)) continue;
    done.add(sheet);
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // another origin's stylesheet (fonts): nothing to read
    }
    twinRules(rules, sheet);
  }
}

export function TapHover() {
  useEffect(() => {
    const touch = window.matchMedia('(hover: none)');
    let lit: Element[] = [];
    const clear = () => {
      lit.forEach((el) => el.classList.remove(CLS));
      lit = [];
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !touch.matches) return;
      twinAll();
      clear();
      for (let el = e.target instanceof Element ? e.target : null; el && el !== document.documentElement; el = el.parentElement) {
        el.classList.add(CLS);
        lit.push(el);
      }
    };
    document.addEventListener('pointerdown', onDown, {passive: true, capture: true});
    return () => {
      document.removeEventListener('pointerdown', onDown, {capture: true});
      clear();
    };
  }, []);
  return null;
}
