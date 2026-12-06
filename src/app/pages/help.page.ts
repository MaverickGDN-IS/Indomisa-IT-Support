import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Lang, getContent } from '../../content';
import { link } from '../core/paths';
import { breadcrumbSchema } from '../core/schema';
import { SeoService } from '../core/seo.service';
import { Breadcrumbs } from '../shared/breadcrumbs';
import { CtaBand } from '../shared/cta-band';
import { HelpGrid } from '../shared/help-grid';

/** /help — index of everyday problems people search for. */
@Component({
  selector: 'app-help-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, HelpGrid, CtaBand],
  template: `
    @let p = c().helpIndex;
    <section class="dark page-hero">
      <div class="container">
        <app-breadcrumbs [items]="crumbs()" />
        <h1>{{ p.h1 }}</h1>
        @for (para of p.intro; track $index) { <p class="lead">{{ para }}</p> }
      </div>
    </section>
    <section class="section">
      <div class="container">
        <app-help-grid [lang]="lang()" />
      </div>
    </section>
    <app-cta-band />
  `,
})
export class HelpPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => getContent(this.lang()));
  protected readonly crumbs = computed(() => [
    { name: this.c().ui.common.breadcrumbHome, href: link(this.lang(), '/') },
    { name: this.c().ui.nav.help },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const c = this.c();
      seo.update({
        lang: this.lang(),
        path: '/help',
        title: c.helpIndex.metaTitle,
        description: c.helpIndex.metaDescription,
        schema: [breadcrumbSchema(this.lang(), [{ name: c.ui.common.breadcrumbHome, path: '/' }, { name: c.ui.nav.help, path: '/help' }])],
      });
    });
  }
}
