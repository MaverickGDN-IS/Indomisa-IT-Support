import { CONTENT_EN } from './en';
import { ContentBundle, Lang } from './types';
import { CONTENT_ZU } from './zu';

export * from './types';
export * from './catalog';

const BUNDLES: Record<Lang, ContentBundle> = { en: CONTENT_EN, zu: CONTENT_ZU };

export function getContent(lang: Lang): ContentBundle {
  return BUNDLES[lang] ?? CONTENT_EN;
}
