import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { AREAS, Lang, SERVICES, getContent } from '../../content';
import { track } from '../core/analytics';
import { baseHref, link, telLink, whatsappLink } from '../core/paths';
import { faqSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { AreaList } from '../shared/area-list';
import { CtaBand } from '../shared/cta-band';
import { FaqList } from '../shared/faq-list';
import { Icon } from '../shared/icon';
import { ServiceGrid } from '../shared/service-grid';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, ServiceGrid, AreaList, FaqList, CtaBand],
  template: `
    @let h = c().home; @let ui = c().ui;
    <section class="hero">
      <div class="container hero__inner">
        <p class="eyebrow">{{ h.eyebrow }}</p>
        <h1 class="hero__title">{{ h.h1 }}</h1>
        <p class="hero__lead">{{ h.lead }}</p>

        <!-- Service + area finder. A real GET form: without JS it lands on the areas page. -->
        <form class="finder blueprint" method="get" [action]="areasAction()" (submit)="find($event)">
          <label class="field">
            <span class="field__label">{{ h.finder.serviceLabel }}</span>
            <select name="service">
              <option value="">{{ h.finder.servicePlaceholder }}</option>
              @for (s of finderServices(); track s.slug) {
                <option [value]="s.slug">{{ s.name }}</option>
              }
            </select>
          </label>
          <label class="field">
            <span class="field__label">{{ h.finder.areaLabel }}</span>
            <select name="area">
              <option value="">{{ h.finder.areaPlaceholder }}</option>
              @for (a of finderAreas; track a.slug) {
                <option [value]="a.slug">{{ a.name }}</option>
              }
            </select>
          </label>
          <button class="btn btn--primary btn--lg" type="submit"><app-icon name="search" [size]="20" />{{ h.finder.submit }}</button>
        </form>

        <div class="hero__talk">
          <span>{{ h.talkNow }}</span>
          <a class="btn btn--secondary" [href]="tel"><app-icon name="phone" [size]="16" />{{ ui.cta.callNumber(phone) }}</a>
          <a class="btn btn--secondary" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="16" />{{ ui.cta.whatsapp }}</a>
        </div>
      </div>
    </section>

    <div class="trust">
      <ul class="container trust__grid">
        @for (t of trust(); track t.text) {
          <li class="trust__item"><app-icon [name]="t.icon" [size]="24" /><span>{{ t.text }}</span></li>
        }
      </ul>
    </div>

    <section class="section">
      <div class="container">
        <header class="section__head">
          <h2>{{ h.servicesHeading }}</h2>
          <p>{{ h.servicesIntro }}</p>
        </header>
        <app-service-grid [lang]="lang()" [only]="featured" [fourUp]="true" />
        <p class="center">
          <a class="btn btn--secondary" [routerLink]="l('/services')"><app-icon name="arrow" [size]="16" />{{ h.allServicesCount(serviceCount) }}</a>
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <header class="section__head"><h2>{{ h.processHeading }}</h2></header>
        <ol class="steps">
          @for (p of h.process; track p.title) {
            <li class="step"><span class="step__num" aria-hidden="true"></span><h3>{{ p.title }}</h3><p>{{ p.text }}</p></li>
          }
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <header class="section__head"><h2>{{ h.areasHeading }}</h2><p>{{ h.areasIntro }}</p></header>
        <app-area-list [lang]="lang()" variant="rows" />
      </div>
    </section>

    <section class="section">
      <div class="container faq-split">
        <div class="faq-split__aside">
          <h2>{{ ui.common.faqHeading }}</h2>
          <p>{{ h.faqAside }}</p>
        </div>
        <app-faq-list [faqs]="h.faqs" [openFirst]="true" />
      </div>
    </section>

    <app-cta-band />
  `,
})
export class HomePage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly featured = SERVICES.filter((s) => s.featured).map((s) => s.slug);
  protected readonly tel = telLink();
  protected readonly phone = SITE_CONFIG.contact.phoneDisplay;
  protected readonly wa = computed(() => whatsappLink(this.lang()));
  protected readonly areasAction = computed(() => baseHref(this.lang(), '/areas'));
  protected readonly serviceCount = SERVICES.length;
  protected readonly finderAreas = AREAS.filter((a) => a.region !== 'district');
  protected readonly finderServices = computed(() => {
    const c = this.c();
    return SERVICES.map((s) => ({ slug: s.slug, name: c.services[s.slug].name }));
  });
  private readonly router = inject(Router);

  protected readonly trust = computed(() => {
    const hl = SITE_CONFIG.highlights;
    const lang = this.lang();
    const items: { icon: 'clock' | 'shield' | 'star' | 'pin'; text: string }[] = [
      { icon: 'pin', text: lang === 'zu' ? 'Sisekelwe ePort Shepstone' : 'Based in Port Shepstone' },
    ];
    if (hl.responseTime[lang]) items.push({ icon: 'clock', text: hl.responseTime[lang] });
    if (hl.afterHours[lang]) items.push({ icon: 'shield', text: hl.afterHours[lang] });
    if (hl.yearsExperience) items.push({ icon: 'star', text: lang === 'zu' ? `Iminyaka engu-${hl.yearsExperience} yolwazi` : `${hl.yearsExperience} years' experience` });
    return items;
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const h = this.c().home;
      seo.update({ lang: this.lang(), path: '/', title: h.metaTitle, description: h.metaDescription, schema: [faqSchema(h.faqs)] });
    });
  }

  /** Finder: area (+ service anchor) → area page; service only → service page; neither → all services. */
  protected find(event: Event) {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const service = String(data.get('service') ?? '');
    const area = String(data.get('area') ?? '');
    track('finder_submit', { service: service || '(none)', area: area || '(none)' });
    const url = area
      ? this.l(`/areas/${area}`) + (service ? `#${service}` : '')
      : service
        ? this.l(`/services/${service}`)
        : this.l('/services');
    this.router.navigateByUrl(url);
  }

  protected l(path: string) {
    return link(this.lang(), path);
  }
}
