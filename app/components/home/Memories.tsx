/* Alaro Memories: the moments you love, ready to share.
   Three memory cards always in view. A cursor shares the first memory to an Instagram Story, then brings the second
   forward and sends it to the family on WhatsApp. Any click, tap or key hands control to the visitor.
   Ported from the reference site; markup in ./behaviours/mem-share-markup.ts, behaviour in ./behaviours/mem-share.ts.
   A prototype only: nothing is sent or posted anywhere. */
import {useRef} from 'react';
import {useDomBehaviour} from '~/lib/useDomBehaviour';
import initMemShare from './behaviours/mem-share';
import {MEM_SHARE_HTML} from './behaviours/mem-share-markup';

const HTML = {__html: MEM_SHARE_HTML};

export function Memories() {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, initMemShare, 'Memories');
  return <section ref={ref} id="mem-share" aria-labelledby="ms-h" dangerouslySetInnerHTML={HTML} />;
}
