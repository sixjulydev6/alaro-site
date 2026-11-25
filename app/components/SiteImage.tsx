import {Image} from '@shopify/hydrogen';
import type {CSSProperties, ImgHTMLAttributes} from 'react';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height' | 'src'> & {
  src?: string;
  width?: number | string;
  height?: number | string;
  /** Shopify image data (from the Storefront API). When given, Hydrogen builds the responsive srcset. */
  data?: {url: string; altText?: string | null; width?: number | null; height?: number | null} | null;
  sizes?: string;
};

const isShopifyCdn = (src: string) => /(^https?:)?\/\/cdn\.shopify\.com\//.test(src) || src.includes('/cdn/shop/');

/** Local files in public/ are served as they are: no resizing parameters. */
const localLoader = ({src}: {src?: string}) => src ?? '';

/**
 * Hydrogen's <Image> for every image on the site.
 * - Shopify CDN images get Hydrogen's responsive srcset.
 * - Local images from public/ keep their original behaviour exactly: no inline width, no lazy loading unless
 *   the markup asked for it, so the ported CSS lays them out as before.
 */
export function SiteImage({src, data, width, height, style, loading, decoding, sizes, alt = '', ...rest}: Props) {
  if (data || (src && isShopifyCdn(src))) {
    return (
      <Image
        data={data ? {...data, altText: data.altText ?? alt} : undefined}
        src={data ? undefined : src}
        alt={alt}
        sizes={sizes ?? '(min-width: 45em) 50vw, 100vw'}
        loading={loading ?? 'lazy'}
        {...(rest as object)}
        style={style}
      />
    );
  }
  // no src yet: the ported scripts fill it in at run time (e.g. the scene list), so render the bare element for them
  if (!src) return <img alt={alt} loading={loading} decoding={decoding} style={style} {...rest} />;
  const fixed = width != null ? Number(width) : undefined;
  return (
    <Image
      src={src}
      alt={alt}
      loader={localLoader}
      sizes={sizes ?? '100vw'}
      loading={loading ?? 'eager'}
      decoding={decoding ?? 'auto'}
      width={fixed}
      height={height != null ? Number(height) : undefined}
      srcSetOptions={{intervals: 0, startingWidth: 0, incrementSize: 0, placeholderWidth: undefined as unknown as number}}
      {...(rest as object)}
      // Hydrogen sets an inline width/aspect-ratio; the original CSS sizes these images, so clear them.
      style={{width: fixed ? `${fixed}px` : undefined, aspectRatio: undefined, ...(style as CSSProperties)}}
    />
  );
}
