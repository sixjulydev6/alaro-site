/* No single word alone on the last line of a heading or paragraph (most visible on phones).
   The last two words of every line block are joined with a non-breaking space, so if the block wraps,
   at least two words carry over together. A block is a heading/paragraph/list item, split at each <br>.
   Runs once after the page renders and again whenever text changes (animated captions, route changes). */
import {useEffect} from 'react';
import {useLocation} from 'react-router';

const BLOCKS = 'h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, dt, dd';
const SKIP = 'script, style, code, pre, textarea, input, [contenteditable], .sr-only';
const NBSP = ' ';
const MAX_TAIL = 22; // characters in the joined pair; longer pairs could overflow a narrow line

function textSegments(el: Element): Text[][] {
  const segs: Text[][] = [[]];
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) segs[segs.length - 1].push(child as Text);
      else if (child instanceof HTMLBRElement) segs.push([]);
      else if (child instanceof Element) {
        if (child.matches(SKIP)) continue;
        if (child.matches(BLOCKS)) { segs.push([]); continue; } // nested block handles itself
        const d = getComputedStyle(child).display;
        if (d === 'block' || d === 'flex' || d === 'grid' || d === 'none') { segs.push([]); continue; }
        walk(child);
      }
    }
  };
  walk(el);
  return segs.filter((s) => s.length);
}

function fixSegment(nodes: Text[]) {
  const text = nodes.map((n) => n.data).join('');
  const words = text.trim().split(/\s+/);
  if (words.length < 3) return; // two words can only break one way; leave short labels alone
  if (words.slice(-2).join(' ').length > MAX_TAIL) return;
  // find the whitespace run before the last word, walking backwards across the text nodes
  let i = nodes.length - 1, pos = -1, seenWord = false;
  for (; i >= 0; i--) {
    const d = nodes[i].data;
    let j = d.length - 1;
    if (!seenWord) { while (j >= 0 && /\s/.test(d[j])) j--; if (j < 0) continue; seenWord = true; }
    while (j >= 0 && !/\s/.test(d[j])) j--;
    if (j >= 0) { pos = j; break; }
  }
  if (pos < 0) return;
  const node = nodes[i], d = node.data;
  let start = pos;
  while (start > 0 && /\s/.test(d[start - 1])) start--;
  if (d.slice(start, pos + 1) === NBSP) return; // already joined
  if (d.slice(start, pos + 1).includes(NBSP)) return;
  node.data = d.slice(0, start) + NBSP + d.slice(pos + 1);
}

function run(root: ParentNode) {
  root.querySelectorAll(BLOCKS).forEach((el) => {
    if (el.closest(SKIP)) return;
    if (getComputedStyle(el).whiteSpace.startsWith('nowrap')) return;
    textSegments(el).forEach(fixSegment);
  });
}

export function useNoOrphans() {
  const {pathname} = useLocation();
  useEffect(() => {
    /* throttled, not debounced: pages with constantly animating text would otherwise never settle */
    let t = 0;
    const schedule = () => { if (!t) t = window.setTimeout(() => { t = 0; run(document.body); }, 200); };
    schedule();
    const mo = new MutationObserver((records) => {
      // ignore our own edits (they only ever swap a space for a no-break space)
      if (records.every((r) => r.type === 'characterData' && (r.target as Text).data.includes(NBSP) && r.oldValue?.replace(/\s+/g, ' ') === (r.target as Text).data.replace(/\s+/g, ' '))) return;
      schedule();
    });
    mo.observe(document.body, {subtree: true, childList: true, characterData: true, characterDataOldValue: true});
    return () => { mo.disconnect(); clearTimeout(t); };
  }, [pathname]);
}
