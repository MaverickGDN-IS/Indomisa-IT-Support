/**
 * Analytics events go to the Google Tag Manager dataLayer (GTM-N5L38MRD, loaded in index.html).
 * In GTM, create a "Custom Event" trigger for each event name (click_call, click_whatsapp,
 * finder_submit) and fire your GA4 event tag on it. Safe to call anywhere: a no-op during prerender.
 */
export function track(event: string, params: Record<string, string | number> = {}): void {
  const w = globalThis as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...params });
}

/** Delegated listener: every tel: and WhatsApp link on the site is tracked, wherever it lives. */
export function trackContactClicks(doc: Document): void {
  doc.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const page = location.pathname;
    if (a.href.startsWith('tel:')) track('click_call', { page });
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(a.href)) track('click_whatsapp', { page });
  });
}
