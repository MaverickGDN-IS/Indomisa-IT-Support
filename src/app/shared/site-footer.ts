import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { AREAS, AreaSlug, SERVICES } from '../../content';
import { LangService } from '../core/lang.service';
import { link, mailtoLink, telLink, whatsappLink } from '../core/paths';
import { BrandLogo } from './brand-logo';
import { Icon } from './icon';

/** Main towns linked from every page (all areas stay one click away via /areas). */
const FOOTER_AREAS: AreaSlug[] = ['port-shepstone', 'margate', 'ixopo', 'kokstad', 'mthatha'];

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BrandLogo, Icon],
  template: `
    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div class="site-footer__col site-footer__col--brand">
          <app-brand-logo [onDark]="true" [height]="64" />
          <p>{{ ui().common.serviceAreaNote }}</p>
          @if (socials.length) {
            <p class="site-footer__social">
              <span>{{ ui().common.followUs }}:</span>
              @for (s of socials; track s.name) {
                <a [href]="s.url" rel="noopener" target="_blank">{{ s.name }}</a>
              }
            </p>
          }
        </div>

        <nav class="site-footer__col" [attr.aria-label]="ui().nav.services">
          <h2 class="site-footer__heading">{{ ui().nav.services }}</h2>
          <ul class="link-list">
            @for (s of services(); track s.slug) {
              <li><a [routerLink]="s.href">{{ s.name }}</a></li>
            }
            <li><a [routerLink]="l('/services')">{{ ui().cta.allServices }} →</a></li>
            <li><a [routerLink]="l('/help')">{{ ui().common.helpHeading }} →</a></li>
          </ul>
        </nav>

        <nav class="site-footer__col" [attr.aria-label]="ui().common.areasWeServe">
          <h2 class="site-footer__heading">{{ ui().nav.areas }}</h2>
          <ul class="link-list">
            @for (a of areas(); track a.slug) {
              <li><a [routerLink]="a.href">{{ a.name }}</a></li>
            }
            <li><a [routerLink]="l('/areas')">{{ ui().cta.allAreas }} →</a></li>
          </ul>
        </nav>

        <!-- NAP block: keep identical to your Google Business Profile -->
        <address class="site-footer__col">
          <h2 class="site-footer__heading">{{ ui().nav.contact }}</h2>
          <p><strong>{{ c.brand.name }}</strong><br />
            @if (c.contact.showStreetAddress) {
              {{ c.contact.address.street }},
            }
            {{ c.contact.address.city }}, {{ c.contact.address.postalCode }}, {{ c.contact.address.province }}
          </p>
          <p class="with-icon"><app-icon name="phone" [size]="16" /><a [href]="tel">{{ c.contact.phoneDisplay }}</a></p>
          <p class="with-icon"><app-icon name="whatsapp" [size]="16" /><a [href]="wa()" rel="noopener" target="_blank">WhatsApp</a></p>
          <p class="with-icon"><app-icon name="mail" [size]="16" /><a [href]="mail">{{ c.contact.email }}</a></p>
          <ul class="hours">
            @for (h of hours(); track h.label) {
              <li><span>{{ h.label }}</span><span>{{ h.time }}</span></li>
            }
          </ul>
        </address>
      </div>
      <div class="container site-footer__bottom">
        <p>© {{ year }} {{ c.brand.legalName }}@if (c.brand.registrationNumber) { · Reg. No. {{ c.brand.registrationNumber }}}. {{ ui().common.rights }}</p>
        <p><a [routerLink]="l('/terms')">{{ ui().common.terms }}</a> · <a [routerLink]="l('/privacy')">{{ ui().common.privacy }}</a></p>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  private readonly langSvc = inject(LangService);
  protected readonly c = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
  protected readonly tel = telLink();
  protected readonly mail = mailtoLink();
  protected readonly ui = computed(() => this.langSvc.content().ui);
  protected readonly wa = computed(() => whatsappLink(this.langSvc.lang()));

  protected readonly socials = Object.entries(SITE_CONFIG.social)
    .filter(([, url]) => !!url)
    .map(([name, url]) => ({ name: name[0].toUpperCase() + name.slice(1), url: url as string }));

  protected readonly services = computed(() => {
    const content = this.langSvc.content();
    return SERVICES.slice(0, 5).map((s) => ({ slug: s.slug, name: content.services[s.slug].name, href: this.l(`/services/${s.slug}`) }));
  });

  protected readonly areas = computed(() =>
    FOOTER_AREAS.map((slug) => AREAS.find((a) => a.slug === slug)!).map((a) => ({ slug: a.slug, name: a.name, href: this.l(`/areas/${a.slug}`) })),
  );

  protected readonly hours = computed(() => {
    const days = this.ui().common.days;
    return SITE_CONFIG.hours.map((h) => ({
      label: h.days.length > 1 ? `${days[h.days[0]]} – ${days[h.days[h.days.length - 1]]}` : days[h.days[0]],
      time: `${h.opens} – ${h.closes}`,
    }));
  });

  protected l(path: string) {
    return link(this.langSvc.lang(), path);
  }
}
