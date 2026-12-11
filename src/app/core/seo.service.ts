import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../../config/site.config';
import { DEFAULT_LANG, HREFLANG, LANGS, Lang } from '../../content';
import { absoluteUrl } from './paths';
import { baseGraph } from './schema';

export interface SeoData {
  lang: Lang;
  /** Language-neutral path, e.g. '/services/cctv-installation'. */
  path: string;
  title: string;
  description: string;
  /** Extra JSON-LD nodes for this page (merged into one @graph with the business node). */
  schema?: object[];
  noindex?: boolean;
  ogType?: 'website' | 'article' | 'profile';
}

const OG_LOCALE: Record<Lang, string> = { en: 'en_ZA', zu: 'zu_ZA' };

/**
 * Sets everything search engines and social previews read: <title>, meta
 * description, canonical, hreflang alternates, Open Graph, Twitter and JSON-LD.
 * Runs during prerender, so all of it is baked into the static HTML.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  update(d: SeoData): void {
    const url = absoluteUrl(d.lang, d.path);
    const image = `${SITE_CONFIG.siteUrl}/${SITE_CONFIG.brand.ogImage}`;

    this.doc.documentElement.lang = HREFLANG[d.lang];
    this.title.setTitle(d.title);

    this.setName('description', d.description);
    // hideFromSearch uses a distinct value so postbuild can still list these pages in the sitemap.
    this.setName('robots', SITE_CONFIG.hideFromSearch ? 'noindex, nofollow' : d.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    this.setProp('og:type', d.ogType ?? 'website');
    this.setProp('og:site_name', SITE_CONFIG.brand.name);
    this.setProp('og:title', d.title);
    this.setProp('og:description', d.description);
    this.setProp('og:url', url);
    this.setProp('og:image', image);
    this.setProp('og:locale', OG_LOCALE[d.lang]);
    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', d.title);
    this.setName('twitter:description', d.description);
    this.setName('twitter:image', image);

    this.setGeoTags();
    this.setLinks(d, url);
    this.setJsonLd(d, url);
  }

  private setName(name: string, content: string) {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProp(property: string, content: string) {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setGeoTags() {
    const { geo, address } = SITE_CONFIG.contact;
    this.setName('geo.region', 'ZA-KZN');
    this.setName('geo.placename', address.city);
    this.setName('geo.position', `${geo.lat};${geo.lng}`);
    this.setName('ICBM', `${geo.lat}, ${geo.lng}`);
  }

  private setLinks(d: SeoData, canonical: string) {
    const head = this.doc.head;
    head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((el) => el.remove());

    const add = (attrs: Record<string, string>) => {
      const el = this.doc.createElement('link');
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      head.appendChild(el);
    };

    add({ rel: 'canonical', href: canonical });
    if (d.noindex) return;
    for (const l of LANGS) {
      add({ rel: 'alternate', hreflang: HREFLANG[l], href: absoluteUrl(l, d.path) });
    }
    add({ rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(DEFAULT_LANG, d.path) });
  }

  private setJsonLd(d: SeoData, url: string) {
    this.doc.head.querySelectorAll('script[data-seo="jsonld"]').forEach((el) => el.remove());
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [...baseGraph(d.lang), { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.title, description: d.description, inLanguage: HREFLANG[d.lang], isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` }, about: { '@id': `${SITE_CONFIG.siteUrl}/#business` } }, ...(d.schema ?? [])],
    };
    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-seo', 'jsonld');
    // Escape "<" so content can never close the script tag.
    script.textContent = JSON.stringify(graph).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }
}
