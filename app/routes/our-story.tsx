import type {Route} from './+types/our-story';
import {SITE} from '~/config/site';
import {PortedWholePage} from '~/components/site/PortedPage';
import {STORY_A} from '~/components/story/markup';
import {STORY_A_BEHAVIOURS} from '~/components/story/behaviours';
import styles from '~/styles/story.css?url';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => {
  const title = `Our Story · ${SITE.name}`;
  const description = 'You can ask a machine almost anything now. Why can’t you ask your own home, shop or office? Intelligence that notices what matters.';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
  ];
};

export default function Page() {
  return <PortedWholePage cls="sto" mainClass="as" html={STORY_A} behaviours={STORY_A_BEHAVIOURS} name="Our Story" />;
}
