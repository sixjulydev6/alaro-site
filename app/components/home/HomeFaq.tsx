/* Homepage FAQ: "faq" metaobjects from Shopify (mock copy as fallback). */
import {Faq} from '~/components/site/Faq';
import type {FaqItem} from '~/lib/product-content';

export function HomeFaq({items}: {items: FaqItem[]}) {
  return <Faq items={items} id="fp-faq" idPrefix="fp-fq" />;
}
