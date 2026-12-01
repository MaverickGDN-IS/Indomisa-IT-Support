import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Lang, SERVICES, ServiceCategory, getContent } from '../../content';
import { link } from '../core/paths';
import { breadcrumbSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';
import { ServiceGrid } from '../shared/service-grid';

@Component({
  selector: 'app-services-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, ServiceGrid, CtaBand],
  template: `
    @let p = c().servicesIndex;
    <section class="dark page-hero">
      <div class="container">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    @for (g of groups(); track g.category) {
      <section class="section" [class.section--alt]="$odd">
        <div class="container">
          <h2>{{ g.label }}</h2>
          <app-service-grid [lang]="lang()" [only]="g.slugs" />
        </div>
      </section>
    }
    <app-cta-band />
  `,
})
export class ServicesPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.services },
  ]);
  protected readonly groups = computed(() => {
    const cats: ServiceCategory[] = ['connectivity', 'networking', 'security', 'support'];
    return cats.map((category) => ({
      category,
      label: this.c().ui.categories[category],
      slugs: SERVICES.filter((s) => s.category === category).map((s) => s.slug),
    }));
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const c = this.c();
      seo.update({
        lang: this.lang(),
        path: '/services',
        title: c.servicesIndex.metaTitle,
        description: c.servicesIndex.metaDescription,
        schema: [breadcrumbSchema(this.lang(), [{ name: c.ui.common.breadcrumbHome, path: '/' }, { name: c.ui.nav.services, path: '/services' }])],
      });
    });
  }
}
