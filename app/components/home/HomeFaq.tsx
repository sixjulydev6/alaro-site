/* Homepage FAQ: "faq" metaobjects from Shopify (mock copy as fallback). */
import {Faq} from '~/components/site/Faq';
import type {FaqItem} from '~/lib/product-content';

export function HomeFaq({
  items,
  heading,
  helpPrompt,
  helpCenterLink,
}: {
  items: FaqItem[];
  heading?: string;
  helpPrompt?: string;
  helpCenterLink?: string;
}) {
  return <Faq items={items} id="fp-faq" idPrefix="fp-fq" heading={heading} helpPrompt={helpPrompt} helpCenterLink={helpCenterLink} />;
}
