import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, Lang, getContent } from '../../content';
import { link } from '../core/paths';
import { breadcrumbSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';

@Component({
  selector: 'app-areas-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Breadcrumbs, CtaBand],
  template: `
    @let p = c().areasIndex;
    <section class="dark page-hero">
      <div class="container">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    @for (g of groups(); track g.region) {
      <section class="section" [class.section--alt]="$odd">
        <div class="container">
          <h2>{{ g.label }}</h2>
          <ul class="card-grid card-grid--compact">
            @for (a of g.areas; track a.slug) {
              <li class="card">
                <h3 class="card__title"><a class="card__link" [routerLink]="a.href">{{ a.name }}</a></h3>
                @if (a.km) { <p class="card__meta">{{ c().ui.common.approxDistance(a.km) }}</p> }
                <p class="card__text">{{ a.summary }}</p>
              </li>
            }
          </ul>
        </div>
      </section>
    }
    <app-cta-band />
  `,
})
export class AreasPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.areas },
  ]);
  protected readonly groups = computed(() => {
    const c = this.c();
    return (['south', 'north', 'inland', 'district'] as const).map((region) => ({
      region,
      label: c.ui.regions[region],
      areas: AREAS.filter((a) => a.region === region).map((a) => ({
        slug: a.slug,
        name: a.name,
        km: a.distanceKm,
        summary: c.areas[a.slug].summary,
        href: link(this.lang(), `/areas/${a.slug}`),
      })),
    }));
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const c = this.c();
      seo.update({
        lang: this.lang(),
        path: '/areas',
        title: c.areasIndex.metaTitle,
        description: c.areasIndex.metaDescription,
        schema: [breadcrumbSchema(this.lang(), [{ name: c.ui.common.breadcrumbHome, path: '/' }, { name: c.ui.nav.areas, path: '/areas' }])],
      });
    });
  }
}
