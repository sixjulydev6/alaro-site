/* Product page: "Watching is easy. Understanding takes intelligence." Alaro against other cameras.
   From Figma (Alaro <> Sixjuly, node 3782:2686). Rows are the data below; styles in styles/pages.css (#p-why).
   The price under the logo is the live product price, so it always matches the rest of the page. */
import {useOptimisticVariant} from '@shopify/hydrogen';
import type {AlaroProductFragment} from 'storefrontapi.generated';
import {formatMoney} from '~/lib/money';

const ROWS: [feature: string, alaro: string, others: string][] = [
  ['Baby cry detection', 'Understands baby cries', 'Basic sound alerts'],
  ['Meaningful alerts', 'Relevant, contextual updates', 'Generic motion alerts'],
  ['Find a moment', 'Just ask Alaro', 'Search through recordings'],
  ['Daily activity', 'Understands what happened', 'Manual video review'],
  ['Stay connected', 'Talk to home from anywhere', 'Basic live viewing'],
];

export function WhyAlaro({product}: {product: AlaroProductFragment}) {
  const v = useOptimisticVariant(product.selectedOrFirstAvailableVariant, product.adjacentVariants);
  return (
    <section className="pp-why" id="p-why" aria-labelledby="p-why-h">
      <div className="why-head">
        <p className="why-eye">The difference</p>
        <h2 id="p-why-h">
          Watching is easy.
          <br />
          Understanding takes intelligence.
        </h2>
      </div>
      <table className="why-t">
        <thead>
          <tr>
            <th className="why-f" scope="col">
              Why choose Alaro?
            </th>
            <th className="why-a" scope="col">
              <span className="why-pic">
                <img src="/images/why/alaro-cam.png" width="65" height="92" alt="The Alaro Indoor Cam" loading="lazy" decoding="async" />
              </span>
              <span className="why-brand">
                <img src="/images/why/logo-fill.svg" width="67" height="20" alt="alaro" loading="lazy" />
                {v?.price && <b>{formatMoney(v.price)}</b>}
              </span>
            </th>
            <th className="why-o" scope="col">
              <img src="/images/why/other-cam.svg" width="74" height="92" alt="" loading="lazy" />
              <span>Others</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([feature, alaro, others]) => (
            <tr key={feature}>
              <th scope="row">{feature}</th>
              <td className="why-a">
                <span className="why-c">
                  <i className="why-ok">
                    <img src="/images/why/tick.svg" width="12" height="12" alt="Alaro:" />
                  </i>
                  {alaro}
                </span>
              </td>
              <td className="why-o">
                <span className="why-c">
                  <img src="/images/why/cross.svg" width="14" height="14" alt="Others:" />
                  {others}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
