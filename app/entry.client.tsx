import {HydratedRouter} from 'react-router/dom';
import {startTransition} from 'react';
import {hydrateRoot} from 'react-dom/client';
import {NonceProvider} from '@shopify/hydrogen';

if (!window.location.origin.includes('webcache.googleusercontent.com')) {
  startTransition(() => {
    // Extract nonce from existing script tags
    const existingNonce =
      document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce;

    // No <StrictMode>: its development-only double run of effects would start the ported animation scripts
    // twice on the same DOM (see app/lib/dom-scope.ts). Production behaviour is unchanged by this.
    hydrateRoot(
      document,
        <NonceProvider value={existingNonce}>
          <HydratedRouter />
        </NonceProvider>
      ,
    );
  });
}
