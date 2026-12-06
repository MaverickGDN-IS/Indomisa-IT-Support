import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AreaSlug, Lang, SERVICES, areaMeta, getContent } from '../../content';
import { link, telLink, whatsappLink } from '../core/paths';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';
import { FaqList } from '../shared/faq-list';
import { HelpGrid } from '../shared/help-grid';
import { Icon } from '../shared/icon';
import { ServiceGrid } from '../shared/service-grid';
import { NotFoundPage } from './not-found.page';

@Component({
  selector: 'app-area-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Breadcrumbs, FaqList, ServiceGrid, HelpGrid, CtaBand, Icon, NotFoundPage],
  template: `
    @if (area(); as a) {
      @let ui = c().ui; @let t = c().areaTemplates;
      <section class="dark page-hero">
        <div class="container">
          <app-breadcrumbs [items]="crumbs()" />
          <h1>{{ t.h1(a.name) }}</h1>
          @if (a.distanceKm) { <p class="eyebrow"><app-icon name="pin" [size]="16" /> {{ ui.common.approxDistance(a.distanceKm) }}</p> }
          @for (para of copy()!.intro; track $index) { <p class="lead">{{ para }}</p> }
          <div class="btn-row">
            <a class="btn btn--primary" [href]="tel"><app-icon name="phone" [size]="18" />{{ ui.cta.call }}</a>
            <a class="btn btn--whatsapp" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui.cta.whatsapp }}</a>
            <a class="btn btn--ghost" [routerLink]="l('/contact')" [queryParams]="{ area: a.slug }">{{ ui.cta.quote }}</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2>{{ ui.common.popularIn(a.name) }}</h2>
          <app-service-grid [lang]="lang()" [only]="a.popularServices" />
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <h2>{{ ui.common.allServicesIn(a.name) }}</h2>
          <ul class="link-columns">
            @for (s of otherServices(); track s.slug) {
              <li><a [routerLink]="s.href">{{ s.name }} — {{ a.name }}</a></li>
            }
          </ul>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2>{{ ui.common.problemsIn(a.name) }}</h2>
          <app-help-grid [lang]="lang()" variant="chips" />
        </div>
      </section>

      <section class="section section--alt">
        <div class="container container--narrow">
          <h2>{{ ui.common.faqHeading }}</h2>
          <app-faq-list [faqs]="faqs()" />
        </div>
      </section>

      @if (nearby().length) {
        <section class="section">
          <div class="container">
            <h2>{{ ui.common.nearbyAreas }}</h2>
            <ul class="chip-list">
              @for (n of nearby(); track n.slug) { <li><a class="chip" [routerLink]="n.href">{{ n.name }}</a></li> }
              <li><a class="chip chip--outline" [routerLink]="l('/areas')">{{ ui.cta.allAreas }}</a></li>
            </ul>
          </div>
        </section>
      }

      <app-cta-band />
    } @else {
      <app-not-found-page [lang]="lang()" />
    }
  `,
})
export class AreaDetailPage {
  readonly lang = input.required<Lang>();
  readonly slug = input.required<string>();

  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly area = computed(() => areaMeta(this.slug()) ?? null);
  protected readonly copy = computed(() => (this.area() ? this.c().areas[this.slug() as AreaSlug] : null));
  protected readonly tel = telLink();
  protected readonly wa = computed(() => whatsappLink(this.lang(), `(${this.area()?.name ?? ''}) `));
  protected readonly faqs = computed(() => {
    const a = this.area();
    return a ? this.c().areaTemplates.faqs(a.name, a.distanceKm) : [];
  });
  protected readonly otherServices = computed(() => {
    const a = this.area();
    const c = this.c();
    return SERVICES.filter((s) => !a?.popularServices.includes(s.slug)).map((s) => ({
      slug: s.slug,
      name: c.services[s.slug].name,
      href: link(this.lang(), `/services/${s.slug}`),
    }));
  });
  protected readonly nearby = computed(() =>
    (this.area()?.nearby ?? [])
      .map((slug) => areaMeta(slug))
      .filter((a) => !!a)
      .map((a) => ({ slug: a.slug, name: a.name, href: link(this.lang(), `/areas/${a.slug}`) })),
  );
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.areas, href: link(this.lang(), '/areas') },
    { name: this.area()?.name ?? '' },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const a = this.area();
      if (!a) return;
      const lang = this.lang();
      const c = this.c();
      const path = `/areas/${a.slug}`;
      seo.update({
        lang,
        path,
        title: c.areaTemplates.metaTitle(a.name),
        description: c.areaTemplates.metaDescription(a.name, a.province),
        schema: [
          ...a.popularServices.map((s) => serviceSchema(lang, s, c.services[s], a)),
          faqSchema(this.faqs()),
          breadcrumbSchema(lang, [
            { name: c.ui.common.breadcrumbHome, path: '/' },
            { name: c.ui.nav.areas, path: '/areas' },
            { name: a.name, path },
          ]),
        ],
      });
    });
  }

  protected l(path: string) {
    return link(this.lang(), path);
  }
}
