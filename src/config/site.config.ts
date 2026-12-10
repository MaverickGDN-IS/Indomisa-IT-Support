/**
 * ============================================================================
 *  SITE CONFIG — the single place to plug in branding and business details.
 * ============================================================================
 *
 *  Everything a client/rebrand would change lives here: name, logo files,
 *  colours, contact details (NAP), opening hours, social links, form endpoint
 *  and analytics. Page copy lives in `src/content/{en,zu}`.
 *
 *  LOCAL SEO NOTE: the business Name, Address and Phone (NAP) below must match
 *  your Google Business Profile *exactly* (same spelling, same phone format).
 *  Inconsistent NAP across the web is one of the biggest local-ranking killers.
 *
 *  Values marked `TODO` are placeholders. `npm run build` prints a warning
 *  while any placeholder is still present in the generated HTML.
 */

export interface SiteConfig {
  /**
   * Full public URL of the site root, no trailing slash (include any sub-folder).
   * Used for canonical URLs, sitemap, OG tags. Must match `baseHref` in angular.json.
   */
  siteUrl: string;
  /**
   * Test deployment: every page gets `noindex, nofollow` so search engines ignore it.
   * Set to false on the real domain.
   */
  hideFromSearch: boolean;
  brand: {
    name: string;
    /** Registered company name (privacy policy / footer). */
    legalName: string;
    /** CIPC company registration number, e.g. "2024/123456/07". Shown in the terms when set. */
    registrationNumber: string;
    tagline: { en: string; zu: string };
    /** Paths are relative to /public. Set `logo` to null to fall back to a text wordmark. */
    logo: string | null;
    /** Optional light version for dark backgrounds (footer). */
    logoOnDark: string | null;
    logoWidth: number;
    logoHeight: number;
    favicon: string;
    /** 1200x630 image used for Facebook/WhatsApp/LinkedIn link previews. */
    ogImage: string;
  };
  theme: {
    /** Any CSS colour. These become CSS custom properties on <html>. */
    primary: string;
    primaryContrast: string;
    accent: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    textMuted: string;
    border: string;
    footerBg: string;
    footerText: string;
    radius: string;
    fontFamily: string;
    headingFontFamily: string;
  };
  contact: {
    /** Display format, e.g. "039 000 0000". */
    phoneDisplay: string;
    /** E.164 format for tel: links and schema, e.g. "+27390000000". */
    phoneE164: string;
    /** WhatsApp number in international format WITHOUT + or spaces, e.g. "27820000000". */
    whatsapp: string;
    /** Pre-filled WhatsApp message (per language). */
    whatsappMessage: { en: string; zu: string };
    email: string;
    address: {
      street: string;
      suburb: string;
      city: string;
      postalCode: string;
      province: string;
      countryCode: string;
    };
    /** Set to false if you work from home and don't want the street shown (service-area business). */
    showStreetAddress: boolean;
    geo: { lat: number; lng: number };
    /** Link to your Google Business Profile / Maps listing. */
    googleMapsUrl: string;
    /** Google "write a review" short link (from your Business Profile). */
    googleReviewUrl: string;
  };
  /** Schema.org openingHoursSpecification. 24h "HH:MM". */
  hours: { days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[]; opens: string; closes: string }[];
  /** Shown in the trust bar. Leave a value empty to hide that item. */
  highlights: {
    yearsExperience: string;
    responseTime: { en: string; zu: string };
    afterHours: { en: string; zu: string };
  };
  social: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    tiktok?: string;
    youtube?: string;
  };
  forms: {
    /**
     * POST endpoint that accepts JSON (e.g. Formspree "https://formspree.io/f/xxxx",
     * Getform, Basin, or your own API). Leave empty and the form falls back to
     * opening WhatsApp with the message pre-filled.
     */
    endpoint: string;
  };
  analytics: {
    /** Google Analytics 4 measurement ID, e.g. "G-XXXXXXX". Empty = disabled. */
    ga4Id: string;
    /** Google Search Console HTML-tag verification code. */
    googleSiteVerification: string;
    /** Bing Webmaster Tools verification code. */
    bingSiteVerification: string;
  };
  seo: {
    /** Schema.org LocalBusiness subtype(s). */
    schemaType: string[];
    priceRange: string;
    /** Year the business started, used in schema `foundingDate`. */
    foundingYear: string;
    /** Radius (km) around Port Shepstone you're willing to travel; used in schema. */
    serviceRadiusKm: number;
  };
}

export const SITE_CONFIG: SiteConfig = {
  // Live on the custom domain via GitHub Pages (must match the custom domain set in repo Settings → Pages;
  // "baseHref" in angular.json is "/"). Set hideFromSearch: true only for a test/staging copy.
  siteUrl: 'https://indomisaitsupport.co.za',
  hideFromSearch: false,

  brand: {
    name: 'Indomisa IT Solutions', // must match the Google Business Profile name exactly
    legalName: 'Indomisa IT Solutions (Pty) Ltd', // registered company name (confirmed)
    registrationNumber: '', // TODO: add the CIPC registration number
    tagline: {
      en: 'Fibre, Wi-Fi, CCTV & IT technicians on the KZN South Coast',
      zu: 'Ochwepheshe be-Fibre, Wi-Fi, CCTV ne-IT eNingizimu Ugu lwe-KZN',
    },
    logo: 'brand/logo.svg',
    logoOnDark: 'brand/logo-on-dark.svg',
    logoWidth: 142,
    logoHeight: 52,
    favicon: 'favicon.ico',
    ogImage: 'brand/og-image.png',
  },

  theme: {
    // 60/30/10 complementary scheme: steel-navy ground, orange = clickable (see styles.scss for the full palette)
    primary: '#F3821D',
    primaryContrast: '#131E28',
    accent: '#F3821D',
    surface: '#F4F7FB',
    surfaceAlt: '#E8EFF5',
    text: '#131E28',
    textMuted: '#4E5D6A',
    border: '#D3DCE4',
    footerBg: '#071F31',
    footerText: '#F0F6FC',
    radius: '0',
    // Self-hosted in public/fonts (see @font-face in src/styles.scss)
    fontFamily: "'Barlow', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
    headingFontFamily: "'Barlow Condensed', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
  },

  contact: {
    phoneDisplay: '061 524 9848',
    phoneE164: '+27615249848',
    whatsapp: '27615249848', // same cellphone as phoneE164
    whatsappMessage: {
      en: 'Hi, I found you on your website and need help with: ',
      zu: 'Sawubona, nginitholile kuwebhusayithi yenu, ngidinga usizo nge: ',
    },
    email: 'indomisa.support@gmail.com',
    address: {
      street: '0 Example Street', // TODO
      suburb: 'Port Shepstone',
      city: 'Port Shepstone',
      postalCode: '4240',
      province: 'KwaZulu-Natal',
      countryCode: 'ZA',
    },
    showStreetAddress: false,
    geo: { lat: -30.7414, lng: 30.4549 }, // Port Shepstone CBD — TODO: replace with your exact pin
    googleMapsUrl: '', // TODO
    googleReviewUrl: '', // TODO
  },

  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    { days: ['Saturday'], opens: '08:00', closes: '13:00' },
  ],

  highlights: {
    yearsExperience: '5+', // TODO
    responseTime: { en: 'Same-day call-outs', zu: 'Siyafika ngalo lolo suku' },
    afterHours: { en: 'After-hours emergencies', zu: 'Izimo eziphuthumayo ngemva kwamahora' },
  },

  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
  },

  forms: {
    endpoint: '', // TODO: e.g. 'https://formspree.io/f/abcd1234'
  },

  analytics: {
    ga4Id: '', // leave empty: Google Tag Manager (GTM-K38WC43W in src/index.html) loads GA4 instead
    googleSiteVerification: '',
    bingSiteVerification: '',
  },

  seo: {
    schemaType: ['LocalBusiness', 'ProfessionalService'],
    priceRange: 'R',
    foundingYear: '',
    serviceRadiusKm: 350, // furthest route town (Mthatha) is ~340 km by road
  },
};
