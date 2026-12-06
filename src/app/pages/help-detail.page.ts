import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { HelpSlug, Lang, getContent, helpMeta } from '../../content';
import { link, telLink, whatsappText } from '../core/paths';
import { breadcrumbSchema, faqSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { AreaList } from '../shared/area-list';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';
import { FaqList } from '../shared/faq-list';
import { HelpGrid } from '../shared/help-grid';
import { Icon } from '../shared/icon';
import { ServiceGrid } from '../shared/service-grid';
import { NotFoundPage } from './not-found.page';

/**
 * /help/:slug — one everyday problem ("WiFi not working"). Self-help checks first, then when to
 * call, how we fix it, FAQs (FAQPage schema), the services that fix it and the areas we cover.
 */
@Component({
  selector: 'app-help-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Breadcrumbs, FaqList, ServiceGrid, HelpGrid, AreaList, CtaBand, Icon, NotFoundPage],
  template: `
    @if (topic(); as t) {
      @let ui = c().ui;
      <section class="dark page-hero">
        <div class="container page-hero__split">
          <div>
            <app-breadcrumbs [items]="crumbs()" />
            <h1>{{ t.h1 }}</h1>
            @for (para of t.intro; track $index) { <p class="lead">{{ para }}</p> }
            <div class="btn-row">
              <a class="btn btn--primary" [href]="tel"><app-icon name="phone" [size]="18" />{{ ui.cta.callNumber(phone) }}</a>
              <a class="btn btn--whatsapp" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui.cta.whatsapp }}</a>
            </div>
          </div>
          <aside class="panel">
            <h2 class="panel__title">{{ ui.common.whenToCall }}</h2>
            <ul class="ticks">
              @for (w of t.whenToCall; track w) { <li><app-icon name="check" [size]="18" />{{ w }}</li> }
            </ul>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2>{{ ui.common.quickChecks }}</h2>
          <ol class="steps steps--light">
            @for (ch of t.checks; track ch.title) {
              <li class="step"><span class="step__num" aria-hidden="true"></span><h3>{{ ch.title }}</h3><p>{{ ch.text }}</p></li>
            }
          </ol>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container container--narrow">
          <h2>{{ ui.common.howWeFix }}</h2>
          @for (para of t.howWeFix; track $index) { <p class="lead">{{ para }}</p> }
          <div class="btn-row">
            <a class="btn btn--primary" [href]="tel"><app-icon name="phone" [size]="18" />{{ ui.cta.call }}</a>
            <a class="btn" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui.cta.whatsapp }}</a>
            <a class="btn" [routerLink]="contactHref()">{{ ui.cta.quote }}</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container container--narrow">
          <h2>{{ ui.common.faqHeading }}</h2>
          <app-faq-list [faqs]="t.faqs" />
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <h2>{{ ui.common.relatedServices }}</h2>
          <app-service-grid [lang]="lang()" [only]="services()" />
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2>{{ ui.common.areasWeServe }}</h2>
          <app-area-list [lang]="lang()" />
          <h2 class="help-more">{{ ui.common.helpHeading }}</h2>
          <app-help-grid [lang]="lang()" variant="chips" [exclude]="slugKey()" />
        </div>
      </section>

      <app-cta-band />
    } @else {
      <app-not-found-page [lang]="lang()" />
    }
  `,
})
export class HelpDetailPage {
  readonly lang = input.required<Lang>();
  readonly slug = input.required<string>();

  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly meta = computed(() => helpMeta(this.slug()));
  protected readonly slugKey = computed(() => (this.meta() ? (this.slug() as HelpSlug) : null));
  protected readonly topic = computed(() => (this.meta() ? this.c().help[this.slug() as HelpSlug] : null));
  protected readonly services = computed(() => this.meta()?.services ?? []);
  protected readonly tel = telLink();
  protected readonly phone = SITE_CONFIG.contact.phoneDisplay;
  protected readonly wa = computed(() => whatsappText(this.topic()?.whatsapp ?? ''));
  protected readonly contactHref = computed(() => link(this.lang(), '/contact'));
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.help, href: link(this.lang(), '/help') },
    { name: this.topic()?.name ?? '' },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const t = this.topic();
      if (!t) return;
      const lang = this.lang();
      const ui = this.c().ui;
      const path = `/help/${this.slug()}`;
      seo.update({
        lang,
        path,
        title: t.metaTitle,
        description: t.metaDescription,
        schema: [
          faqSchema(t.faqs),
          breadcrumbSchema(lang, [
            { name: ui.common.breadcrumbHome, path: '/' },
            { name: ui.nav.help, path: '/help' },
            { name: t.name, path },
          ]),
        ],
      });
    });
  }
}
