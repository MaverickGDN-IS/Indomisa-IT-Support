import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { SITE_CONFIG } from '../../config/site.config';
import { Lang, getContent } from '../../content';
import { link, mailtoLink, telLink, whatsappLink } from '../core/paths';
import { breadcrumbSchema, faqSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { AreaList } from '../shared/area-list';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { ContactForm } from '../shared/contact-form';
import { CtaBand } from '../shared/cta-band';
import { FaqList } from '../shared/faq-list';
import { Icon } from '../shared/icon';

function crumbs(lang: Lang, name: string) {
  return [{ name: getContent(lang).ui.common.breadcrumbHome, href: link(lang, '/') }, { name }];
}

function crumbSchema(lang: Lang, name: string, path: string) {
  return breadcrumbSchema(lang, [{ name: getContent(lang).ui.common.breadcrumbHome, path: '/' }, { name, path }]);
}

/* ---------------------------------------------------------------- About */
@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, AreaList, CtaBand],
  template: `
    @let p = c().about;
    <section class="dark page-hero">
      <div class="container container--narrow">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    <section class="section">
      <div class="container container--narrow prose">
        @for (s of p.sections; track s.heading) {
          <h2>{{ s.heading }}</h2>
          @for (para of s.body; track $index) { <p>{{ para }}</p> }
        }
      </div>
    </section>
    <section class="section section--alt">
      <div class="container"><h2>{{ c().ui.common.areasWeServe }}</h2><app-area-list [lang]="lang()" /></div>
    </section>
    <app-cta-band />
  `,
})
export class AboutPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => crumbs(this.lang(), this.c().ui.nav.about));
  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.c().about;
      seo.update({ lang: this.lang(), path: '/about', title: p.metaTitle, description: p.metaDescription, schema: [crumbSchema(this.lang(), this.c().ui.nav.about, '/about')] });
    });
  }
}

/* -------------------------------------------------------------- Contact */
@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, ContactForm, Icon],
  template: `
    @let p = c().contact; @let ui = c().ui;
    <section class="dark page-hero">
      <div class="container">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    <section class="section">
      <div class="container contact-layout">
        <app-contact-form [lang]="lang()" [presetService]="preset().service" [presetArea]="preset().area" />
        <aside class="panel">
          <h2 class="panel__title">{{ ui.common.callOutHeading }}</h2>
          <p><a class="btn btn--primary btn--block" [href]="tel"><app-icon name="phone" [size]="18" />{{ cfg.contact.phoneDisplay }}</a></p>
          <p><a class="btn btn--whatsapp btn--block" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui.cta.whatsapp }}</a></p>
          <p><a class="btn btn--outline btn--block" [href]="mail"><app-icon name="mail" [size]="18" />{{ cfg.contact.email }}</a></p>
          <h3>{{ ui.common.hours }}</h3>
          <ul class="hours hours--light">
            @for (h of hours(); track h.label) { <li><span>{{ h.label }}</span><span>{{ h.time }}</span></li> }
          </ul>
          <p class="muted small">{{ ui.common.serviceAreaNote }}</p>
          @if (cfg.contact.googleMapsUrl) {
            <p><a [href]="cfg.contact.googleMapsUrl" target="_blank" rel="noopener"><app-icon name="pin" [size]="16" /> Google Maps</a></p>
          }
        </aside>
      </div>
    </section>
  `,
})
export class ContactPage {
  readonly lang = input.required<Lang>();
  protected readonly cfg = SITE_CONFIG;
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => crumbs(this.lang(), this.c().ui.nav.contact));
  protected readonly tel = telLink();
  protected readonly mail = mailtoLink('Website enquiry');
  protected readonly wa = computed(() => whatsappLink(this.lang()));
  protected readonly preset = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((q) => ({ service: q.get('service'), area: q.get('area') }))),
    { initialValue: { service: null, area: null } },
  );
  protected readonly hours = computed(() => {
    const days = this.c().ui.common.days;
    return SITE_CONFIG.hours.map((h) => ({
      label: h.days.length > 1 ? `${days[h.days[0]]} – ${days[h.days[h.days.length - 1]]}` : days[h.days[0]],
      time: `${h.opens} – ${h.closes}`,
    }));
  });
  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.c().contact;
      seo.update({ lang: this.lang(), path: '/contact', title: p.metaTitle, description: p.metaDescription, schema: [crumbSchema(this.lang(), this.c().ui.nav.contact, '/contact')] });
    });
  }
}

/* ------------------------------------------------------------------ FAQ */
@Component({
  selector: 'app-faq-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, FaqList, CtaBand],
  template: `
    @let p = c().faq;
    <section class="dark page-hero">
      <div class="container container--narrow">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    <section class="section">
      <div class="container container--narrow">
        @for (g of p.groups; track g.heading) {
          <h2>{{ g.heading }}</h2>
          <app-faq-list [faqs]="g.faqs" />
        }
      </div>
    </section>
    <app-cta-band />
  `,
})
export class FaqPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => crumbs(this.lang(), this.c().ui.nav.faq));
  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.c().faq;
      seo.update({
        lang: this.lang(),
        path: '/faq',
        title: p.metaTitle,
        description: p.metaDescription,
        schema: [faqSchema(p.groups.flatMap((g) => g.faqs)), crumbSchema(this.lang(), this.c().ui.nav.faq, '/faq')],
      });
    });
  }
}

/* -------------------------------------------------------------- Privacy */
@Component({
  selector: 'app-privacy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs],
  template: `
    @let p = c().privacy;
    <section class="dark page-hero">
      <div class="container container--narrow">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    <section class="section">
      <div class="container container--narrow prose">
        @for (s of p.sections; track s.heading) {
          <h2>{{ s.heading }}</h2>
          @for (para of s.body; track $index) { <p>{{ para }}</p> }
        }
        <p>{{ cfg.brand.legalName }} · {{ cfg.contact.email }} · {{ cfg.contact.phoneDisplay }}</p>
      </div>
    </section>
  `,
})
export class PrivacyPage {
  readonly lang = input.required<Lang>();
  protected readonly cfg = SITE_CONFIG;
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => crumbs(this.lang(), this.c().privacy.h1));
  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.c().privacy;
      seo.update({ lang: this.lang(), path: '/privacy', title: p.metaTitle, description: p.metaDescription });
    });
  }
}
