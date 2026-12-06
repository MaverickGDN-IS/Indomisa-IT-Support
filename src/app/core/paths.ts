import { SITE_CONFIG } from '../../config/site.config';
import { DEFAULT_LANG, Lang } from '../../content';

/** Language prefix for a route: '' for the default language, '/zu' otherwise. */
export function langPrefix(lang: Lang): string {
  return lang === DEFAULT_LANG ? '' : `/${lang}`;
}

/**
 * Builds a site-relative URL for a language-neutral path.
 *   link('en', '/services')  -> '/services'
 *   link('zu', '/services')  -> '/zu/services'
 *   link('zu', '/')          -> '/zu'
 */
export function link(lang: Lang, path: string): string {
  const clean = path === '/' ? '' : path.replace(/\/+$/, '');
  return `${langPrefix(lang)}${clean}` || '/';
}

/**
 * Same as link(), but relative to <base href> ("./services"), for plain href/action attributes
 * that the router does not rewrite. Works at a domain root and in a sub-folder.
 */
export function baseHref(lang: Lang, path: string): string {
  return '.' + link(lang, path);
}

export function absoluteUrl(lang: Lang, path: string): string {
  return `${SITE_CONFIG.siteUrl}${link(lang, path)}`;
}

/** Strip the language prefix from a router URL, returning [lang, neutralPath]. */
export function splitLang(url: string): [Lang, string] {
  const path = url.split(/[?#]/)[0] || '/';
  if (path === '/zu' || path.startsWith('/zu/')) {
    return ['zu', path.slice(3) || '/'];
  }
  return ['en', path];
}

export function telLink(): string {
  return `tel:${SITE_CONFIG.contact.phoneE164}`;
}

/** WhatsApp link with an exact pre-filled message (no default greeting added). */
export function whatsappText(text: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function whatsappLink(lang: Lang, extra = ''): string {
  const text = SITE_CONFIG.contact.whatsappMessage[lang] + extra;
  return `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject = ''): string {
  return `mailto:${SITE_CONFIG.contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
}
