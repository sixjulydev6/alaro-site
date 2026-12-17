/* For Family / For Business: the sections of the static pages (../_original-static-site/for-home.html and
   for-business.html), with their own CSS (scoped under .fam / .biz) and scripts (run through useDomBehaviour).
   The colour picker and FAQ are the storefront's Shopify-backed components. Markup, CSS and scripts are generated
   into app/components/{family,business}/ and app/styles/{family,business}.css. */
import {useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import type {AlaroProductFragment} from 'storefrontapi.generated';
import type {FaqItem} from '~/lib/product-content';
import type {ReactNode} from 'react';
import {useDomBehaviour, type DomBehaviour} from '~/lib/useDomBehaviour';
import {ColourSection} from '~/components/home/ColourSection';
import {HomeFaq} from '~/components/home/HomeFaq';

// the original pages loaded GSAP from a CDN and their scripts read window.gsap
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  Object.assign(window, {gsap, ScrollTrigger});
}

/* every ScrollTrigger the scripts made belongs to this page: kill them when leaving it */
const killTriggers: DomBehaviour = (dom) => dom.onDispose(() => ScrollTrigger.getAll().forEach((t) => t.kill()));

function Raw({html, behaviours, name, cls}: {html: string; behaviours: DomBehaviour[]; name: string; cls: string}) {
  const ref = useRef<HTMLDivElement>(null);
  useDomBehaviour(ref, behaviours, name);
  return <div ref={ref} className={cls} dangerouslySetInnerHTML={{__html: html}} />;
}

export type PortedContent = {cls: string; name: string; a: string; b: string; aBehaviours: DomBehaviour[]; bBehaviours: DomBehaviour[]};

export function PortedPage({
  content: c,
  product,
  faq,
  faqCopy,
  buyLabel,
  bundleSelector,
  beforeFaq,
}: {
  content: PortedContent;
  product: AlaroProductFragment;
  faq: FaqItem[];
  faqCopy?: {items: FaqItem[]; heading: string; helpPrompt: string; helpCenterLink: string};
  buyLabel?: string;
  bundleSelector?: boolean;
  beforeFaq?: ReactNode;
}) {
  return (
    <main id="main" className={`${c.cls}-page`}>
      <Raw html={c.a} behaviours={[...c.aBehaviours, killTriggers]} name={c.name} cls={c.cls} />
      <ColourSection product={product} buyLabel={buyLabel} bundleSelector={bundleSelector} />
      <Raw html={c.b} behaviours={c.bBehaviours} name={`${c.name} stories`} cls={c.cls} />
      {beforeFaq}
      <HomeFaq
        items={faqCopy?.items ?? faq}
        heading={faqCopy?.heading}
        helpPrompt={faqCopy?.helpPrompt}
        helpCenterLink={faqCopy?.helpCenterLink}
      />
    </main>
  );
}

/* A page ported whole (Our Story): its CSS targets `main#main.as`, so the original <main> is kept as the page's main. */
export function PortedWholePage({cls, mainClass, html, behaviours, name}: {cls: string; mainClass: string; html: string; behaviours: DomBehaviour[]; name: string}) {
  const ref = useRef<HTMLElement>(null);
  useDomBehaviour(ref, [...behaviours, killTriggers], name);
  return (
    <div className={cls}>
      <main ref={ref} id="main" className={mainClass} dangerouslySetInnerHTML={{__html: html}} />
    </div>
  );
}
