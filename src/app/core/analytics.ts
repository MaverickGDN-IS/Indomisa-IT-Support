/**
 * GA4 event helper. A no-op until gtag is loaded (i.e. when analytics.ga4Id is empty,
 * during prerender, or before the script has loaded), so it is always safe to call.
 */
export function track(event: string, params: Record<string, string | number> = {}): void {
  const g = (globalThis as { gtag?: (...a: unknown[]) => void }).gtag;
  if (typeof g === 'function') g('event', event, params);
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
