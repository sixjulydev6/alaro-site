/**
 * Turns Storefront API data (metafields, metaobjects, options) into the plain shapes the components render.
 * Mock fallbacks come from ./mock-content and are used only when the store has no data for that field.
 */
import {
  BUNDLE_OPTION_NAMES,
  COLOUR_KEYS,
  COLOUR_OPTION_NAMES,
  MOCK_COUPONS,
  MOCK_FAQ,
  MOCK_IN_THE_BOX,
  MOCK_SPECS,
  MOCK_SWATCHES,
} from './mock-content';

export type FaqItem = {question: string; answer: string};
export type SpecGroup = {id: string; title: string; rows: Array<{label: string; value: string}>};
export type InTheBoxItem = {title: string; note?: string; image?: string; icon?: 'camera' | 'plate' | 'adapter' | 'screws' | string};
export type Coupon = {code: string; title: string; description?: string};

type MetaobjectLike = {fields: Array<{key: string; value?: string | null}>} | null | undefined;
type MetafieldLike = {value?: string | null} | null | undefined;

const fieldsOf = (m: MetaobjectLike) =>
  Object.fromEntries((m?.fields ?? []).map((f) => [f.key, f.value ?? ''])) as Record<string, string>;

/** Rich text metafields come as JSON; plain text fields as strings. */
function richTextToPlain(value: string): string {
  if (!value.trim().startsWith('{')) return value;
  try {
    const walk = (n: {value?: string; children?: unknown[]}): string =>
      (n.value ?? '') + (n.children ?? []).map((c) => walk(c as {value?: string; children?: unknown[]})).join(' ');
    return walk(JSON.parse(value) as {value?: string; children?: unknown[]}).replace(/\s+/g, ' ').trim();
  } catch {
    return value;
  }
}

function parseJson<T>(m: MetafieldLike): T | null {
  if (!m?.value) return null;
  try {
    const v = JSON.parse(m.value) as T;
    return Array.isArray(v) && v.length ? v : null;
  } catch {
    return null;
  }
}

function storageBeforeAudio(specs: SpecGroup[]): SpecGroup[] {
  const storageIndex = specs.findIndex((group) => group.id === 'storage' || group.title.toLowerCase() === 'storage');
  const audioIndex = specs.findIndex((group) => group.id === 'audio' || group.title.toLowerCase() === 'audio');

  if (storageIndex > audioIndex && audioIndex !== -1) {
    const reordered = [...specs];
    const [storage] = reordered.splice(storageIndex, 1);
    reordered.splice(audioIndex, 0, storage);
    return reordered;
  }

  return specs;
}

export function faqFromMetaobjects(nodes: MetaobjectLike[] | null | undefined): FaqItem[] {
  const list = (nodes ?? [])
    .map(fieldsOf)
    .filter((f) => f.question && f.answer)
    .map((f) => ({question: f.question, answer: richTextToPlain(f.answer)}));
  return list.length ? list : MOCK_FAQ;
}

export function couponsFromMetaobjects(nodes: MetaobjectLike[] | null | undefined): Coupon[] {
  const list = (nodes ?? [])
    .map(fieldsOf)
    .filter((f) => f.code)
    .map((f) => ({code: f.code, title: f.title || f.code, description: f.description || undefined}));
  return list.length ? list : MOCK_COUPONS;
}

export function productContent(product: {
  specs?: MetafieldLike;
  inTheBox?: MetafieldLike;
  faq?: {references?: {nodes: MetaobjectLike[]} | null} | null;
}) {
  return {
    specs: storageBeforeAudio(parseJson<SpecGroup[]>(product.specs) ?? MOCK_SPECS),
    inTheBox: parseJson<InTheBoxItem[]>(product.inTheBox) ?? MOCK_IN_THE_BOX,
    faq: faqFromMetaobjects(product.faq?.references?.nodes),
  };
}

/* ---------- options ---------- */

type OptionLike = {name: string; optionValues: Array<{name: string; swatch?: {color?: string | null} | null}>};

const findOption = <T extends OptionLike>(options: T[], names: string[]) =>
  options.find((o) => names.includes(o.name.toLowerCase())) ?? null;

export const colourOption = <T extends OptionLike>(options: T[]) => findOption(options, COLOUR_OPTION_NAMES);
export const bundleOption = <T extends OptionLike>(options: T[]) => findOption(options, BUNDLE_OPTION_NAMES);

/** white / black / red: which of the static site's films and photos belong to a colour value. */
export function colourKey(value?: string | null): 'white' | 'black' | 'red' {
  return COLOUR_KEYS[(value ?? '').trim().toLowerCase()] ?? 'white';
}

export function swatchColour(value: {name: string; swatch?: {color?: string | null} | null}) {
  return value.swatch?.color || MOCK_SWATCHES[value.name.toLowerCase()] || '#cccccc';
}

/** "2" -> "Bundle of 2", "1" -> "1 camera"; anything else as written in Shopify. */
export function bundleLabel(value: string) {
  const n = Number(value.match(/^\s*(\d+)\s*$/)?.[1]);
  if (!n) return value;
  return n === 1 ? '1 camera' : `Bundle of ${n}`;
}
