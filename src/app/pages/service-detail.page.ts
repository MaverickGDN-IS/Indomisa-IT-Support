import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, ServiceSlug, getContent, serviceMeta } from '../../content';
import { link, telLink, whatsappLink } from '../core/paths';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { AreaList } from '../shared/area-list';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';
import { FaqList } from '../shared/faq-list';
import { Icon } from '../shared/icon';
import { ServiceGrid } from '../shared/service-grid';
import { NotFoundPage } from './not-found.page';

@Component({
  selector: 'app-service-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Breadcrumbs, FaqList, ServiceGrid, AreaList, CtaBand, Icon, NotFoundPage],
  template: `
    @if (svc(); as s) {
      @let ui = c().ui;
      <section class="dark page-hero">
        <div class="container page-hero__split">
          <div>
            <app-breadcrumbs [items]="crumbs()" />
            <h1>{{ s.h1 }}</h1>
            @for (para of s.intro; track $index) { <p class="lead">{{ para }}</p> }
            <div class="btn-row">
              <a class="btn btn--primary" [href]="tel"><app-icon name="phone" [size]="18" />{{ ui.cta.call }}</a>
              <a class="btn btn--whatsapp" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui.cta.whatsapp }}</a>
              <a class="btn btn--ghost" [routerLink]="contactHref()" [queryParams]="{ service: slug() }">{{ ui.cta.quote }}</a>
            </div>
          </div>
          <aside class="panel">
            <h2 class="panel__title">{{ ui.common.idealFor }}</h2>
            <ul class="ticks">
              @for (i of s.idealFor; track i) { <li><app-icon name="check" [size]="18" />{{ i }}</li> }
            </ul>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2>{{ ui.common.whatWeDo }}</h2>
          <ul class="feature-grid">
            @for (f of s.features; track f.title) {
              <li class="feature"><app-icon [name]="icon()" class="feature__icon" /><div><h3>{{ f.title }}</h3><p>{{ f.text }}</p></div></li>
            }
          </ul>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container container--narrow">
          <h2>{{ ui.common.faqHeading }}</h2>
          <app-faq-list [faqs]="s.faqs" />
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2>{{ ui.common.relatedServices }}</h2>
          <app-service-grid [lang]="lang()" [only]="related()" />
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <h2>{{ s.name }} — {{ ui.common.areasWeServe }}</h2>
          <app-area-list [lang]="lang()" />
        </div>
      </section>

      <app-cta-band />
    } @else {
      <app-not-found-page [lang]="lang()" />
    }
  `,
})
export class ServiceDetailPage {
  readonly lang = input.required<Lang>();
  readonly slug = input.required<string>();

  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly meta = computed(() => serviceMeta(this.slug()));
  protected readonly svc = computed(() => (this.meta() ? this.c().services[this.slug() as ServiceSlug] : null));
  protected readonly icon = computed(() => this.meta()?.icon ?? 'check');
  protected readonly related = computed(() => this.meta()?.related ?? []);
  protected readonly tel = telLink();
  protected readonly wa = computed(() => whatsappLink(this.lang(), this.svc()?.name ?? ''));
  protected readonly contactHref = computed(() => link(this.lang(), '/contact'));
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.services, href: link(this.lang(), '/services') },
    { name: this.svc()?.name ?? '' },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const s = this.svc();
      if (!s) return;
      const lang = this.lang();
      const ui = this.c().ui;
      const path = `/services/${this.slug()}`;
      seo.update({
        lang,
        path,
        title: s.metaTitle,
        description: s.metaDescription,
        schema: [
          serviceSchema(lang, this.slug(), s),
          faqSchema(s.faqs),
          breadcrumbSchema(lang, [
            { name: ui.common.breadcrumbHome, path: '/' },
            { name: ui.nav.services, path: '/services' },
            { name: s.name, path },
          ]),
        ],
      });
    });
  }

}
