import {useRef, useState, type KeyboardEvent} from 'react';
import type {FaqItem} from '~/lib/product-content';

/**
 * FAQ accordion (markup and behaviour of shared/blog-faq-footer.js): one open at a time, arrow keys move between
 * questions. Items come from Shopify (faq metaobjects / product metafield), with the mock copy as fallback.
 */
export function Faq({
  items,
  id,
  idPrefix,
  start = 1,
  heading = 'Frequently asked questions',
  helpPrompt = 'Still have questions? find answers in our ',
  helpCenterLink = 'help center.',
}: {
  items: FaqItem[];
  id: string;
  idPrefix: string;
  start?: number;
  heading?: string;
  helpPrompt?: string;
  helpCenterLink?: string;
}) {
  const [open, setOpen] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const qs = [...(list.current?.querySelectorAll<HTMLButtonElement>('.fp-acc-q') ?? [])];
    const i = qs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const to = ({ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: qs.length - 1} as Record<string, number>)[e.key];
    if (to == null) return;
    e.preventDefault();
    qs[(to + qs.length) % qs.length].focus();
  };

  const titleId = `${idPrefix}-title`;
  return (
    <section className="fp-fq fp-scope" id={id} aria-labelledby={titleId}>
      <div className="fp-fq-in">
        <h2 className="fp-h2" id={titleId}>
          {heading}
        </h2>
        <ul className="fp-fq-list" ref={list} onKeyDown={onKey}>
          {items.map((item, k) => {
            const n = start + k;
            const on = open === k;
            return (
              <li className={`fp-fq-item${on ? ' fp-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    className="fp-acc-q"
                    type="button"
                    aria-expanded={on}
                    aria-controls={`fp-fa${n}`}
                    id={`fp-fb${n}`}
                    onClick={() => setOpen(on ? -1 : k)}
                  >
                    {item.question}
                    <span className="fp-acc-ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="fp-acc-a" id={`fp-fa${n}`} role="region" aria-labelledby={`fp-fb${n}`} inert={!on}>
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="fp-fq-help">
          {helpPrompt}
          <a href={`#${id}`}>{helpCenterLink}</a>
        </p>
      </div>
    </section>
  );
}
