/**
 * Content model. Language-neutral data (slugs, icons, relationships) lives in
 * `catalog.ts`; translated copy lives in `en/` and `zu/`. TypeScript enforces
 * that every language provides copy for every service and area.
 */

export type Lang = 'en' | 'zu';
export const LANGS: Lang[] = ['en', 'zu'];
export const DEFAULT_LANG: Lang = 'en';
export const HREFLANG: Record<Lang, string> = { en: 'en-ZA', zu: 'zu-ZA' };

export type IconName =
  | 'fibre'
  | 'signal'
  | 'cable'
  | 'satellite'
  | 'router'
  | 'settings'
  | 'camera'
  | 'wrench'
  | 'remote'
  | 'laptop'
  | 'antenna'
  | 'battery'
  | 'building'
  | 'backup'
  | 'mail'
  | 'phone'
  | 'whatsapp'
  | 'pin'
  | 'clock'
  | 'check'
  | 'shield'
  | 'star'
  | 'arrow'
  | 'search';

export type ServiceCategory = 'connectivity' | 'networking' | 'security' | 'support';

export interface Faq {
  q: string;
  a: string;
}

export interface Feature {
  title: string;
  text: string;
}

/** Translated copy for one service. */
export interface ServiceCopy {
  name: string;
  /** One-line card summary (≈ 120 chars). */
  summary: string;
  /** <title>, ≈ 50–60 chars. Location keyword near the front. */
  metaTitle: string;
  /** Meta description, ≈ 140–160 chars, includes a call to action. */
  metaDescription: string;
  h1: string;
  intro: string[];
  features: Feature[];
  /** "Ideal for" bullets (who needs this). */
  idealFor: string[];
  faqs: Faq[];
}

/** Translated copy for one area. Must be unique per area to avoid thin/doorway pages. */
export interface AreaCopy {
  /** Unique paragraph(s) about IT/connectivity needs in this specific place. */
  intro: string[];
  /** Short line used on cards and in the areas list. */
  summary: string;
}

export interface UiCopy {
  nav: { home: string; services: string; areas: string; help: string; about: string; faq: string; contact: string };
  cta: {
    call: string;
    /** Button label that includes the number, e.g. "Call 039 000 0000". */
    callNumber: (phone: string) => string;
    whatsapp: string;
    quote: string;
    email: string;
    viewService: string;
    allServices: string;
    allAreas: string;
    learnMore: string;
  };
  common: {
    /** Help-topic UI: section heading, page sub-headings, town-specific heading. */
    helpHeading: string;
    helpIntro: string;
    quickChecks: string;
    whenToCall: string;
    howWeFix: string;
    problemsIn: (town: string) => string;
    allHelp: string;
    skipToContent: string;
    languageName: string;
    switchLanguage: string;
    breadcrumbHome: string;
    faqHeading: string;
    idealFor: string;
    whatWeDo: string;
    relatedServices: string;
    areasWeServe: string;
    popularIn: (town: string) => string;
    nearbyAreas: string;
    allServicesIn: (town: string) => string;
    contactHeading: string;
    hours: string;
    closed: string;
    days: Record<string, string>;
    followUs: string;
    serviceAreaNote: string;
    rights: string;
    privacy: string;
    terms: string;
    important: string;
    approxDistance: (km: number) => string;
    /** Keyword anchor text for area links, e.g. "IT technician Margate". */
    areaLink: (town: string) => string;
    /** Shown instead of a distance for the home-base town. */
    baseLabel: string;
    callOutHeading: string;
    ctaBandTitle: string;
    ctaBandText: string;
    menu: string;
    close: string;
  };
  categories: Record<ServiceCategory, string>;
  regions: Record<'south' | 'north' | 'inland' | 'district', string>;
  form: {
    heading: string;
    intro: string;
    name: string;
    phone: string;
    email: string;
    area: string;
    service: string;
    message: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    selectPlaceholder: string;
    other: string;
    required: string;
    viaWhatsapp: string;
  };
  notFound: { title: string; text: string; back: string };
}

export interface HomeCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  servicesHeading: string;
  servicesIntro: string;
  /** Hero service + area finder. */
  /** Part of `h1` shown in the highlight colour (must appear verbatim in h1; the H1 stays one element). */
  h1Highlight: string;
  finder: {
    title: string;
    meta: (towns: number, services: number) => string;
    serviceLabel: string;
    servicePlaceholder: string;
    areaLabel: string;
    areaPlaceholder: string;
    submit: string;
  };
  /** Sub-lines under the four trust items: base, response time, after hours, experience. */
  trustSubs: { base: string; response: string; afterHours: string; experience: string };
  /** H2s; processHeading / areasHeading are shown as the small kicker above them. */
  processTitle: string;
  areasTitle: string;
  allServicesCount: (n: number) => string;
  /** Text beside the FAQ heading. */
  faqAside: string;
  whyHeading: string;
  why: Feature[];
  processHeading: string;
  process: Feature[];
  areasHeading: string;
  areasIntro: string;
  faqs: Faq[];
}

export interface PageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
}

export interface AboutCopy extends PageCopy {
  sections: { heading: string; body: string[] }[];
}

/**
 * Everyday-problem help page ("WiFi not working", "slow laptop"…). Written the way people
 * search, with quick self-help checks first and a clear "we can fix it" call to action.
 */
export interface HelpCopy {
  /** Card / link title in plain language, e.g. "WiFi not working". */
  name: string;
  /** One-line card summary. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  /** Safe things the visitor can try themselves first. */
  checks: Feature[];
  /** Signs it needs a technician. */
  whenToCall: string[];
  /** How we fix it on a call-out. */
  howWeFix: string[];
  faqs: Faq[];
  /** Pre-filled WhatsApp message describing the problem. */
  whatsapp: string;
}

/** "Meet your technician" page (/about/technician) and the cards that link to it. */
export interface TechnicianCopy {
  metaTitle: string;
  metaDescription: string;
  name: string;
  role: string;
  /** Short line for cards on the home and About pages. */
  cardText: string;
  cardLink: string;
  kicker: string;
  bio: string[];
  /** Quick facts shown as stat tiles. */
  facts: { value: string; label: string }[];
  skillsHeading: string;
  skills: { group: string; items: string[] }[];
  experienceHeading: string;
  experience: { role: string; org: string; period: string; points: string[] }[];
  extrasHeading: string;
  extras: string[];
  ctaHeading: string;
  ctaText: string;
}

/** Terms & Conditions: numbered sections; `important` ones are highlighted. */
export interface TermsCopy extends PageCopy {
  /** Shown above the terms, e.g. "available in English only" on the isiZulu page. */
  notice?: string;
  sections: { heading: string; body: string[]; list?: string[]; important?: boolean }[];
}

export interface AreaPageTemplates {
  metaTitle: (town: string) => string;
  metaDescription: (town: string, province: Province) => string;
  h1: (town: string) => string;
  faqs: (town: string, km: number | null) => Faq[];
}

export interface ContentBundle {
  lang: Lang;
  ui: UiCopy;
  home: HomeCopy;
  servicesIndex: PageCopy;
  areasIndex: PageCopy;
  about: AboutCopy;
  contact: PageCopy;
  faq: PageCopy & { groups: { heading: string; faqs: Faq[] }[] };
  privacy: PageCopy & { sections: { heading: string; body: string[] }[] };
  areaTemplates: AreaPageTemplates;
  helpIndex: PageCopy;
  terms: TermsCopy;
  technician: TechnicianCopy;
  help: Record<HelpSlug, HelpCopy>;
  services: Record<ServiceSlug, ServiceCopy>;
  areas: Record<AreaSlug, AreaCopy>;
}

/* ----- Catalog (language-neutral) ---------------------------------------- */

export type ServiceSlug =
  | 'fibre-installation-cutovers'
  | 'signal-investigations'
  | 'network-cabling'
  | 'vsat-satellite-internet'
  | 'router-wifi-installation'
  | 'router-configuration'
  | 'cctv-installation'
  | 'onsite-offline-support'
  | 'lte-5g-antenna-installation'
  | 'power-backup-ups'
  | 'computer-laptop-repairs'
  | 'remote-it-support'
  | 'business-it-support'
  | 'email-backup-cloud';

export type AreaSlug =
  | 'port-shepstone'
  | 'oslo-beach'
  | 'umtentweni'
  | 'sea-park'
  | 'southport'
  | 'hibberdene'
  | 'pennington'
  | 'umzinto'
  | 'shelly-beach'
  | 'uvongo'
  | 'margate'
  | 'ramsgate'
  | 'southbroom'
  | 'port-edward'
  | 'marburg'
  | 'gamalakhe'
  | 'oribi-gorge'
  | 'paddock'
  | 'izingolweni'
  | 'harding'
  // Route 1 extension (Eastern Cape)
  | 'bizana'
  | 'flagstaff'
  | 'lusikisiki'
  | 'port-st-johns'
  // Route 2 (N2 inland) + Route 4
  | 'kokstad'
  | 'matatiele'
  | 'mount-ayliff'
  | 'mount-frere'
  | 'qumbu'
  | 'tsolo'
  | 'mthatha'
  // Route 3 (north coast + inland to Ixopo)
  | 'mtwalume'
  | 'park-rynie'
  | 'high-flats'
  | 'ixopo'
  | 'umzimkulu'
  // Metro-wide page (not on a route)
  | 'durban'
  | 'ugu-district';

export interface ServiceMeta {
  slug: ServiceSlug;
  icon: IconName;
  category: ServiceCategory;
  related: ServiceSlug[];
  /** Feature on the home page grid. */
  featured: boolean;
}

export type Province = 'KwaZulu-Natal' | 'Eastern Cape';

export interface AreaMeta {
  slug: AreaSlug;
  name: string;
  /** Route group: south = Route 1 (coast to Port St Johns), north = Route 3 (to Ixopo/Umzimkulu),
   *  inland = Route 2 + 4 (N2 to Mthatha, Kokstad to Matatiele), district = Ugu-wide page. */
  region: 'south' | 'north' | 'inland' | 'district';
  /** Approximate road distance from Port Shepstone CBD; null for the HQ / district page. */
  distanceKm: number | null;
  /** Local municipality, for schema `containedInPlace`. */
  municipality: string;
  /** Province (several route towns are in the Eastern Cape). */
  province: Province;
  popularServices: ServiceSlug[];
  nearby: AreaSlug[];
}

export type HelpSlug =
  | 'wifi-not-working'
  | 'slow-internet'
  | 'weak-wifi-signal'
  | 'fibre-not-working'
  | 'internet-down-load-shedding'
  | 'cctv-not-working'
  | 'slow-laptop-computer'
  | 'poor-cellphone-signal';

export interface HelpMeta {
  slug: HelpSlug;
  icon: IconName;
  /** Services that fix this problem (linked from the help page). */
  services: ServiceSlug[];
}
