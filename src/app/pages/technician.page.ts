import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { Lang, getContent } from '../../content';
import { link, telLink, whatsappLink } from '../core/paths';
import { breadcrumbSchema, personSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';
import { Icon } from '../shared/icon';
import { TECH_PHOTO } from '../shared/technician-card';

/** /about/technician — the technician customers will meet (photo, bio, skills, experience). */
@Component({
  selector: 'app-technician-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, CtaBand, Icon],
  template: `
    @let t = c().technician; @let ui = c().ui;
    <section class="dark page-hero">
      <div class="container tech-hero">
        <div>
          <app-breadcrumbs [items]="crumbs()" />
          <p class="kicker">{{ t.kicker }}</p>
          <h1 class="tech-hero__name">{{ t.name }}</h1>
          <p class="tech-hero__role">{{ t.role }}</p>
          @for (para of t.bio; track $index) { <p class="lead">{{ para }}</p> }
          <div class="btn-row">
            <a class="btn btn--primary" [href]="tel"><app-icon name="phone" [size]="18" />{{ ui.cta.callNumber(phone) }}</a>
            <a class="btn btn--dark" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui.cta.whatsapp }}</a>
          </div>
        </div>
        <picture class="tech-hero__photo">
          <source [attr.srcset]="photo + '.webp'" type="image/webp" />
          <img [src]="photo + '.jpg'" [alt]="t.name + ' — ' + t.role" width="512" height="640" fetchpriority="high" decoding="async" />
        </picture>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <ul class="tech-facts">
          @for (f of t.facts; track f.label) {
            <li class="tech-facts__item"><span class="tech-facts__value">{{ f.value }}</span><span class="tech-facts__label">{{ f.label }}</span></li>
          }
        </ul>

        <h2 class="tech-section-title">{{ t.skillsHeading }}</h2>
        <div class="tech-skills">
          @for (g of t.skills; track g.group) {
            <div class="panel">
              <h3 class="panel__title">{{ g.group }}</h3>
              <ul class="ticks">
                @for (s of g.items; track s) { <li><app-icon name="check" [size]="18" />{{ s }}</li> }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container container--narrow">
        <h2>{{ t.experienceHeading }}</h2>
        <ol class="tech-timeline">
          @for (e of t.experience; track e.org) {
            <li class="tech-timeline__item">
              <div class="tech-timeline__head">
                <h3>{{ e.role }} <span class="tech-timeline__org">· {{ e.org }}</span></h3>
                <span class="tech-timeline__period">{{ e.period }}</span>
              </div>
              <ul>@for (p of e.points; track p) { <li>{{ p }}</li> }</ul>
            </li>
          }
        </ol>

        <h2 class="tech-section-title">{{ t.extrasHeading }}</h2>
        <ul class="ticks">
          @for (x of t.extras; track x) { <li><app-icon name="check" [size]="18" />{{ x }}</li> }
        </ul>
      </div>
    </section>

    <app-cta-band />
  `,
})
export class TechnicianPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly photo = TECH_PHOTO;
  protected readonly tel = telLink();
  protected readonly phone = SITE_CONFIG.contact.phoneDisplay;
  protected readonly wa = computed(() => whatsappLink(this.lang()));
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.about, href: link(this.lang(), '/about') },
    { name: this.c().technician.name },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const lang = this.lang();
      const c = this.c();
      const t = c.technician;
      const path = '/about/technician';
      seo.update({
        lang,
        path,
        title: t.metaTitle,
        description: t.metaDescription,
        ogType: 'profile',
        schema: [
          personSchema(lang, {
            name: t.name,
            role: t.role,
            skills: t.skills.flatMap((g) => g.items),
            image: `${TECH_PHOTO}.jpg`,
            path,
          }),
          breadcrumbSchema(lang, [
            { name: c.ui.common.breadcrumbHome, path: '/' },
            { name: c.ui.nav.about, path: '/about' },
            { name: t.name, path },
          ]),
        ],
      });
    });
  }
}
