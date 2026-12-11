# Indomisa IT Solutions — website

Live at https://indomisaitsupport.co.za (the domain keeps the original name; the business trades as Indomisa IT Solutions).

An SEO-first, statically prerendered Angular 22 website for an IT and technician business in Port Shepstone, KZN. It targets local searches across the South Coast and the Ugu District, in English and isiZulu.

## Quick start

```bash
npm install
npm start            # dev server → http://localhost:4200
npm run build        # prerender every page + sitemap.xml + robots.txt + 404.html
npm run serve:dist   # preview the built static site → http://localhost:4300
```

Deploy the folder `dist/indomisa-it-support/browser` to any static host, such as Cloudflare Pages, Netlify, Firebase Hosting, S3 + CloudFront or cPanel.

## Deployment (GitHub Pages, custom domain)

Every push to `main` builds and publishes the site via `.github/workflows/deploy-pages.yml`
(repo **Settings → Pages → Source: GitHub Actions**, **Custom domain: indomisaitsupport.co.za**, Enforce HTTPS).
Live at **https://indomisaitsupport.co.za** (www redirects to it). GitHub issues and renews the SSL certificate automatically.

DNS (at the domain host): four `@` A records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
`www` CNAME → `maverickgdn-is.github.io`. Leave the mail/ftp records alone.

The site is built for the domain root (`"baseHref": "/"`) and `siteUrl` in `site.config.ts` must match the custom domain
exactly — canonicals, hreflang, sitemap and structured data all use it.
Asset and page links are relative to the base href, so the site can also be built into a sub-folder
(e.g. `"baseHref": "/repo-name/"` + matching `siteUrl`, with `hideFromSearch: true` for a test copy).

After launch: verify the domain in Google Search Console and submit `https://indomisaitsupport.co.za/sitemap.xml`.

## Where things live

| What | File |
| --- | --- |
| **Branding, logo, colours, contact details, hours, socials, form endpoint, analytics** | `src/config/site.config.ts` |
| Logo and image files | `public/brand/`: `logo.svg` (light backgrounds), `logo-on-dark.svg` (footer), `favicon.svg`/`.ico`/`-16`/`-32`, `icon-192`/`-512`/`icon.svg` (manifest), `apple-touch-icon.png`, `og-image.png` (link previews). `public/favicon.ico` is a copy of the brand favicon. |
| Services, areas and help topics (slugs, icons, related links, distances) | `src/content/catalog.ts` |
| Everyday-problem help pages (written the way people search) | `src/content/en/help.ts`, `src/content/zu/help.ts` |
| English copy | `src/content/en/` (`services.ts`, `areas.ts`, `index.ts` for pages and UI) |
| isiZulu copy | `src/content/zu/` (same structure) |
| Global styles (3a navy + orange system: palette, shadows, components) | `src/styles.scss` |
| SEO tags and structured data | `src/app/core/seo.service.ts`, `src/app/core/schema.ts` |

TypeScript makes sure both languages have copy for every service and area. If you add a service to `catalog.ts`, the build fails until you write its English and isiZulu copy.

### Rebranding (plug and play)

1. Replace the files in `public/brand/`, keeping the same names, or point `brand.logo` and the other paths elsewhere. Set `logo: null` to show a text wordmark instead.
2. Change `theme` colours and fonts in `site.config.ts`. They become CSS variables, so there's nothing else to edit.
3. Update `name` and `theme_color` in `public/site.webmanifest`.

## Pages generated (141)

For each language (`/` for English, `/zu/` for isiZulu): Home, Services, 14 service pages, Areas, 38 area pages (36 route towns, Durban metro and the Ugu District page), Help, 8 help pages for everyday problems ("WiFi not working", "slow internet"…), About, Technician profile (/about/technician), Contact, FAQ, Privacy and Terms & Conditions (/terms — linked from quotes and invoices; English is binding, /zu/terms shows it with a notice and is noindex). There is also one 404 page.

## SEO built in

- **Static HTML for every URL.** Crawlers and WhatsApp/Facebook previews see the full content without running JavaScript.
- Every page has its own `<title>` and meta description, written around local keywords such as "… Port Shepstone".
- Every page has a canonical URL, plus `hreflang` alternates (`en-ZA`, `zu-ZA`, `x-default`) and the matching `<html lang>`.
- Open Graph and Twitter cards, plus geo meta tags.
- **JSON-LD structured data:**
  - `LocalBusiness` with your contact details (NAP), hours, geo position, `areaServed` (every town plus a radius) and an offer catalogue.
  - `Service` on each service and area page.
  - `FAQPage` and `BreadcrumbList`.
- Each area page has its own local intro. This avoids "doorway page" penalties.
- Strong internal linking: services link to areas, areas link to services, and nearby areas link to each other. Footer links reach every page.
- `sitemap.xml` (with hreflang) and `robots.txt` are generated from the prerendered pages, so they're never out of date.
- The site is fast: self-hosted Barlow / Barlow Condensed 600+700 (latin woff2, `font-display: swap`, heading weight preloaded, files in `public/fonts/`), no images in the critical path, inline SVG icons, and analytics load only after the page renders.
- GA4 events (when `analytics.ga4Id` is set): `click_call`, `click_whatsapp` (every tel: and WhatsApp link, site-wide) and `finder_submit` (home page service + area finder).
- Accessibility: skip link, semantic landmarks, native `<details>` FAQs, and visible focus outlines.
- Conversion: a sticky Call/WhatsApp bar on mobile, plus a quote form. Without a form endpoint, the form sends the enquiry through WhatsApp instead.

## Launch checklist

`npm run build` warns while any placeholder is still in the built site.

- [ ] `site.config.ts`: real `siteUrl`, phone, WhatsApp, email, address, map pin (`geo`), hours and socials.
- [ ] `forms.endpoint`: for example, create a free Formspree form and paste its URL.
- [ ] Have a **native isiZulu speaker review** `src/content/zu/`. It was drafted for launch.
- [ ] Check the approximate distances in `catalog.ts`, and fill in the `TODO`s in the copy (About story, payment methods, privacy policy review).
- [ ] **Google Business Profile.** This matters more than anything else for local ranking. Use exactly the same name, phone and address as `site.config.ts`, set your service areas, add photos and ask customers for reviews.
- [ ] Google Search Console: verify the site (`analytics.googleSiteVerification`), then submit `https://indomisaitsupport.co.za/sitemap.xml`. Do the same in Bing Webmaster Tools.
- [ ] Optionally add the GA4 ID to `analytics.ga4Id`.
- [ ] List the business with the same NAP on local directories (Yellow Pages SA, Snupit, Cylex, the Hibiscus Coast business directory and others).

## Growing rankings after launch

- Add real job examples and photos to the area and service pages. Fresh local proof is what ranks.
- Add a blog or "projects" section, for example "Fibre cutover in Uvongo" or "Farm CCTV near Paddock".
- Collect Google reviews and show them on the site with `Review` schema.
