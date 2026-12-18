import {InMemoryCache} from '@shopify/hydrogen';
import {waitUntil} from '@vercel/functions';
import {createHydrogenRouterContext} from '~/lib/context';

const vercelCache = new InMemoryCache();

export async function createVercelHydrogenRouterContext(request: Request) {
  const env = process.env as unknown as Env;

  return createHydrogenRouterContext(
    request,
    env,
    {waitUntil},
    vercelCache,
  );
}
