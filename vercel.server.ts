import * as build from 'virtual:react-router/server-build';
import {createRequestHandler, storefrontRedirect} from '@shopify/hydrogen';
import {env as processEnv} from 'node:process';
import {createVercelHydrogenRouterContext} from '~/lib/vercel-context';

export default async function handleRequest(request: Request): Promise<Response> {
  let hydrogenContext:
    | Awaited<ReturnType<typeof createVercelHydrogenRouterContext>>
    | undefined;

  const reactRouterHandler = createRequestHandler({
    build,
    mode: processEnv.NODE_ENV,
    getLoadContext: async (routerRequest) => {
      hydrogenContext =
        await createVercelHydrogenRouterContext(routerRequest);
      return hydrogenContext;
    },
  });

  const response = await reactRouterHandler(request);

  if (hydrogenContext?.session.isPending) {
    response.headers.set(
      'Set-Cookie',
      await hydrogenContext.session.commit(),
    );
  }

  if (response.status === 404 && hydrogenContext) {
    return storefrontRedirect({
      request,
      response,
      storefront: hydrogenContext.storefront,
    });
  }

  return response;
}
