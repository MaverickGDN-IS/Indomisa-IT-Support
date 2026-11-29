import { DOCUMENT, afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { SITE_CONFIG } from '../config/site.config';
import { trackContactClicks } from './core/analytics';
import { MobileCtaBar } from './shared/mobile-cta-bar';
import { SiteFooter } from './shared/site-footer';
import { SiteHeader } from './shared/site-header';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SiteHeader, SiteFooter, MobileCtaBar],
  template: `
    <app-site-header />
    <main id="main" tabindex="-1"><router-outlet /></main>
    <app-site-footer />
    <app-mobile-cta-bar />
  `,
})
export class App {
  private readonly doc = inject(DOCUMENT);

  constructor() {
    this.applyTheme();
    this.applyHeadConfig();
    afterNextRender(() => {
      this.loadAnalytics();
      trackContactClicks(this.doc);
    });
  }

  /** Theme colours from site.config.ts become CSS custom properties (baked into prerendered HTML). */
  private applyTheme() {
    const t = SITE_CONFIG.theme;
    const vars: Record<string, string> = {
      '--c-primary': t.primary,
      '--c-primary-contrast': t.primaryContrast,
      '--c-accent': t.accent,
      '--c-surface': t.surface,
      '--c-surface-alt': t.surfaceAlt,
      '--c-text': t.text,
      '--c-text-muted': t.textMuted,
      '--c-border': t.border,
      '--c-footer-bg': t.footerBg,
      '--c-footer-text': t.footerText,
      '--radius': t.radius,
      '--font-body': t.fontFamily,
      '--font-heading': t.headingFontFamily,
    };
    const style = this.doc.documentElement.style;
    Object.entries(vars).forEach(([k, v]) => style.setProperty(k, v));
  }

  private applyHeadConfig() {
    const meta = inject(Meta);
    meta.updateTag({ name: 'theme-color', content: SITE_CONFIG.theme.primary });
    if (SITE_CONFIG.analytics.googleSiteVerification) {
      meta.updateTag({ name: 'google-site-verification', content: SITE_CONFIG.analytics.googleSiteVerification });
    }
    if (SITE_CONFIG.analytics.bingSiteVerification) {
      meta.updateTag({ name: 'msvalidate.01', content: SITE_CONFIG.analytics.bingSiteVerification });
    }
    const icon = this.doc.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.setAttribute('href', SITE_CONFIG.brand.favicon); // relative to <base href>
  }

  /** GA4 is loaded only in the browser, after first render, and only if configured. */
  private loadAnalytics() {
    const id = SITE_CONFIG.analytics.ga4Id;
    if (!id) return;
    const s = this.doc.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    this.doc.head.appendChild(s);
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', id);
  }
}
