import type {Route} from './+types/journal._index';
import {ComingSoon} from '~/components/site/ComingSoon';
import {SITE} from '~/config/site';

export const meta: Route.MetaFunction = () => [{title: `Journal · ${SITE.name}`}, {name: 'description', content: 'Stories are on their way. Check back soon.'}];

export default function Page() {
  return <ComingSoon kicker="Journal" title="The Alaro Journal" text="Stories are on their way. Check back soon." />;
}
