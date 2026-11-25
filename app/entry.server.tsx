import {ServerRouter} from 'react-router';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import {
  createContentSecurityPolicy,
  type HydrogenRouterContextProvider,
} from '@shopify/hydrogen';
import type {EntryContext} from 'react-router';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  context: HydrogenRouterContextProvider,
) {
  const {nonce, header, NonceProvider} = createContentSecurityPolicy({
    shop: {
      checkoutDomain: context.env.PUBLIC_CHECKOUT_DOMAIN,
      storeDomain: context.env.PUBLIC_STORE_DOMAIN,
    },
    // alaro: the hero film plays from a blob: URL; Bunny Stream (HLS via hls.js) serves from *.b-cdn.net
    mediaSrc: ["'self'", 'blob:', 'data:', 'https://cdn.shopify.com', 'https://*.b-cdn.net', 'https://*.mediadelivery.net'],
    imgSrc: ["'self'", 'blob:', 'data:', 'https://cdn.shopify.com', 'https://*.b-cdn.net', 'http://localhost:*'],
    connectSrc: ["'self'", 'https://monorail-edge.shopifysvc.com', 'http://localhost:*', 'ws://localhost:*', 'ws://127.0.0.1:*', 'https://*.b-cdn.net', 'https://*.mediadelivery.net'],
    workerSrc: ["'self'", 'blob:'],
  });

  const body = await renderToReadableStream(
    <NonceProvider>
      <ServerRouter
        context={reactRouterContext}
        url={request.url}
        nonce={nonce}
      />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    },
  );

  if (isbot(request.headers.get('user-agent'))) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  responseHeaders.set('Content-Security-Policy', header);

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
