/* Product page: "Watching is easy. Understanding takes intelligence." Alaro against other cameras.
   From Figma (Alaro <> Sixjuly, node 3782:2686). Rows are the data below; styles in styles/pages.css (#p-why).
   The prices in the first row are fixed, as in the design (₹2,999 against ₹3,870). */
import type {AlaroProductFragment} from 'storefrontapi.generated';

const ROWS: [feature: string, alaro: string, others: string][] = [
  ['Baby cry detection', 'Understands baby cries', 'Basic sound alerts'],
  ['Meaningful alerts', 'Relevant, contextual updates', 'Generic motion alerts'],
  ['Find a moment', 'Just ask Alaro', 'Search through recordings'],
  ['Daily activity', 'Understands what happened', 'Manual video review'],
  ['Stay connected', 'Talk to home from anywhere', 'Basic live viewing'],
];

/* each column is labelled "4MP Wi-Fi Camera"; the prices sit in their own first row (product page and cart alike) */
const OTHERS_PRICE = '₹3,870';
const ALARO_PRICE = '₹2,999'; /* as in the design (fixed, like the Others price) */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function WhyAlaro({product}: {product: AlaroProductFragment}) {
  return (
    <section className="pp-why why-cart" id="p-why" aria-labelledby="p-why-h">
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
                <small>4MP Wi-Fi Camera</small>
              </span>
            </th>
            <th className="why-o" scope="col">
              <img src="/images/why/other-cam-comparison.png" width="97" height="86" alt="" loading="lazy" decoding="async" />
              <span>Others</span>
              <small>4MP Wi-Fi Camera</small>
            </th>
          </tr>
        </thead>
        <tbody>
            <tr className="why-price">
              <th scope="row">Price</th>
              <td className="why-a">
                <span className="why-c">
                  <b>{ALARO_PRICE}</b>
                </span>
              </td>
              <td className="why-o">
                <span className="why-c">{OTHERS_PRICE}</span>
              </td>
            </tr>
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
