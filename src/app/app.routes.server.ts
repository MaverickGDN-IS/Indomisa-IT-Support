import { RenderMode, ServerRoute } from '@angular/ssr';
import { AREA_SLUGS, SERVICE_SLUGS } from '../content';

const services = async () => SERVICE_SLUGS.map((slug) => ({ slug }));
const areas = async () => AREA_SLUGS.map((slug) => ({ slug }));

/** Every page is prerendered to static HTML at build time. */
export const serverRoutes: ServerRoute[] = [
  { path: 'services/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: services },
  { path: 'zu/services/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: services },
  { path: 'areas/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: areas },
  { path: 'zu/areas/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: areas },
  // Unknown URLs: served by the host's 404.html (generated from /404 at build time).
  { path: '**', renderMode: RenderMode.Prerender },
];
