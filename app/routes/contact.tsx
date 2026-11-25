import type {Route} from './+types/contact';
import {SITE} from '~/config/site';
import {PortedWholePage} from '~/components/site/PortedPage';
import {CONTACT_A} from '~/components/contact/markup';
import {CONTACT_A_BEHAVIOURS} from '~/components/contact/behaviours';
import styles from '~/styles/contact.css?url';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => {
  const title = `Contact Us · ${SITE.name}`;
  const description = 'Get in touch with us for any enquiries and questions.';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
  ];
};

export default function Page() {
  return <PortedWholePage cls="ctc" mainClass="cu-page" html={CONTACT_A} behaviours={CONTACT_A_BEHAVIOURS} name="Contact" />;
}
