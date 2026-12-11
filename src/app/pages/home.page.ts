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
import { HelpGrid } from '../shared/help-grid';
import { Icon } from '../shared/icon';
import { TechnicianCard } from '../shared/technician-card';
import { ServiceGrid } from '../shared/service-grid';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, ServiceGrid, HelpGrid, AreaList, FaqList, CtaBand, TechnicianCard],
  template: `
    @let h = c().home; @let ui = c().ui;
    <section class="hero dark">
      <div class="container">
        <!-- One H1, same text; the highlight is colour only -->
        <h1 class="hero__title">{{ h1Parts().before }}<span class="hl">{{ h1Parts().hl }}</span>{{ h1Parts().after }}</h1>
        <p class="hero__lead">{{ h.lead }}</p>
        <div class="btn-row">
          <a class="btn btn--primary btn--lg" [href]="tel"><app-icon name="phone" [size]="20" />{{ ui.cta.callNumber(phone) }}</a>
          <a class="btn btn--dark btn--lg" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="20" />{{ ui.cta.whatsapp }}</a>
        </div>
      </div>
    </section>

    <section class="finder-wrap">
      <div class="container">
        <!-- Service + area finder. A real GET form: without JS it lands on the areas page. -->
        <form class="finder" method="get" [action]="areasAction()" (submit)="find($event)">
          <div class="finder__head">
            <h2 class="finder__title">{{ h.finder.title }}</h2>
            <span class="finder__meta">{{ h.finder.meta(areaCount, serviceCount) }}</span>
          </div>
          <div class="finder__row">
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
            <button class="btn btn--primary" type="submit"><app-icon name="search" [size]="20" />{{ h.finder.submit }}</button>
          </div>
        </form>

        <ul class="trust">
          @for (t of trust(); track t.title) {
            <li class="trust__item">
              <span class="trust__icon"><app-icon [name]="t.icon" [size]="22" /></span>
              <span><span class="trust__title">{{ t.title }}</span><span class="trust__sub">{{ t.sub }}</span></span>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <header class="section__head section__head--split">
          <div>
            <p class="kicker">{{ ui.nav.services }}</p>
            <h2>{{ h.servicesHeading }}</h2>
            <p>{{ h.servicesIntro }}</p>
          </div>
          <a class="btn" [routerLink]="l('/services')"><app-icon name="arrow" [size]="16" />{{ h.allServicesCount(serviceCount) }}</a>
        </header>
        <app-service-grid [lang]="lang()" [only]="featured" [fourUp]="true" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <header class="section__head section__head--split">
          <div>
            <p class="kicker">{{ ui.nav.help }}</p>
            <h2>{{ ui.common.helpHeading }}</h2>
            <p>{{ ui.common.helpIntro }}</p>
          </div>
          <a class="btn" [routerLink]="l('/help')"><app-icon name="arrow" [size]="16" />{{ ui.common.allHelp }}</a>
        </header>
        <app-help-grid [lang]="lang()" />
      </div>
    </section>

    <section class="section dark">
      <div class="container">
        <header class="section__head">
          <p class="kicker">{{ h.processHeading }}</p>
          <h2>{{ h.processTitle }}</h2>
        </header>
        <ol class="steps">
          @for (p of h.process; track p.title) {
            <li class="step"><span class="step__num" aria-hidden="true"></span><h3>{{ p.title }}</h3><p>{{ p.text }}</p></li>
          }
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <header class="section__head">
          <p class="kicker">{{ h.areasHeading }}</p>
          <h2>{{ h.areasTitle }}</h2>
          <p>{{ h.areasIntro }}</p>
        </header>
        <app-area-list [lang]="lang()" variant="rows" />
      </div>
    </section>

    <section class="section section--alt">
      <div class="container"><app-technician-card [lang]="lang()" /></div>
    </section>

    <section class="section">
      <div class="container faq-split">
        <div class="faq-split__aside">
          <p class="kicker">{{ ui.nav.faq }}</p>
          <h2>{{ ui.common.faqHeading }}</h2>
          <p>{{ h.faqAside }}</p>
          <div class="btn-row">
            <a class="btn btn--primary btn--sm" [href]="tel"><app-icon name="phone" [size]="16" />{{ ui.cta.call }}</a>
            <a class="btn btn--sm" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="16" />WhatsApp</a>
          </div>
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
  protected readonly areaCount = AREAS.filter((a) => a.region !== 'district').length;
  /** Split the H1 around the highlight phrase (falls back to plain text if it is not found). */
  protected readonly h1Parts = computed(() => {
    const { h1, h1Highlight } = this.c().home;
    const i = h1Highlight ? h1.indexOf(h1Highlight) : -1;
    return i < 0
      ? { before: h1, hl: '', after: '' }
      : { before: h1.slice(0, i), hl: h1Highlight, after: h1.slice(i + h1Highlight.length) };
  });
  protected readonly finderAreas = AREAS.filter((a) => a.region !== 'district');
  protected readonly finderServices = computed(() => {
    const c = this.c();
    return SERVICES.map((s) => ({ slug: s.slug, name: c.services[s.slug].name }));
  });
  private readonly router = inject(Router);

  protected readonly trust = computed(() => {
    const hl = SITE_CONFIG.highlights;
    const lang = this.lang();
    const sub = this.c().home.trustSubs;
    const items: { icon: 'clock' | 'shield' | 'star' | 'pin'; title: string; sub: string }[] = [
      { icon: 'pin', title: lang === 'zu' ? 'Sisekelwe ePort Shepstone' : 'Based in Port Shepstone', sub: sub.base },
    ];
    if (hl.responseTime[lang]) items.push({ icon: 'clock', title: hl.responseTime[lang], sub: sub.response });
    if (hl.afterHours[lang]) items.push({ icon: 'shield', title: hl.afterHours[lang], sub: sub.afterHours });
    if (hl.yearsExperience) items.push({ icon: 'star', title: lang === 'zu' ? `Iminyaka engu-${hl.yearsExperience} yolwazi` : `${hl.yearsExperience} years' experience`, sub: sub.experience });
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
