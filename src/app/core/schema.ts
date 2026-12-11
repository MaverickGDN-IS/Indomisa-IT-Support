import { SITE_CONFIG } from '../../config/site.config';
import { AREAS, AreaMeta, Faq, HREFLANG, Lang, SERVICES, ServiceCopy, getContent } from '../../content';
import { absoluteUrl } from './paths';

const BIZ_ID = `${SITE_CONFIG.siteUrl}/#business`;

function place(a: AreaMeta) {
  return a.region === 'district'
    ? { '@type': 'AdministrativeArea', name: 'Ugu District Municipality' }
    : { '@type': 'City', name: a.name, containedInPlace: { '@type': 'AdministrativeArea', name: a.municipality } };
}

/** LocalBusiness + WebSite nodes, included on every page. */
export function baseGraph(lang: Lang): object[] {
  const c = SITE_CONFIG;
  const content = getContent(lang);
  const sameAs = Object.values(c.social).filter((v): v is string => !!v);
  if (c.contact.googleMapsUrl) sameAs.push(c.contact.googleMapsUrl);

  const business: Record<string, unknown> = {
    '@type': c.seo.schemaType,
    '@id': BIZ_ID,
    name: c.brand.name,
    legalName: c.brand.legalName,
    description: c.brand.tagline[lang],
    url: absoluteUrl(lang, '/'),
    telephone: c.contact.phoneE164,
    email: c.contact.email,
    image: `${c.siteUrl}/${c.brand.ogImage}`,
    logo: c.brand.logo ? `${c.siteUrl}/${c.brand.logo}` : undefined,
    priceRange: c.seo.priceRange,
    foundingDate: c.seo.foundingYear || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.contact.showStreetAddress ? c.contact.address.street : undefined,
      addressLocality: c.contact.address.city,
      postalCode: c.contact.address.postalCode,
      addressRegion: c.contact.address.province,
      addressCountry: c.contact.address.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', latitude: c.contact.geo.lat, longitude: c.contact.geo.lng },
    hasMap: c.contact.googleMapsUrl || undefined,
    openingHoursSpecification: c.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [
      ...AREAS.map(place),
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: c.contact.geo.lat, longitude: c.contact.geo.lng },
        geoRadius: c.seo.serviceRadiusKm * 1000,
      },
    ],
    knowsLanguage: ['en', 'zu'],
    sameAs: sameAs.length ? sameAs : undefined,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: content.ui.nav.services,
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: content.services[s.slug].name, url: absoluteUrl(lang, `/services/${s.slug}`) },
      })),
    },
  };

  return [
    business,
    {
      '@type': 'WebSite',
      '@id': `${c.siteUrl}/#website`,
      url: c.siteUrl,
      name: c.brand.name,
      inLanguage: [HREFLANG.en, HREFLANG.zu],
      publisher: { '@id': BIZ_ID },
    },
  ];
}

export function breadcrumbSchema(lang: Lang, items: { name: string; path: string }[]): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(lang, it.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]): object {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema(lang: Lang, slug: string, s: ServiceCopy, area?: AreaMeta): object {
  return {
    '@type': 'Service',
    name: area ? `${s.name} — ${area.name}` : s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(lang, `/services/${slug}`),
    provider: { '@id': BIZ_ID },
    areaServed: area ? place(area) : AREAS.map(place),
    inLanguage: HREFLANG[lang],
  };
}

/** Person node for the technician profile, linked to the business. */
export function personSchema(lang: Lang, p: { name: string; role: string; skills: string[]; image: string; path: string }): object {
  return {
    '@type': 'Person',
    '@id': `${SITE_CONFIG.siteUrl}/#technician`,
    name: p.name,
    jobTitle: p.role,
    image: `${SITE_CONFIG.siteUrl}/${p.image}`,
    url: absoluteUrl(lang, p.path),
    worksFor: { '@id': BIZ_ID },
    knowsAbout: p.skills,
    knowsLanguage: 'en',
    homeLocation: { '@type': 'Place', name: 'Shelly Beach, KwaZulu-Natal' },
  };
}
